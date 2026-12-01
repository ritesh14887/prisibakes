# PriSi Bakes React app

A componentized Vite + React version of the supplied PriSi Bakes page.

## Run locally

```sh
npm install
npm run dev
```

## Structure

- `src/components/layout/` contains the shared header, footer, and bottom navigation.
- `src/pages/` contains the home, menu, party-combo, product-detail, and cart screens.
- `src/routes/AppRoutes.jsx` declares the browser routes.
- `src/App.jsx` owns shared cart state and the persistent site layout.
- `src/data/initialCart.js` contains the initial demo cart contents.
- `public/images/` contains local copies of every downloadable image referenced by the page.

The original design uses the Tailwind CDN and the supplied Tailwind theme in `index.html`; fonts and Material Symbols are loaded from Google Fonts. The supplied logo URL redirects to Google sign-in, so `public/images/brand-logo.svg` is a local placeholder mark; the other 27 referenced images are downloaded locally.
