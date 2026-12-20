import { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import type { CatalogueFilter, Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface CatalogueViewProps {
  initialFilter: CatalogueFilter;
  onSelectProduct: (product: Product) => void;
}

const FILTER_CHIPS: { id: CatalogueFilter; label: string }[] = [
  { id: 'all', label: `All (${PRODUCTS.length})` },
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'compression', label: 'Compression Fit' },
  { id: 'accessories', label: 'Accessories & Footwear' },
];

const BADGE_CLASSES: Record<Product['catalogueBadgeVariant'], string> = {
  amber: 'bg-amber-drop text-light-on-surface',
  light: 'bg-light-surface-container-lowest text-light-on-surface',
  forest: 'bg-forest-track text-light-on-tertiary',
  blush: 'bg-blush-movement text-light-on-surface',
  lime: 'bg-lime-track text-light-on-surface',
};

type SortKey = 'featured' | 'price-asc' | 'price-desc';

export function CatalogueView({
  initialFilter,
  onSelectProduct,
}: CatalogueViewProps) {
  const [filter, setFilter] = useState<CatalogueFilter>(initialFilter);
  const [sort, setSort] = useState<SortKey>('featured');

  const items = useMemo(() => {
    const base =
      filter === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.collections.includes(filter));
    if (sort === 'price-asc') return [...base].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...base].sort((a, b) => b.price - a.price);
    return base;
  }, [filter, sort]);

  return (
    <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Category Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-light-outline-variant mb-8">
        <div className="flex flex-col gap-1.5">
          <span className="font-label text-xs font-semibold uppercase tracking-widest text-light-secondary">
            Catalogue · {items.length} {items.length === 1 ? 'Product' : 'Products'}
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-tight text-light-on-surface">
            Men, Women &amp; Compression
          </h1>
          <p className="font-body text-[15px] text-light-on-surface-variant">
            Filter by collection or fit type—compression, oversized, or slim
            athletic.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <label
            htmlFor="sort-select"
            className="font-label text-xs font-medium uppercase tracking-wider text-light-on-surface-variant"
          >
            Sort
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-xs font-semibold px-4 py-2 cursor-pointer"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Filter Chips */}
      <div
        id="compression"
        className="flex flex-wrap items-center gap-2 mb-8"
        role="group"
        aria-label="Category filters"
      >
        {FILTER_CHIPS.map((chip) => {
          const active = filter === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(chip.id)}
              className={`px-4 py-2 rounded-full font-label text-xs font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap ${
                active
                  ? 'bg-light-primary text-light-on-primary border border-light-primary'
                  : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {items.map((product) => (
          <article
            key={product.id}
            className="flex flex-col justify-between gap-4 p-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="flex flex-col gap-4">
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="group block relative aspect-[3/4] w-full rounded-sm overflow-hidden bg-light-surface-container-low text-left"
                aria-label={`Select size for ${product.name}`}
              >
                <ProductVisual
                  src={product.image}
                  alt={product.name}
                  fallbackType={product.fallbackType}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span
                  className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-sm font-label text-[11px] font-semibold uppercase tracking-wide ${
                    BADGE_CLASSES[product.catalogueBadgeVariant]
                  }`}
                >
                  {product.catalogueBadge}
                </span>
              </button>

              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left hover:text-light-secondary transition-colors"
                  >
                    <h2 className="font-title font-semibold text-base text-light-on-surface leading-snug">
                      {product.name}
                    </h2>
                  </button>
                  <p className="font-body text-[13px] text-light-on-surface-variant mt-0.5">
                    {product.sizeSummary}
                  </p>
                </div>
                <span className="font-label text-sm font-semibold text-light-on-surface tabular-nums shrink-0 pt-0.5">
                  ${product.price.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="w-full text-center py-2.5 px-4 rounded-full bg-light-primary text-light-on-primary font-label text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors duration-150"
            >
              Select Size
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
