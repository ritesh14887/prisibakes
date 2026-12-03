import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import AppHeader from './components/layout/AppHeader.jsx';
import BottomNav from './components/layout/BottomNav.jsx';
import AppRoutes from './routes/AppRoutes.jsx';
import menuPageData from './data/menuPage.json';

const CART_STORAGE_KEY = 'prisi-bakes-cart';

function loadCart() {
  if (typeof window === 'undefined') return [];

  try {
    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!storedCart) return [];

    const parsedCart = JSON.parse(storedCart);
    if (!Array.isArray(parsedCart) || !parsedCart.every(item =>
      item &&
      typeof item.id === 'string' &&
      typeof item.title === 'string' &&
      Number.isFinite(item.price) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      typeof item.detail === 'string'
    )) {
      throw new Error('Stored cart has an invalid format.');
    }

    return parsedCart;
  } catch (error) {
    console.error('Unable to restore the saved cart from local storage.', error);
    return [];
  }
}

    function App() {
      const [cart, setCart] = useState(loadCart);
      const [cartNotice, setCartNotice] = useState('');
      const location = useLocation();

      useEffect(() => {
        window.scrollTo(0, 0);
      }, [location.pathname, location.search]);

      useEffect(() => {
        if (!cartNotice) return undefined;

        const timeoutId = window.setTimeout(() => setCartNotice(''), 2500);
        return () => window.clearTimeout(timeoutId);
      }, [cartNotice]);

      useEffect(() => {
        try {
          window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
        } catch (error) {
          console.error('Unable to save the cart to local storage.', error);
        }
      }, [cart]);

      const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
      const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

      const handleAddToCart = (newItem) => {
        setCart(prev => {
          const existingIdx = prev.findIndex(item => item.id === newItem.id);
          if (existingIdx > -1) {
            const updated = [...prev];
            updated[existingIdx].quantity += newItem.quantity || 1;
            return updated;
          }
          return [...prev, newItem];
        });
        setCartNotice(`${newItem.title} added to cart`);
      };

      const handleUpdateQty = (id, delta) => {
        setCart(prev =>
          prev.map(item => {
            if (item.id === id) {
              const newQty = Math.max(1, Math.min(20, item.quantity + delta));
              return { ...item, quantity: newQty };
            }
            return item;
          })
        );
      };

      const handleRemoveItem = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
      };

      const handleClearCart = () => {
        setCart([]);
      };

      const isProductDetail = location.pathname.startsWith('/product');
      const activeProduct = menuPageData.products.find(
        product => location.pathname === `/product/${product.id}`
      );

      return (
        <div className="min-h-screen flex flex-col text-on-surface antialiased">
          <AppHeader
            cartCount={totalItemsCount}
            isSubPage={isProductDetail}
            subTitle={isProductDetail ? activeProduct?.name || 'Golden Veggie Twist' : ''}
          />

          <AppRoutes
            cart={cart}
            cartCount={totalItemsCount}
            cartTotal={totalAmount}
            onAddToCart={handleAddToCart}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />

          {/* Persistent bottom nav on main views */}
          {!isProductDetail && <BottomNav cartCount={totalItemsCount} />}

          {cartNotice && (
            <div
              className="fixed top-[calc(6rem+env(safe-area-inset-top))] left-1/2 -translate-x-1/2 z-[70] max-w-[calc(100vw-2rem)] px-space-md py-space-xs rounded-full bg-primary text-on-primary shadow-lg font-label-md text-label-md flex items-center gap-space-2xs pointer-events-none"
              role="status"
              aria-live="polite"
            >
              <span className="material-symbols-outlined text-[16px] text-tertiary-fixed">check_circle</span>
              <span>{cartNotice}</span>
            </div>
          )}
        </div>
      );
    }

export default App;
