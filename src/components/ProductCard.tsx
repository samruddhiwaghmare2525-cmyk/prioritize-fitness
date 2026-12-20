import type { Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

const BADGE_CLASSES: Record<NonNullable<Product['badgeVariant']>, string> = {
  light: 'bg-light-surface-container-lowest text-light-on-surface',
  amber: 'bg-amber-drop text-light-on-surface',
  forest: 'bg-forest-track text-light-on-tertiary',
  lime: 'bg-lime-track text-light-on-surface',
};

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <article className="h-full flex flex-col justify-between gap-4 p-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-all duration-200 hover:-translate-y-0.5">
      <div className="flex flex-col gap-4">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="group block relative aspect-[3/4] w-full rounded-sm bg-light-surface-container-low overflow-hidden text-left"
          aria-label={`View ${product.name}`}
        >
          <ProductVisual
            src={product.image}
            alt={product.imageAlt}
            fallbackType={product.fallbackType}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          {product.badge && (
            <span
              className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-sm font-label text-[11px] font-semibold uppercase tracking-wider ${
                BADGE_CLASSES[product.badgeVariant || 'light']
              }`}
            >
              {product.badge}
            </span>
          )}
        </button>

        <header className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-left hover:text-light-secondary transition-colors"
            >
              <h3 className="font-title font-semibold text-base text-light-on-surface leading-snug">
                {product.name}
              </h3>
            </button>
            <p className="font-body text-[13px] text-light-on-surface-variant mt-0.5">
              {product.subtitle}
            </p>
          </div>
          <span className="font-label text-sm font-semibold text-light-on-surface tabular-nums shrink-0 pt-0.5">
            ${product.price.toFixed(2)}
          </span>
        </header>
      </div>

      <footer className="flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="flex-1 text-center py-2.5 px-4 rounded-full bg-light-primary text-light-on-primary font-label text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
        >
          View &amp; Select Size
        </button>
      </footer>
    </article>
  );
}
