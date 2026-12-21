import { ArrowRight, Plus } from 'lucide-react';
import { OUTFIT_LOOKS } from '../data/catalog';
import type { OutfitLook, PageRoute } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface LookbookViewProps {
  onSelectOutfit: (outfit: OutfitLook) => void;
  onNavigate: (route: PageRoute) => void;
}

export function LookbookView({ onSelectOutfit, onNavigate }: LookbookViewProps) {
  const featured = OUTFIT_LOOKS.filter((o) => o.sourceGroup === 'featured');

  return (
    <div className="hazy-dark-band text-white pb-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 space-y-4">
        <p className="font-label text-xs sm:text-sm font-bold tracking-wider text-sun-pop">
          Campaign 01 · Bright &amp; Hazy Editorial
        </p>
        <h1 className="font-funky font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-[0.98] text-balance max-w-4xl">
          Color, motion, and sweat — shot loud.
        </h1>
        <p className="font-body text-lg text-white/85 max-w-2xl">
          Click any portrait in the series to inspect the outfit&apos;s exact
          colorway, sizing, fabric blend, and performance features.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {featured.map((look, idx) => (
          <button
            key={look.id}
            type="button"
            onClick={() => onSelectOutfit(look)}
            className={`group text-left rounded-[28px] overflow-hidden border border-white/15 hover:border-sun-pop transition-all duration-300 bg-white/5 flex flex-col ${
              idx % 2 === 1 ? 'md:mt-10' : ''
            }`}
          >
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-wine-core">
              <ProductVisual
                src={look.image}
                alt={look.imageAlt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: look.objectPosition || 'center 20%' }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-core/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-label text-xs font-bold text-sun-pop">
                    {look.code} · {look.colorLabel}
                  </p>
                  <h2 className="font-funky font-extrabold text-2xl sm:text-3xl leading-tight">
                    {look.name}
                  </h2>
                  <p className="font-body text-sm text-white/80 max-w-md">
                    {look.fabricType}
                  </p>
                </div>
                <span className="shrink-0 w-11 h-11 rounded-full bg-sun-pop text-wine-core flex items-center justify-center group-hover:bg-blaze-orange group-hover:text-white transition-colors">
                  <Plus className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 text-center space-y-5">
        <h2 className="font-funky font-extrabold text-3xl sm:text-5xl text-sun-pop">
          Ready to ask about a fit?
        </h2>
        <button
          type="button"
          onClick={() => onNavigate('inquiry')}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-blaze-orange text-white font-label text-sm sm:text-base font-extrabold hover:bg-white hover:text-wine-core transition-colors shadow-lg"
        >
          <span>Go to Inquiry Page</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
