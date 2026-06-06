# Bloom · Skincare Rooted in Nature

A luxury e-commerce storefront for **Bloom**, a premium natural skincare brand.
Soft, minimal, light theme with an *organic luxury* design direction
(Glossier meets Aesop).

## Design

- **Warm cream** `#FDF8F3` background
- **Sage green** `#8FAF8A` accents
- **Dark brown** `#2C1810` text
- Soft shadows, generous whitespace
- **Cormorant Garamond** for headlines, **Jost** for body (Google Fonts)

## Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** with a custom warm color config
- **Framer Motion** for all transitions (page load, product hover, cart
  sidebar, fly-to-cart)
- `useState` for cart logic
- All dummy data — 12 hardcoded products
- Real product photography hotlinked from [Pexels](https://www.pexels.com)
  (free to use, no attribution required), with the warm gradients kept as an
  automatic fallback if an image fails to load

## Features

1. **Navbar** — centered logo, categories left, icons right (search, account,
   bag with counter badge). Compacts into a sticky blurred bar on scroll.
2. **Hero** — full-width gradient editorial backdrop, large serif headline with
   soft staggered fade-in, "Shop Now" + "Learn More" CTAs.
3. **Category strip** — 4 circular category cards with hover scale + color tint.
4. **Featured products** — 8-card responsive grid; "Add to Cart" slides up on
   hover and the item *flies* to the cart icon while the counter increments.
5. **Story section** — editorial split with a 2×2 grid of stats cards.
6. **Bestseller carousel** — horizontal snap-scroll with arrow navigation.
7. **Cart sidebar** — slides in from the right with backdrop, quantity controls,
   subtotal, and checkout.
8. **Newsletter** — minimal centered email capture.
9. **Footer** — 4-column grid on a warm dark background.

Fully mobile responsive throughout.

## Getting Started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run preview  # preview the production build
```
