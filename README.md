# Reaching Dreams — Editorial Store Concept

A standalone, GitHub Pages–ready storefront concept for **Reaching Dreams**. It borrows the rhythm of a minimal monochrome fashion editorial—large type, restrained microcopy, strict grids—and rebuilds it around the real Reaching Dreams product catalog.

This repository is a visual prototype, not the live Shopify theme. Product detail links hand off to the live Shopify store.

![Reaching Dreams desktop preview](preview/desktop.png)

## Included

- Responsive desktop, tablet, and mobile layouts
- Eight real products from the Reaching Dreams catalog
- Original AI-generated editorial model photography
- Product filtering, search, wishlist, quick view, and a local concept bag
- Scroll reveals, hero parallax, magnetic buttons, ticker motion, and reduced-motion support
- No framework and no build step

## Run locally

Serve the folder over HTTP so `products.json` can load:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173`.

## Project structure

```text
.
├── index.html
├── styles.css
├── app.js
├── products.json
└── assets
    ├── editorial   # Original generated campaign photography
    ├── products    # Existing catalog photography
    ├── cutouts     # Existing transparent product cutouts
    └── fonts
```

## Notes

- Wishlist and concept-bag state are stored only in the browser with `localStorage`.
- Prices and product links come from the local catalog snapshot. Shopify remains the source of truth for availability, checkout, policies, and customer accounts.
- The fictional people in the editorial campaign assets were generated for this concept and do not depict real endorsers.
