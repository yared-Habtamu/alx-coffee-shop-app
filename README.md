# ALX Coffee Shop - Next.js + TypeScript + Tailwind (Mobile-first)

This repository is a beginner-friendly, mobile-first coffee shop demo built with Next.js 13+ (App Router), TypeScript, and TailwindCSS. It implements an onboarding flow, product browsing, item detail, cart, ordering, and delivery tracking pages using mock data and a simple client-side cart context.

Features implemented

- Onboarding screen with full-screen background and CTA
- Home page with location header, search, promo banner, categories, product cards, and bottom navigation
- Item detail page with product info, size selector, and Buy CTA
- Cart page with item list, quantity controls, subtotal, and checkout CTA
- Order page with Deliver/Pick Up tabs, address, discounts, payment summary, and Order CTA
- Delivery tracking page with map placeholder, ETA, status, and courier card
- Mock data for products, addresses, and courier in `data/`
- Modular, reusable components in `components/`
- TailwindCSS for mobile-first responsive styling

How this was built (high-level)

1. Scaffolding
   - Next.js 13+ (app router) with TypeScript `tsconfig.json`.
   - TailwindCSS configured via `tailwind.config.cjs` and `postcss.config.cjs`.
2. Structure
   - `app/` contains route pages (Onboarding `/`, Home `/home`, Item `/item/[id]`, Cart `/cart`, Order `/order`, Delivery `/delivery`).
   - `components/` contains reusable UI pieces like `ProductCard` and `BottomNav`.
   - `data/` contains mock datasets for products, addresses, and courier info.
   - `context/CartContext.tsx` is a simple client-side cart manager.
3. Styling
   - TailwindCSS classes are used throughout. The design is mobile-first with simple layouts that match the SRS mockups closely.

Challenges faced and solutions

- Full Next.js build not executed here: I created a complete file scaffold but didn't run `npm install` and `npm run dev` inside this environment. Locally you'll need to install dependencies (see Setup).
- Tailwind directives in CSS may show linter warnings until dependencies are installed. This is expected; after installing node modules the build tooling will process Tailwind directives.
- Images are placeholder binaries in `public/`—replace with real assets for production.

Setup for beginners (complete)

1. Install Node.js (v18+ recommended).
2. In a terminal, from the project root run:

```pwsh
# install dependencies
npm install

# run development server
npm run dev
```

3. Open http://localhost:3000 in your browser.

Build for production

```pwsh
npm run build
npm start
```

Notes about mock data and backend integration

- This project uses local mock data in `data/` exported as modules. In a real app you'd replace these with API calls (fetch/axios) to your backend. To integrate:
  - Create API endpoints (REST or GraphQL) that return product lists, product details, user addresses, and courier status.
  - Replace imports from `data/` with fetch calls in page-level `useEffect` or Next.js server components using `fetch` inside async Server Components.

Next steps and improvements

- Add proper accessibility (aria labels) and keyboard navigation.
- Add real authentication and persisted cart (localStorage or backend sync).
- Replace placeholder images with optimized assets and implement Image component from Next.js.
- Add unit tests and E2E tests.

If you want, I can run the project locally in this environment (install deps and start dev server) and validate pages. Tell me if you want me to do that and I'll run the commands and report results.

Repository housekeeping before push

- A `.gitignore` has been added to exclude `node_modules`, build output (`.next/`, `out/`), local env files and common editor/system files. This prevents large or secret files from being committed accidentally.
- An `.env.example` was added. Copy it to `.env.local` and update values before running if you need environment variables. Do NOT commit your real `.env.local`.

Basic git steps for beginners

```pwsh
# create a branch for your work (recommended)
git checkout -b feature/coffee-ui

# add files and commit
git add .
git commit -m "feat: scaffold coffee shop app"

# push branch to origin
git push -u origin feature/coffee-ui
```

After pushing, open a Pull Request on GitHub to merge into `main`.
