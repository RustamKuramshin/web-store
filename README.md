# Neon Market — Demo Web Store

A stylish, fast, and fully client‑side demo of an online store built with React 19 + Vite + TypeScript. Explore a modern storefront UI with a catalog, product pages, cart, checkout, and basic mocked auth — all powered by a tiny mock API and localStorage, no backend required.

## Highlights
- Modern stack: React 19, React Router 7, Vite 7, TypeScript 5, ESLint.
- Realistic UX flow: home, catalog with search and category filters, product details, cart, checkout, profile, and orders pages.
- Mock API: products and categories served from public/mock/*.json; cart and auth state persisted in localStorage.
- Theming: instant light/dark theme toggle stored in localStorage.
- Fast dev experience: Vite HMR, type‑safe components, minimal setup.

## Tech Stack
- React 19, React DOM
- React Router 7
- Vite 7
- TypeScript 5
- ESLint (with react-refresh and react-hooks plugins)

## Project Structure (key parts)
```
web-store/
├─ public/
│  └─ mock/
│     ├─ products.json       # product catalog mock
│     └─ categories.json     # categories mock
├─ src/
│  ├─ api/
│  │  └─ client.ts           # mock API + localStorage cart/auth
│  ├─ components/
│  │  ├─ ProductCard.tsx
│  │  ├─ ProductGrid.tsx
│  │  └─ ui/ (Button, Input)
│  ├─ layout/
│  │  └─ AppLayout.tsx       # header, nav, search, theme toggle
│  ├─ pages/                 # Home, Catalog, Product, Cart, Checkout,
│  │                         # Auth, Profile, Orders, NotFound
│  ├─ styles/ (theme.css)
│  ├─ App.tsx                # routes
│  ├─ main.tsx               # app bootstrap
│  └─ types.ts               # shared types
├─ index.html                # app entry (sets title)
├─ vite.config.ts            # Vite + React plugin
└─ package.json              # scripts and deps
```

## Features in Detail
- Catalog with search and category filtering (query params q, categoryId)
- Product details with image, brand, price, description, and actions
- Cart with quantity controls and summary; persisted in localStorage
- Checkout form (mocked submission)
- Basic auth flow (mocked) + profile and orders pages
- Responsive layout and accessible UI controls

## Getting Started
Prerequisites:
- Node.js 18+ (recommended 20+)
- npm (or pnpm/yarn)

Install dependencies:
```
npm install
```

Start the dev server:
```
npm run dev
```
Vite will print a local URL (usually http://localhost:5173). Open it in your browser.

Build for production:
```
npm run build
```
The output is generated in dist/.

Preview the production build locally:
```
npm run preview
```

Lint the project:
```
npm run lint
```

## Configuration Notes
- Mock data lives under public/mock/*.json. Update these files to change catalog/categories.
- The mock layer is enabled in src/api/client.ts via USE_MOCK = true. It also stores:
  - Cart in localStorage key: webstore:cart
  - User in localStorage key: webstore:user
- The theme preference is stored in localStorage key: theme and applied on document.documentElement (data-theme attribute).
- Routing is defined in src/App.tsx using React Router 7.

## Customization Ideas
- Replace mock API with a real backend (REST/GraphQL). Keep the ApiResult shape for smooth migration.
- Add payments (Stripe test mode) to replace the mock checkout.
- Implement wishlist and order history persistence.
- Improve accessibility and add end‑to‑end tests (Playwright/Cypress).

## FAQ
- Why are there no server calls? This is a self‑contained demo. Mock data and localStorage make it easy to run anywhere.
- Can I deploy it to static hosting? Yes — the app is a static SPA build. Just serve dist/ with any static host.

## License
This is a demo project intended for learning and showcasing. If you plan to use it publicly, add a proper LICENSE file (e.g., MIT) to the repository.

---
Made with React, Vite, and neon vibes. ✨