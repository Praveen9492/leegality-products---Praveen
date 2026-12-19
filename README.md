# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

------------------------------------------------------------------------

# Product Listing App

A simple e-commerce product listing and detail app built for the Leegality Frontend Engineer assessment, using the public [DummyJSON](https://dummyjson.com/docs/products) API.

**Demo:** [leegality-products-praveen.vercel.app]
**Repo:** https://github.com/Praveen9492/leegality-products---Praveen

## Features

- Product grid with image, title, price and star rating
- Pagination (12 products per page)
- Filters: category, price range and brand, all working together
- Search by product title
- Product detail page with description, brand, category, reviews and image pagination
- Loading and error states
- Filters are stored in the URL, so they stay applied when you press Back
- Responsive layout

## Setup

Requires Node 20.19 or higher.

```bash
git clone https://github.com/Praveen9492/leegality-products---Praveen.git
cd leegality-products---Praveen
npm install
npm run dev
```

Open http://localhost:5173

Production build: `npm run build`

## Tech stack

React, React Router, Vite, plain CSS. No UI libraries.

## Project structure

```
src/
  api/          API calls to DummyJSON
  components/   Header, Filters, ProductCard, Stars, Pagination
  pages/        ProductListPage, ProductDetailPage
```

## Assumptions

- DummyJSON has about 194 products, so all are loaded once and filtered on the client.
- Some products have no brand. They are left out of the brand list and show "N/A" on the detail page.
- Selecting several categories or several brands shows products matching any of them. Different filter types are combined with AND.
- The price range is applied with the Apply button. Search runs on Enter.
- The pagination on the detail page switches between the selected product's images.

## Architectural decisions

- **One API file** (`src/api/products.js`) keeps all fetch calls in one place.
- **Client-side filtering and pagination:** DummyJSON cannot combine category, brand and price in one request, so filtering the full list in the browser is simpler and gives instant results.
- **Filters in the URL** (`useSearchParams`): keeps filters when navigating back and makes filtered pages shareable.
- **Back button** uses browser history (`navigate(-1)`), with a fallback to the listing for direct links.
- **Small reusable components** for the card, filters, stars and pagination (the pagination is reused on the detail page).

## Improvements with more time

- Debounced live search
- Server-side pagination with `limit` and `skip` for larger catalogs
- Cache API responses (for example with React Query)
- Skeleton loaders instead of "Loading..."
- Sorting by price and rating
- Automated tests
- Better accessibility (keyboard focus, aria labels)
- Collapsible filter sections on mobile
