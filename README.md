# VelaStore — Angular 22 fashion storefront

VelaStore is a fashion and lifestyle e-commerce portfolio application built with Angular 22, standalone components, lazy-loaded routes, TypeScript, Signals, RxJS, HttpClient and SCSS.

## Run locally

```bash
npm install --legacy-peer-deps
npm start
```

Open http://localhost:4200.

## Build and test

```bash
npm run build
npm test
```

## Project structure

```text
public/data/
├── products.json          # Mock catalogue endpoint
└── categories.json        # Catalogue category data

src/app/
├── core/
│   ├── models/
│   └── services/
│       ├── product.service.ts  # HttpClient GET request
│       └── shop.service.ts     # Signals, cart, wishlist and orders
├── shared/components/
│   ├── header/
│   ├── footer/
│   └── product-card/
├── features/
│   ├── home/
│   ├── shop/
│   ├── product-details/
│   ├── cart/
│   ├── wishlist/
│   ├── account/
│   ├── checkout/
│   ├── orders/
│   └── admin/
├── app.component.ts/html/scss
└── app.routes.ts
```

## Included functionality

- Responsive editorial-style fashion storefront
- Product catalogue loaded from a JSON file using Angular HttpClient
- Observable-based product service and subscription with loading/error states
- Product search, category filtering and sorting using Angular Signals and computed state
- Product detail routes
- Cart with quantity updates and LocalStorage persistence
- Wishlist with LocalStorage persistence
- Demo checkout and order history
- Demo admin product add/remove (in-memory only)
- Shared header, footer and reusable product card
- Lazy-loaded standalone feature routes

## Engineering notes and demo limitations

The JSON catalogue is a local mock API resource. It demonstrates an HTTP GET request, an Observable and subscription, but it is not a remote backend. Cart, wishlist and orders are stored in browser LocalStorage. Admin product changes are in-memory and are not written back to the JSON file. Account and checkout flows are demonstrations; there is no real authentication, payment processing or server-side persistence.

Before production use, connect a backend API and database, implement secure authentication and server-side authorisation, integrate a payment provider, and expand automated test coverage.

## Product image sources

The demo catalogue references externally hosted product photographs. Image URLs may change or become unavailable; replace them with appropriately licensed, locally managed photography before commercial use. Check each provider's current terms before commercial use.
