import React from 'react';
import { Link, useLocation } from 'react-router-dom';

    function BottomNav({ cartCount }) {
      const location = useLocation();
      const current = location.pathname;

      return (
        <>
          <nav className="site-bottom-nav fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl z-50 pb-safe bg-surface/95 backdrop-blur-xl rounded-t-2xl border border-b-0 border-primary/5 shadow-[0_-8px_24px_-16px_rgba(46,21,1,0.2)]">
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
                onClick={() => window.scrollTo(0, 0)}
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
