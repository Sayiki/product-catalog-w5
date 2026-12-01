const priceFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

function ShelfIllustration({ categoryId }) {
  if (categoryId === 'C1') {
    return (
      <div className="flex h-20 items-center justify-between rounded-lg border border-[#1f1b16]/6 bg-[#efe9df]/65 px-4">
        <svg
          aria-hidden="true"
          className="h-6 w-6 text-[#5e554a]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M2 20h20" />
        </svg>
        <span className="h-2 w-2 rounded-full bg-[#c2410c]" />
      </div>
    );
  }

  return (
    <div className="flex h-20 items-center justify-between rounded-lg border border-[#1f1b16]/6 bg-[#efe9df]/65 px-4">
      <svg
        aria-hidden="true"
        className="h-6 w-6 text-[#5e554a]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z" />
      </svg>
      <span className="h-2 w-2 rounded-full bg-[#1f1b16]/35" />
    </div>
  );
}

export function ProductGrid({ products, totalProductsCount }) {
  return (
    <section aria-label="Product Catalog" className="space-y-4">
      <div className="flex items-baseline justify-between border-b border-[#1f1b16]/8 pb-3">
        <h2 className="text-base font-medium text-[#1f1b16]">Products</h2>
        <p className="font-mono text-xs text-[#7b7266] tabular-nums">
          {products.length} of {totalProductsCount} items
        </p>
      </div>

      {products.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#1f1b16]/16 bg-[#fdfbf7] p-12 text-center">
          <p className="text-sm font-medium text-[#1f1b16]">
            No products match the selected filters
          </p>
          <p className="mt-1 text-sm text-[#5e554a]">
            Choose another combination or reset the filters
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.id}
              className="flex flex-col justify-between rounded-xl border border-[#1f1b16]/8 bg-[#fdfbf7] p-4 shadow-[0_1px_2px_rgba(31,27,22,0.04)] transition-[border-color,background-color] duration-150 ease-[var(--ease-unslop)] hover:border-[#1f1b16]/20 hover:bg-white"
            >
              <div>
                <ShelfIllustration categoryId={product.categoryId} />

                <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#7b7266]">
                  <span>
                    {product.categoryName} · {product.subCategoryName}
                  </span>
                  <span className="font-mono tabular-nums">{product.id}</span>
                </div>

                <p className="mt-2 text-[13px] font-medium text-[#5e554a]">
                  {product.brandName}
                </p>
                <h3 className="mt-0.5 text-base font-medium text-[#1f1b16]">
                  {product.name}
                </h3>
              </div>

              <div className="mt-5 border-t border-[#1f1b16]/8 pt-3">
                <span className="font-mono text-sm font-medium text-[#1f1b16] tabular-nums">
                  {priceFormatter.format(product.price)}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
