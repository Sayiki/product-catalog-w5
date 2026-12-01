export function Breadcrumb({ items, onNavigate }) {
  return (
    <nav
      className="product-breadcrumb flex flex-wrap items-center gap-2 text-sm text-[#5e554a]"
      aria-label="breadcrumb"
    >
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.label} className="inline-flex items-center gap-2">
              {index > 0 && (
                <span aria-hidden="true" className="text-[#7b7266]">
                  /
                </span>
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className="inline-flex items-center gap-2 font-medium text-[#1f1b16]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#c2410c]"
                  />
                  {item.label}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate(item.params)}
                  className="rounded-md px-1.5 py-0.5 text-[#5e554a] transition-[color,background-color] duration-150 ease-[var(--ease-unslop)] hover:bg-[#efe9df] hover:text-[#1f1b16] focus:ring-2 focus:ring-[#c2410c]/25 focus:outline-none"
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
