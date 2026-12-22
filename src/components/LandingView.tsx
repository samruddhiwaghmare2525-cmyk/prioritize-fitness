import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, PRODUCTS } from '../data/catalog';
import type { CatalogueFilter, PageRoute } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface LandingViewProps {
  onNavigate: (route: PageRoute, filter?: CatalogueFilter) => void;
}

const CATEGORY_CARDS: {
  id: string;
  title: string;
  image: string;
  alt: string;
  filter: CatalogueFilter;
  route: PageRoute;
}[] = [
  {
    id: 'cat-compression',
    title: 'Compression',
    image: PRODUCTS[1].image,
    alt: 'Compression Fit — Violet Raglan Compression Tee',
    filter: 'compression',
    route: 'compression',
  },
  {
    id: 'cat-womens-sets',
    title: "Women's Sets",
    image: PRODUCTS[0].image,
    alt: "Women's Sculpt Sets — Plum Sculpt Racerback Set",
    filter: 'women',
    route: 'shop',
  },
  {
    id: 'cat-sleeveless',
    title: 'Sleeveless & Tees',
    image: PRODUCTS[2].image,
    alt: 'Oversized & Sleeveless — Heavyweight Sleeveless Pump Tee',
    filter: 'men',
    route: 'shop',
  },
  {
    id: 'cat-shorts',
    title: 'Shorts & Gear',
    image: PRODUCTS[3].image,
    alt: 'Shorts & Gear — Split-Hem Track Shorts',
    filter: 'all',
    route: 'shop',
  },
];

const CAMPAIGN_PILLARS = [
  {
    number: '01. Mindset',
    title: 'Feeling Strong.',
    description:
      'Four-way stretch fabrics that move with every rep without losing shape.',
  },
  {
    number: '02. Function',
    title: 'What Your Movement Needs.',
    description:
      'Breathable, sweat-wicking knits tested across strength and track sessions.',
  },
  {
    number: '03. Grit',
    title: "Don't Give Up.",
    description:
      'Direct WhatsApp sizing support and 14-day hassle-free exchanges.',
  },
];

export function LandingView({ onNavigate }: LandingViewProps) {
  return (
    <div>
      {/* Full-Bleed Campaign Gateway */}
      <section className="bg-light-primary-container text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-3 w-fit">
              <span className="px-2.5 py-1 rounded-sm bg-amber-drop text-light-on-surface font-label text-xs font-semibold uppercase tracking-widest">
                ESTD 2026
              </span>
              <span className="font-label text-xs font-semibold uppercase tracking-widest text-amber-drop">
                @prioritize_fitness
              </span>
            </div>

            <h1 className="font-display font-extrabold text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.06] tracking-[-1.5px] text-light-on-primary text-balance">
              Prioritize Your Movement.
            </h1>

            <p className="font-body text-lg text-light-on-primary-container leading-relaxed max-w-prose">
              Performance gym apparel engineered for heavy compound lifts, track
              intervals, and everyday discipline. Enter the storefront or jump
              straight to your fit.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-amber-drop text-light-on-surface font-label text-sm font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
              >
                <span>Enter Homepage</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('shop', 'all')}
                className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-light-on-primary text-light-on-primary font-label text-sm font-semibold uppercase tracking-wider hover:bg-light-on-primary hover:text-light-primary transition-colors duration-150 whitespace-nowrap"
              >
                <span>Browse Catalogue</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-lg overflow-hidden border border-light-outline">
            <ProductVisual
              src={HERO_IMAGE}
              alt="Athlete wearing the Trackside Glow bright butter-yellow halter athletic set on a vivid cobalt-blue outdoor running track in sunlight"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Shop By Category Gateway */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-label text-xs font-semibold uppercase tracking-widest text-light-secondary">
              Shop By Category
            </span>
            <h2 className="font-headline font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-tight text-light-on-surface mt-1">
              Choose Your Fit
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('shop', 'all')}
            className="font-label text-sm font-semibold uppercase tracking-wider text-light-on-surface underline underline-offset-4 hover:text-light-secondary transition-colors whitespace-nowrap shrink-0"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {CATEGORY_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.route, card.filter)}
              className="group text-left flex flex-col gap-4 p-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[3/4] w-full rounded-sm overflow-hidden bg-light-surface-container-low">
                <ProductVisual
                  src={card.image}
                  alt={card.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 w-full">
                <h3 className="font-title font-semibold text-xl text-light-on-surface">
                  {card.title}
                </h3>
                <ArrowRight
                  className="w-5 h-5 text-light-on-surface transition-transform duration-150 group-hover:translate-x-0.5 shrink-0"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Three Campaign Pillars */}
      <section className="bg-forest-track text-light-on-tertiary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {CAMPAIGN_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="p-6 rounded-lg border border-lime-track/40 flex flex-col gap-2"
            >
              <span className="font-label text-xs font-medium uppercase tracking-widest text-lime-track">
                {pillar.number}
              </span>
              <h3 className="font-headline font-bold text-2xl text-light-on-tertiary leading-snug">
                {pillar.title}
              </h3>
              <p className="font-body text-[15px] text-light-on-tertiary/85 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
