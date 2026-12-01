import { useLoaderData, useSearchParams } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { FilterBar } from '../components/FilterBar';
import { ProductGrid } from '../components/ProductGrid';

export function CatalogPage() {
  const {
    categories,
    subCategories,
    brands,
    products,
    totalProductsCount,
    selected,
    breadcrumb,
  } = useLoaderData();

  const [, setSearchParams] = useSearchParams();

  const handleCategoryChange = (categoryId) => {
    if (!categoryId) {
      setSearchParams({});
      return;
    }
    setSearchParams({ category: categoryId });
  };

  const handleSubCategoryChange = (subCategoryId) => {
    if (!subCategoryId) {
      setSearchParams({ category: selected.category });
      return;
    }
    setSearchParams({
      category: selected.category,
      subcategory: subCategoryId,
    });
  };

  const handleBrandChange = (brandId) => {
    if (!brandId) {
      setSearchParams({
        category: selected.category,
        subcategory: selected.subcategory,
      });
      return;
    }
    setSearchParams({
      category: selected.category,
      subcategory: selected.subcategory,
      brand: brandId,
    });
  };

  const handleReset = () => {
    setSearchParams({});
  };

  const handleBreadcrumbNavigate = (params) => {
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#1f1b16]">
      <header className="border-b border-[#1f1b16]/8 bg-[#fdfbf7]">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[#7b7266]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#c2410c]"
            />
            <span>Goods Catalog</span>
          </div>
          <h1 className="text-[28px] leading-[1.15] font-medium tracking-[-0.02em] text-[#1f1b16] sm:text-[32px]">
            Electronics &amp; Apparel
          </h1>
          <p className="text-sm text-[#5e554a]">
            Browse laptops, smartphones, tops, and footwear by category, sub-category, and brand
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumb items={breadcrumb} onNavigate={handleBreadcrumbNavigate} />

        <FilterBar
          categories={categories}
          subCategories={subCategories}
          brands={brands}
          selected={selected}
          onCategoryChange={handleCategoryChange}
          onSubCategoryChange={handleSubCategoryChange}
          onBrandChange={handleBrandChange}
          onReset={handleReset}
        />

        <ProductGrid
          products={products}
          totalProductsCount={totalProductsCount}
        />
      </main>
    </div>
  );
}
