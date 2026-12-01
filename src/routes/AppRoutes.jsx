import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from '../pages/HomePage.jsx';
import MenuPage from '../pages/MenuPage.jsx';
import CombosPage from '../pages/CombosPage.jsx';
import ProductDetailPage from '../pages/ProductDetailPage.jsx';
import CartPage from '../pages/CartPage.jsx';

function AppRoutes({ cart, cartCount, cartTotal, onAddToCart, onUpdateQty, onRemoveItem, onClearCart }) {
  return (
    <Routes>
      <Route path="/" element={<HomePage onAddToCart={onAddToCart} />} />
      <Route
        path="/menu"
        element={
          <MenuPage
            cartCount={cartCount}
            cartTotal={cartTotal}
            onAddToCart={onAddToCart}
          />
        }
      />
      <Route path="/combos" element={<CombosPage onAddToCart={onAddToCart} />} />
      <Route
        path="/product/golden-veggie-twist"
        element={<ProductDetailPage onAddToCart={onAddToCart} />}
      />
      <Route
        path="/cart"
        element={
          <CartPage
            cart={cart}
            onUpdateQty={onUpdateQty}
            onRemoveItem={onRemoveItem}
            onClearCart={onClearCart}
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
