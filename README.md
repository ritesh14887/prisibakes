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
- `src/App.jsx` owns shared cart state, which starts empty, and the persistent site layout.
- `public/images/` contains local copies of every downloadable image referenced by the page.

The original design uses the Tailwind CDN and the supplied Tailwind theme in `index.html`; fonts and Material Symbols are loaded from Google Fonts. The brand logo in `public/images/brand-logo.jpeg` is used in the header, footer, and as the site favicon; the other 27 referenced images are downloaded locally.
