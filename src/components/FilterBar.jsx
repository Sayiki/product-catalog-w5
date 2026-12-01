export function FilterBar({
  categories,
  subCategories,
  brands,
  selected,
  onCategoryChange,
  onSubCategoryChange,
  onBrandChange,
  onReset,
}) {
  const hasActiveFilter = Boolean(
    selected.category || selected.subcategory || selected.brand,
  );

  const selectClassName =
    'h-10 w-full appearance-none rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] pr-9 pl-3 text-sm font-normal text-[#1f1b16] transition-[color,background-color,border-color] duration-150 ease-[var(--ease-unslop)] outline-none hover:border-[#1f1b16]/24 focus:border-[#c2410c] focus:bg-[#fdfbf7] focus:ring-2 focus:ring-[#c2410c]/15 disabled:cursor-not-allowed disabled:border-[#1f1b16]/6 disabled:bg-[#efe9df]/70 disabled:text-[#7b7266]';

  return (
    <div className="rounded-2xl border border-[#1f1b16]/8 bg-[#fdfbf7] p-4 shadow-[0_1px_2px_rgba(31,27,22,0.05)] sm:p-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="filter-category"
            className="flex items-center gap-2 text-[13px] font-medium text-[#5e554a]"
          >
            {selected.category && (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#c2410c]"
              />
            )}
            Main Category
          </label>
          <div className="relative">
            <select
              id="filter-category"
              name="category"
              value={selected.category}
              onChange={(e) => onCategoryChange(e.target.value)}
              className={selectClassName}
            >
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#7b7266]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="filter-subcategory"
            className="flex items-center gap-2 text-[13px] font-medium text-[#5e554a]"
          >
            {selected.subcategory && (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#c2410c]"
              />
            )}
            Sub-Category
          </label>
          <div className="relative">
            <select
              id="filter-subcategory"
              name="subcategory"
              value={selected.subcategory}
              disabled={!selected.category}
              onChange={(e) => onSubCategoryChange(e.target.value)}
              className={selectClassName}
            >
              <option value="">
                {selected.category ? 'All sub-categories' : 'Select category first'}
              </option>
              {subCategories.map((subCategory) => (
                <option key={subCategory.id} value={subCategory.id}>
                  {subCategory.name}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#7b7266]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="filter-brand"
            className="flex items-center gap-2 text-[13px] font-medium text-[#5e554a]"
          >
            {selected.brand && (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#c2410c]"
              />
            )}
            Brand
          </label>
          <div className="relative">
            <select
              id="filter-brand"
              name="brand"
              value={selected.brand}
              disabled={!selected.subcategory}
              onChange={(e) => onBrandChange(e.target.value)}
              className={selectClassName}
            >
              <option value="">
                {selected.subcategory ? 'All brands' : 'Select sub-category first'}
              </option>
              {brands.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.name}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#7b7266]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>

        <div className="flex">
          <button
            type="button"
            onClick={onReset}
            disabled={!hasActiveFilter}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#1f1b16]/12 bg-[#1f1b16] px-4 text-sm font-medium text-[#fdfbf7] transition-[color,background-color,border-color,transform] duration-150 ease-[var(--ease-unslop)] hover:bg-[#332c24] focus:ring-2 focus:ring-[#c2410c]/25 focus:outline-none active:scale-[0.98] disabled:cursor-not-allowed disabled:border-[#1f1b16]/6 disabled:bg-[#efe9df] disabled:text-[#7b7266] disabled:active:scale-100"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Reset Filter
          </button>
        </div>
      </div>
    </div>
  );
}
