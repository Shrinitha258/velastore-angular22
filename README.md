# VelaStore — Fashion E-commerce Application

A responsive fashion and lifestyle storefront built with **Angular 22**, showcasing modern Angular architecture, reactive state management, lazy loading, reusable components and automated testing.

## Overview

VelaStore is a personal portfolio project designed to demonstrate modern frontend engineering practices through a fashion e-commerce experience.

The application includes product discovery, product details, shopping cart, wishlist, checkout and order history, with a responsive editorial-style interface.

## Tech Stack

- **Framework:** Angular 22
- **Language:** TypeScript
- **State Management:** Angular Signals and computed signals
- **Reactive Programming:** RxJS
- **HTTP:** Angular HttpClient and functional interceptors
- **Forms:** Angular Reactive Forms
- **Styling:** SCSS
- **Routing:** Angular Router with lazy-loaded standalone components
- **Testing:** Vitest and V8 coverage

## Features

- Responsive fashion storefront and product catalogue
- Product search, category filtering and sorting
- Product details with individual routes
- Shopping cart with quantity management
- Wishlist functionality
- LocalStorage persistence for cart and wishlist
- Reactive checkout form with validation
- Demo order placement and order history
- Demo admin functionality for adding and removing products
- Loading and error states for product retrieval
- Centralised HTTP error handling
- Reusable header, footer and product card components
- Lazy-loaded feature routes

## Architecture

The application follows a feature-based structure with shared components and core services.

```text
public/
└── data/
    ├── products.json
    └── categories.json

src/app/
├── core/
│   ├── interceptors/
│   ├── models/
│   └── services/
├── shared/
│   └── components/
│       ├── header/
│       ├── footer/
│       └── product-card/
├── features/
│   ├── home/
│   ├── shop/
│   ├── product-details/
│   ├── cart/
│   ├── wishlist/
│   ├── checkout/
│   ├── orders/
│   ├── account/
│   └── admin/
├── app.component.ts
└── app.routes.ts
```

## Engineering Highlights

- Uses Angular Signals for reactive application state and computed values.
- Uses RxJS Observables for asynchronous product retrieval.
- Uses HttpClient to retrieve catalogue data from a local JSON resource.
- Implements functional HTTP interceptors for centralised error handling.
- Uses Reactive Forms with validation and user feedback.
- Uses lazy-loaded standalone components to separate feature routes.
- Includes automated unit tests for components, services and HTTP behaviour.

## Testing

The project uses Vitest with V8 coverage reporting.

**Latest test results:**

| Metric | Result |
|---|---:|
| Test files passed | 16 / 16 |
| Tests passed | 169 / 169 |
| Statement coverage | 97.83% |
| Branch coverage | 95.86% |
| Function coverage | 86.08% |
| Line coverage | 100% |

Run the tests:

```bash
ng test --coverage
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Angular CLI 22

### Installation

```bash
git clone https://github.com/Shrinitha258/velastore-angular22.git

cd velastore-angular22

npm install
```

### Development server

```bash
npm start
```

Open `http://localhost:4200/` in your browser.

### Production build

```bash
ng build
```

### Run tests

```bash
ng test --coverage
```

## Demo Limitations

VelaStore is a frontend portfolio application, not a production e-commerce platform.

- Product data is retrieved from a local JSON mock resource, not a remote backend.
- Cart and wishlist data are persisted using browser LocalStorage.
- Order history is maintained in browser storage.
- Admin product changes are in-memory only.
- Account functionality is a demonstration, without real authentication.
- Checkout does not process real payments.

A production implementation would require backend APIs, database persistence, secure authentication, server-side authorisation and payment-provider integration.

## Product Images

The demo catalogue uses externally hosted product photography. Image availability and licensing terms depend on the respective providers. Review licensing and usage permissions before commercial use.

## Author

**Shrinitha Nagesh**

Frontend Developer | Angular | TypeScript | JavaScript

[GitHub Repository](https://github.com/Shrinitha258/velastore-angular22)
