# Product Catalog — Cascading Dropdown Filters (Code Challenge W5)

A dynamic product catalog page with cascading dropdown filters (`Main Category` → `Sub-Category` → `Brand`), URL-persisted filter state, dynamic breadcrumb navigation, and responsive Tailwind CSS styling.

## Technical Stack

- **React 19**
- **React Router DOM** (`createBrowserRouter`, `RouterProvider`, `loader`, `useLoaderData`, `useSearchParams`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Vite**

> **Constraint compliance:** No external state management (Redux, Zustand) or form libraries (React Hook Form) are used.

---

## Project Structure

```text
src/
├── components/
│   ├── Breadcrumb.jsx    # <nav class="product-breadcrumb" aria-label="breadcrumb">
│   ├── FilterBar.jsx     # Cascading <select> inputs + Reset Filter button
│   └── ProductGrid.jsx   # Semantic <section> wrapping the responsive product grid
├── data/
│   └── catalogData.json  # Categories, sub-categories, brands, and products data
├── loaders/
│   └── catalogLoader.js  # React Router Data API loader reading & validating URL params
├── pages/
│   └── CatalogPage.jsx   # Connects loader data and URL search params to the UI
├── index.css             # Tailwind CSS entry & theme tokens
├── main.jsx              # Application root mounting RouterProvider
└── router.jsx            # createBrowserRouter definition
```

---

## Step-by-Step Explanation

### Step 1: Data Loading & URL Validation (`src/loaders/catalogLoader.js`)
1. `createBrowserRouter` in `src/router.jsx` binds `catalogLoader` to the `/` route.
2. Whenever the route loads or URL search parameters change, `catalogLoader({ request })` parses `category`, `subcategory`, and `brand` from `new URL(request.url).searchParams`.
3. Lookup `Map`s (`categoryById`, `subCategoryById`, `brandById`) resolve relationships in $O(1)$ time and validate the hierarchy:
   - If `category` is absent or invalid, `subCategories` and `brands` remain empty `[]`.
   - `subcategory` is only accepted if its `categoryId` matches the selected category.
   - `brand` is only accepted if its `subCategoryId` matches the selected sub-category.
4. Products are enriched with their `categoryName`, `subCategoryName`, and `brandName`, then filtered according to the active selection.
5. A `breadcrumb` array is built dynamically starting from `All Products` down to the deepest active filter.

### Step 2: Initial State & Cascading Dropdowns (`src/components/FilterBar.jsx`)
1. **Initial Load:** Only `select[name="category"]` is populated (`Electronics`, `Apparel`). Both `select[name="subcategory"]` and `select[name="brand"]` are empty and `disabled`.
2. **Select Main Category:** Updating `category` sets `?category=<id>` in the URL, which triggers `catalogLoader` to populate `subCategories` and enable `select[name="subcategory"]`, while `select[name="brand"]` stays disabled.
3. **Select Sub-Category:** Updating `subcategory` sets `?category=<id>&subcategory=<id>`, enabling and populating `select[name="brand"]`.
4. **Select Brand:** Updating `brand` sets `?category=<id>&subcategory=<id>&brand=<id>`, narrowing the grid to that brand's products.

### Step 3: URL State Persistence & Reset (`src/pages/CatalogPage.jsx`)
1. Filter state is stored exclusively in URL search parameters via `useSearchParams()`.
2. Refreshing the browser re-runs `catalogLoader` with the current URL, preserving all selected dropdown values, enabled states, breadcrumb path, and filtered products.
3. Clicking **Reset Filter** calls `setSearchParams({})`, clearing the URL back to `/`, disabling `subcategory` and `brand`, resetting the breadcrumb to `All Products`, and displaying all 8 products.

### Step 4: Strict DOM & Semantic Structure
- `<select name="category">`, `<select name="subcategory">`, `<select name="brand">`
- `<nav className="product-breadcrumb ..." aria-label="breadcrumb">` in `Breadcrumb.jsx`
- Semantic `<section>` wrapping the product grid in `ProductGrid.jsx`

---

## Getting Started

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run lint
npm run build
```

---

## Screenshots

<!-- Add your screenshots here before submitting, e.g.:
![Initial State](./docs/initial-state.png)
![Cascading Filters](./docs/filtered-state.png)
-->
