import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, LOOKBOOK_IMAGE, PRODUCTS } from '../data/catalog';
import type { PageRoute, Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface LookbookViewProps {
  onSelectProduct: (product: Product) => void;
  onNavigate: (route: PageRoute) => void;
}

export function LookbookView({ onSelectProduct, onNavigate }: LookbookViewProps) {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-5">
          <p className="font-label text-xs font-semibold uppercase tracking-widest text-light-secondary">
            Campaign 01 · Editorial Lookbook
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-light-on-surface leading-tight text-balance">
            What Your Movement Needs.
          </h1>
          <p className="font-body text-lg text-light-on-surface-variant leading-relaxed">
            Photographed in natural studio warmth and terracotta track light.
            Drop 01 distills our training uniform down to six purposeful pieces.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors"
          >
            <span>Shop All 6 Pieces</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-light-outline-variant">
          <ProductVisual
            src={HERO_IMAGE}
            alt="Prioritize Campaign 01 studio editorial"
            className="w-full aspect-[16/9] object-cover"
          />
        </div>
      </section>

      <section className="rounded-2xl overflow-hidden bg-blush-movement border border-light-primary grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7">
          <ProductVisual
            src={LOOKBOOK_IMAGE}
            alt="Athlete mid-stride on outdoor terracotta running track"
            className="w-full h-full object-cover min-h-[300px]"
          />
        </div>
        <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between gap-6">
          <p className="font-label text-xs font-semibold uppercase tracking-widest text-light-on-surface">
            Look 02 · Early Track Intervals
          </p>
          <div className="space-y-3">
            <h2 className="font-display font-bold text-3xl text-light-on-surface leading-tight">
              Built for cadence and recovery.
            </h2>
            <p className="font-body text-base text-light-on-surface leading-relaxed">
              Dense ribbed compression paired with chalk soles and espresso
              neutrals — zero distractions when the clock starts.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectProduct(PRODUCTS[0])}
            className="w-fit inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-xs font-semibold uppercase tracking-wider"
          >
            <span>Shop the Look</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-display font-bold text-3xl text-light-on-surface">
          Featured Pairings
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, index) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className="group text-left flex flex-col gap-3"
            >
              <div className="aspect-[3/4] rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                <ProductVisual
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackType={product.fallbackType}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div>
                <p className="font-label text-[11px] font-semibold uppercase tracking-widest text-light-secondary">
                  0{index + 1}. {product.dropTag}
                </p>
                <p className="font-title font-semibold text-base text-light-on-surface">
                  {product.name}
                </p>
                <p className="font-body text-sm text-light-on-surface-variant tabular-nums">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
