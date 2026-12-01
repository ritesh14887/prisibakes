import React from 'react';

    function AppFooter() {
      return (
        <footer className="mt-space-2xl pt-space-xl pb-space-lg flex flex-col items-center text-center gap-space-sm bg-surface-container-low rounded-lg p-space-lg shadow-[0_4px_16px_-2px_rgba(121,84,56,0.06)]">
          <img alt="PriSi Bakes bakery mark" className="w-20 h-20 object-contain mb-space-2xs" src="/images/brand-logo.jpeg" />
          <p className="font-headline-md text-headline-md text-primary">PriSi Bakes</p>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs italic">
            “Everything made from scratch, every single time”
          </p>
          <div className="flex flex-wrap items-center justify-center gap-space-md text-secondary mt-space-xs">
            <a className="flex items-center gap-space-2xs font-label-md text-label-md hover:text-primary transition-colors" href="https://instagram.com/PriSi.bakes" target="_blank" rel="noreferrer">
              <span className="material-symbols-outlined text-[16px]">photo_camera</span>@PriSi.bakes
            </a>
            <a className="flex items-center gap-space-2xs font-label-md text-label-md hover:text-primary transition-colors" href="tel:9711636718">
              <span className="material-symbols-outlined text-[16px]">call</span>9711636718
            </a>
          </div>
          <p className="font-label-sm text-label-sm text-outline mt-space-xs">© 2024 PriSi Bakes. All artisanal rights reserved.</p>
        </footer>
      );
    }

    // Bottom Navigation Bar

export default AppFooter;
