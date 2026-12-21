import { useState } from 'react';
import { Plus } from 'lucide-react';
import { OUTFIT_LOOKS } from '../data/catalog';
import type { CatalogueFilter, OutfitLook } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface CatalogueViewProps {
  initialFilter?: CatalogueFilter;
  onSelectOutfit: (outfit: OutfitLook) => void;
}

const FILTERS: { id: CatalogueFilter; label: string }[] = [
  { id: 'all', label: 'All Looks' },
  { id: 'women', label: 'Women' },
  { id: 'men', label: 'Men' },
  { id: 'compression', label: 'Compression' },
  { id: 'track', label: 'Track' },
  { id: 'studio', label: 'Studio' },
];

export function CatalogueView({
  initialFilter = 'all',
  onSelectOutfit,
}: CatalogueViewProps) {
  const [filter, setFilter] = useState<CatalogueFilter>(initialFilter);

  const visibleLooks =
    filter === 'all'
      ? OUTFIT_LOOKS
      : OUTFIT_LOOKS.filter((look) => look.collections.includes(filter));

  return (
    <div className="hazy-soft-wash pb-20">
      <section className="hazy-hero-bg text-white py-14 sm:py-16 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="hazy-grain pointer-events-none absolute inset-0 opacity-35"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-label text-xs sm:text-sm font-bold tracking-wider text-sun-pop">
              Outfit Archive · {visibleLooks.length} Looks
            </p>
            <h1 className="font-funky font-extrabold text-4xl sm:text-6xl leading-[1.02] text-balance">
              All Outfits &amp; Sets.
            </h1>
            <p className="font-body text-base sm:text-lg text-white/90">
              Tap any outfit to pop open its color options, sizes, fabric
              composition, and standout features.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2 rounded-full font-label text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-sun-pop text-wine-core shadow-md'
                      : 'bg-white/15 text-white hover:bg-white/25 border border-white/25'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleLooks.map((look) => (
            <button
              key={look.id}
              type="button"
              onClick={() => onSelectOutfit(look)}
              className="group text-left rounded-[24px] overflow-hidden bg-white border border-light-outline-variant hover:border-blaze-orange shadow-sm hover:shadow-xl transition-all duration-200 hover:-translate-y-1.5 flex flex-col"
            >
              <div className="relative w-full aspect-[3/4] overflow-hidden bg-wine-core">
                <ProductVisual
                  src={look.image}
                  alt={look.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{
                    objectPosition:
                      look.hotspot?.objectPosition ||
                      look.objectPosition ||
                      'center 20%',
                  }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-core/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <p className="font-label text-[11px] font-bold text-sun-pop">
                      {look.code} · {look.category}
                    </p>
                    <h2 className="font-funky font-bold text-xl leading-tight">
                      {look.name}
                    </h2>
                  </div>
                  <span className="shrink-0 w-9 h-9 rounded-full bg-sun-pop text-wine-core flex items-center justify-center group-hover:bg-blaze-orange group-hover:text-white transition-colors">
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className="p-5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-body text-sm font-semibold text-wine-core truncate">
                    {look.colorLabel} · {look.sizes.join(', ')}
                  </p>
                  <p className="font-body text-xs text-[#6B4138] truncate mt-0.5">
                    {look.fabricType}
                  </p>
                </div>
                <div className="flex -space-x-1.5 shrink-0">
                  {look.colorways.slice(0, 3).map((cw) => (
                    <span
                      key={cw.id}
                      className="w-4 h-4 rounded-full border border-white shadow-sm"
                      style={{ backgroundColor: cw.hex }}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
