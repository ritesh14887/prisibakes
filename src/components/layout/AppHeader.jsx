import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

    function AppHeader({ cartCount, isSubPage = false, subTitle = "" }) {
      const navigate = useNavigate();

      return (
        <header className="fixed top-0 w-full z-50 pt-safe bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
          {!isSubPage && (
            <div className="bg-primary-container text-surface px-margin py-space-2xs flex items-center justify-center text-center">
              <p className="font-label-sm text-label-sm tracking-wide text-surface-container-low flex items-center gap-space-2xs">
                <span className="material-symbols-outlined text-[14px]">local_shipping</span>
                Freshly baked with love | Pre-order 4 hours in advance
              </p>
            </div>
          )}
          <div className={`${isSubPage ? 'h-16' : 'h-20'} px-margin flex items-center justify-between`}>
            <div className="flex items-center gap-space-sm">
              {isSubPage && (
                <button
                  aria-label="Go back"
                  className="w-11 h-11 -ml-space-2xs flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container transition-colors"
                  onClick={() => navigate(-1)}
                >
                  <span className="material-symbols-outlined text-[24px]">arrow_back</span>
                </button>
              )}
              <Link to="/" className="flex items-center gap-space-sm">
                <img alt="PriSi Bakes bakery mark" className="h-12 w-12 object-contain" src="/images/brand-logo.jpeg" />
                {!isSubPage ? (
                  <div className="flex flex-col">
                    <div className="flex items-center gap-space-2xs">
                      <span className="font-headline-md text-headline-md text-primary leading-none">PriSi Bakes</span>
                    </div>
                    <span className="font-label-sm text-label-sm text-secondary leading-tight">Baked with Love</span>
                  </div>
                ) : (
                  <h1 className="font-headline-md text-headline-md text-primary tracking-tight">{subTitle || 'Product Details'}</h1>
                )}
              </Link>
            </div>
            <div className="flex items-center gap-space-xs">
              {!isSubPage && (
                <Link
                  to="/cart"
                  className="relative w-11 h-11 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-variant transition-colors"
                >
                  <span className="material-symbols-outlined text-primary text-[22px]">shopping_bag</span>
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary text-on-primary font-label-sm text-label-sm w-5 h-5 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
              )}
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
              </div>
            </div>
          </div>
        </header>
      );
    }

    // Shared Footer

export default AppHeader;
