import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import AppHeader from './components/layout/AppHeader.jsx';
import BottomNav from './components/layout/BottomNav.jsx';
import AppRoutes from './routes/AppRoutes.jsx';
import { INITIAL_CART } from './data/initialCart.js';

    function App() {
      const [cart, setCart] = useState(INITIAL_CART);
      const location = useLocation();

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

      const isProductDetail = location.pathname.startsWith('/product');

      return (
        <div className="min-h-screen flex flex-col bg-surface text-on-surface antialiased">
          <AppHeader
            cartCount={totalItemsCount}
            isSubPage={isProductDetail}
            subTitle={isProductDetail ? "Golden Veggie Twist" : ""}
          />

          <AppRoutes
            cart={cart}
            cartCount={totalItemsCount}
            cartTotal={totalAmount}
            onAddToCart={handleAddToCart}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
          />

          {/* Persistent bottom nav on main views */}
          {!isProductDetail && <BottomNav cartCount={totalItemsCount} />}
        </div>
      );
    }

export default App;
