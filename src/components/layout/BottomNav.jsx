import React from 'react';
import { Link, useLocation } from 'react-router-dom';

    function BottomNav({ cartCount }) {
      const location = useLocation();
      const current = location.pathname;

      return (
        <>
          <a
            aria-label="Chat on WhatsApp"
            className="fixed bottom-24 right-margin z-40 bg-[#25D366] text-white px-space-md py-space-xs rounded-full flex items-center gap-space-2xs shadow-[0_8px_24px_-4px_rgba(23,77,50,0.24)] hover:brightness-105 active:scale-95 transition-all"
            href="https://wa.me/919711636718"
            target="_blank"
            rel="noreferrer"
          >
            <span className="material-symbols-outlined text-[22px]">chat</span>
            <span className="font-label-md text-label-md">WhatsApp Support</span>
          </a>

          <nav className="fixed bottom-0 w-full z-50 pb-safe bg-surface/90 backdrop-blur-xl shadow-[0_-2px_12px_rgba(46,21,1,0.06)]">
            <div className="flex justify-around items-center h-20 px-space-xs max-w-md mx-auto">
              <Link
                to="/"
                className={`flex flex-col items-center justify-center gap-space-2xs w-16 h-14 transition-colors ${
                  current === '/' ? 'text-primary font-bold' : 'text-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-[22px]">bakery_dining</span>
                <span className="font-label-sm text-label-sm">Home</span>
              </Link>
              <Link
                to="/menu"
                className={`flex flex-col items-center justify-center gap-space-2xs w-16 h-14 transition-colors ${
                  current === '/menu' ? 'text-primary font-bold' : 'text-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-[22px]">menu_book</span>
                <span className="font-label-sm text-label-sm">Our Menu</span>
              </Link>
              <Link
                to="/combos"
                className={`flex flex-col items-center justify-center gap-space-2xs w-16 h-14 transition-colors ${
                  current === '/combos' ? 'text-primary font-bold' : 'text-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-[22px]">celebration</span>
                <span className="font-label-sm text-label-sm">Combos</span>
              </Link>
              <Link
                to="/cart"
                className={`relative flex flex-col items-center justify-center gap-space-2xs w-16 h-14 transition-colors ${
                  current === '/cart' ? 'text-primary font-bold' : 'text-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
                {cartCount > 0 && (
                  <span className="absolute top-1.5 right-3 bg-primary text-on-primary font-label-sm text-[9px] w-4 h-4 rounded-full flex items-center justify-center leading-none">
                    {cartCount}
                  </span>
                )}
                <span className="font-label-sm text-label-sm">Cart</span>
              </Link>
            </div>
          </nav>
        </>
      );
    }

    // SCREEN 1: Home Page

export default BottomNav;
