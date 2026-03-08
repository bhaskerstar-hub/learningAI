# Fashion Store (Indya-style)

A Next.js fashion e-commerce front-end inspired by House of Indya: Indian ethnic wear catalog with a clean look, clear navigation, and easy browsing. Checkout is prepared (cart, Add to bag) but not yet connected to payments.

## Tech stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** for styling
- **Sanity** (optional) for products and categories; runs on **mock data** when Sanity is not configured

## Getting started

**1. Install Node.js** (if you don’t have it):

- From [nodejs.org](https://nodejs.org/) (LTS), or  
- With Homebrew: `brew install node`, or  
- With nvm: `nvm install --lts`

**2. Install dependencies and run the site:**

```bash
cd fashion-store
npm install
npm run dev
```

**3. Open in browser:** [http://localhost:3000](http://localhost:3000)

The site uses mock categories and products by default (no CMS setup required).

## Environment (optional)

To use **Sanity** instead of mock data, create `.env.local`:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
```

See [sanity/README.md](sanity/README.md) for schema setup and Studio.

## Features

- **Home:** Hero, featured categories, featured products
- **Category pages:** Product grid with category sidebar and sort (new, price low/high)
- **Product page:** Image gallery, price, Add to bag
- **Cart:** Drawer with line items and “Checkout coming soon” message
- **Layout:** Sticky header with nav dropdowns, search placeholder, cart icon; footer with links and newsletter

## Scripts

- `npm run dev` – development server
- `npm run build` – production build
- `npm run start` – run production build
- `npm run lint` – ESLint
