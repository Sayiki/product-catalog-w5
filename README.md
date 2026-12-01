# Product Catalog — Code Challenge W5

Dynamic product catalog with cascading dropdown filters (`Main Category` → `Sub-Category` → `Brand`), URL-persisted state via React Router Data APIs, dynamic breadcrumb navigation, and Tailwind CSS styling.

## Getting Started

```bash
npm install
npm run dev
```

## Screenshots

### Initial State
All 8 products are displayed, with only **Main Category** populated and **Sub-Category** / **Brand** empty and disabled.

![Initial State](docs/screenshots/initial-state.png)

### Cascading Filter — Main Category Selected
Selecting **Electronics** enables and populates **Sub-Category**, updates the breadcrumb, and filters the product grid to 4 items.

![Category Selected](docs/screenshots/cascading-category.png)

### Cascading Filter — Full Selection (Category → Sub-Category → Brand)
Selecting **Electronics → Laptop → Apple** updates the breadcrumb and filters down to **MacBook Pro M3**, synchronized with URL search parameters.

![Full Cascading Filter](docs/screenshots/cascading-full.png)
