import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FEATURED_DROPS, HERO_IMAGE, LOOKBOOK_IMAGE, PRODUCTS } from '../data/catalog';
import type { CatalogueFilter, CategoryId, PageRoute, Product } from '../types/store';
import { ProductCard } from './ProductCard';
import { ProductVisual } from './ProductVisual';

interface HomeViewProps {
  onSelectProduct: (product: Product) => void;
  onNavigate: (route: PageRoute, filter?: CatalogueFilter) => void;
}

const FILTER_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Drops' },
  { id: 'compression', label: 'Compression & Sets' },
  { id: 'tops', label: 'Sleeveless' },
  { id: 'shorts', label: 'Shorts' },
  { id: 'socks', label: 'Socks & Footwear' },
];

const DROP_BADGE_CLASSES = {
  amber: 'bg-amber-drop text-light-on-surface',
  forest: 'bg-forest-track text-light-on-tertiary',
  blush: 'bg-blush-movement text-light-on-surface',
};

export function HomeView({ onSelectProduct, onNavigate }: HomeViewProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryId>('all');

  const filteredProducts =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  const handleDropClick = (filter: CategoryId) => {
    setActiveFilter(filter);
    const el = document.getElementById('catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Editorial Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-amber-drop text-light-on-surface rounded-2xl p-8 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2.5 w-fit">
                <span className="px-2.5 py-1 rounded-sm bg-light-surface-container-lowest text-light-on-surface border border-light-primary font-label text-[11px] font-semibold uppercase tracking-widest">
                  ESTD 2026
                </span>
                <span className="font-label text-xs font-semibold uppercase tracking-widest text-light-on-surface">
                  Drop 01
                </span>
              </div>

              <h1 className="font-display font-extrabold text-[42px] sm:text-[54px] lg:text-[62px] leading-[1.06] tracking-[-1.5px] text-light-on-surface text-balance">
                Feeling Strong.
              </h1>

              <p className="font-body text-lg text-light-on-surface leading-relaxed max-w-prose">
                Sculpting compression tops, heavyweight sleeveless pump tees,
                and track-ready essentials built for what your movement needs.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
              >
                <span>Shop Drop 01</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('lookbook')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-light-primary bg-light-surface-container-lowest text-light-on-surface font-label text-sm font-semibold uppercase tracking-wider hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap"
              >
                <span>View Lookbook</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-light-primary-container min-h-[360px] lg:min-h-[480px]">
            <ProductVisual
              src={HERO_IMAGE}
              alt="Prioritize athletes wearing deep plum compression wear and charcoal sleeveless pump tee under warm amber studio lighting"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 bg-gradient-to-t from-light-primary/85 via-light-primary/35 to-transparent flex items-end justify-between gap-4">
              <div>
                <p className="font-label text-xs font-semibold uppercase tracking-widest text-light-on-primary/90">
                  Campaign 01 / Studio &amp; Track
                </p>
                <p className="font-title font-semibold text-xl sm:text-2xl text-light-on-primary leading-tight mt-0.5">
                  Plum Compression &amp; Heavyweight Sleeveless
                </p>
              </div>
              <span className="px-4 py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface font-label text-xs font-semibold tabular-nums whitespace-nowrap shrink-0">
                6 Pieces
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Drops Strip */}
      <section
        id="drops"
        className="border-y border-light-outline-variant bg-light-surface-container-low py-8 sm:py-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {FEATURED_DROPS.map((drop) => (
              <button
                key={drop.id}
                type="button"
                onClick={() => handleDropClick(drop.filter)}
                className="group text-left flex flex-col justify-between gap-5 p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors duration-150"
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className={`px-2.5 py-1 rounded-sm font-label text-[11px] font-semibold uppercase tracking-wider ${
                      DROP_BADGE_CLASSES[drop.labelStyle]
                    }`}
                  >
                    {drop.label}
                  </span>
                  <ArrowRight
                    className="w-5 h-5 text-light-on-surface transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h2 className="font-title font-semibold text-xl text-light-on-surface">
                    {drop.title}
                  </h2>
                  <p className="font-body text-sm text-light-on-surface-variant mt-0.5">
                    {drop.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Filterable Catalogue Grid */}
      <section
        id="catalogue"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="flex flex-col gap-1">
            <span className="font-label text-xs font-semibold uppercase tracking-widest text-light-secondary">
              01. Featured Catalogue
            </span>
            <h2 className="font-headline font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-tight text-light-on-surface text-balance">
              All Essentials
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter catalogue by category"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`inline-flex items-center px-4 py-2 rounded-full font-label text-xs font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary border border-light-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      </section>

      {/* Editorial Lookbook Band */}
      <section
        id="lookbook"
        className="bg-blush-movement text-light-on-surface py-16 border-y border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-light-primary bg-light-surface-container-lowest">
              <ProductVisual
                src={LOOKBOOK_IMAGE}
                alt="Prioritize What Your Movement Needs campaign lookbook"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="font-label text-xs font-semibold uppercase tracking-widest text-light-on-surface">
                @prioritize_fitness
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] tracking-tight text-light-on-surface text-balance">
                What Your Movement Needs.
              </h2>
              <p className="font-body text-lg text-light-on-surface leading-relaxed max-w-prose">
                Born on Instagram and tested under heavy barbells and
                early-morning track intervals. Every piece in Drop 01 pairs
                locked-in support with bold editorial silhouettes.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('story')}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
                >
                  Read Our Story
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('size-guide')}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-light-primary bg-light-surface-container-lowest text-light-on-surface font-label text-sm font-semibold uppercase tracking-wider hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap"
                >
                  Size &amp; Fit Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
