import { useState } from 'react';
import { ArrowRight, BookOpen, MousePointerClick, Plus } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blog';
import { LOOK_IMAGES, OUTFIT_LOOKS } from '../data/catalog';
import type { CatalogueFilter, OutfitLook, PageRoute } from '../types/store';
import { getPathForRoute } from '../utils/seo';
import { ProductVisual } from './ProductVisual';

interface HomeViewProps {
  onSelectOutfit: (outfit: OutfitLook) => void;
  onNavigate: (route: PageRoute, filter?: CatalogueFilter) => void;
  onOpenArticle: (articleId: string) => void;
}

const FILTER_TABS: { id: CatalogueFilter; label: string }[] = [
  { id: 'all', label: 'More Looks (9)' },
  { id: 'women', label: 'Women' },
  { id: 'men', label: 'Men' },
  { id: 'compression', label: 'Compression' },
  { id: 'track', label: 'Track' },
  { id: 'studio', label: 'Studio' },
];

const MARQUEE_ITEMS = [
  'Movement that moves you',
  'Feeling strong',
  'Tap any person to inspect color, size & fabric',
  'Bright cuts · Hazy glow · Drop 01',
  'Inquiry only — zero payment gateway',
];

export function HomeView({
  onSelectOutfit,
  onNavigate,
  onOpenArticle,
}: HomeViewProps) {
  const [activeFilter, setActiveFilter] = useState<CatalogueFilter>('all');
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null);

  const heroSun = OUTFIT_LOOKS.find((o) => o.id === 'trackside-glow-set')!;
  const heroNavy = OUTFIT_LOOKS.find((o) => o.id === 'studio-soundcheck-set')!;
  const heroNight = OUTFIT_LOOKS.find((o) => o.id === 'midnight-tempo-kit')!;
  const collageLooks = OUTFIT_LOOKS.filter((o) => o.sourceGroup === 'collage');

  // Show the 9 outfits NOT already featured in the hero when 'all' is selected (zero repeated photos on homepage)
  const filteredLooks =
    activeFilter === 'all'
      ? OUTFIT_LOOKS.filter((look) => !look.heroSlot)
      : OUTFIT_LOOKS.filter((look) => look.collections.includes(activeFilter));

  return (
    <div className="overflow-x-clip">
      {/* 1. Bold Hazy Glowing Hero */}
      <section className="hazy-hero-bg relative text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="orb-drift-a pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-sun-pop/30 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="orb-drift-b pointer-events-none absolute -bottom-28 right-[8%] w-[460px] h-[460px] rounded-full bg-sunset-coral/35 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="hazy-grain pointer-events-none absolute inset-0 opacity-45"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="font-label text-xs sm:text-sm font-semibold tracking-wider text-sun-pop">
              Drop 01 · Interactive Lookbook · @prioritize_fitness
            </p>

            <h1 className="font-funky font-extrabold text-[clamp(2.8rem,6.2vw,5.1rem)] leading-[0.98] tracking-[-0.03em] text-white text-balance">
              Prioritize fitness <em className="italic text-sun-pop">without</em> compromising on aesthetics.
            </h1>

            <p className="font-body text-lg sm:text-xl leading-relaxed text-[#FFF1E6]/92 max-w-xl">
              Vibrant Drop 01 gym fits built to feel bold, soft, and unstoppable.
              Click any person to inspect color swatches, XS–XXL sizing, exact
              fabric GSM, and features — then send a direct studio inquiry ($28–$78 USD range).
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#all-outfits"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-sun-pop text-wine-core font-label text-sm font-extrabold hover:bg-white transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shadow-lg"
              >
                <span>Explore Outfits</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('inquiry')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/45 bg-wine-core/35 backdrop-blur-sm text-white font-label text-sm font-bold hover:bg-white hover:text-wine-core transition-all duration-150 whitespace-nowrap"
              >
                <span>Send an Inquiry</span>
              </button>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-white/85 font-body">
              <span>12 unique outfits</span>
              <span aria-hidden="true">·</span>
              <span>Interactive collage tags</span>
              <span aria-hidden="true">·</span>
              <span>Direct inquiry — no payment page</span>
            </div>
          </div>

          {/* Interactive Floating 3-Photo Stack with Orbiting Stamp, Dashed Ring & Breathing Halos */}
          <div className="lg:col-span-6 relative h-[390px] sm:h-[520px] w-full flex items-center justify-center">
            {/* Breathing hazy aura halo behind photo stack */}
            <div
              aria-hidden="true"
              className="halo-breathe pointer-events-none absolute inset-6 sm:inset-10 rounded-full bg-gradient-to-tr from-sun-pop/35 via-blaze-orange/30 to-track-cobalt/30 blur-3xl"
            />

            {/* Counter-rotating dashed orbit hairline ring */}
            <div
              aria-hidden="true"
              className="spin-reverse-slower pointer-events-none absolute w-[320px] h-[320px] sm:w-[445px] sm:h-[445px] rounded-full border border-dashed border-sun-pop/40"
            />

            {/* Rotating SVG editorial stamp orbiting top-right of hero photo */}
            <div
              aria-hidden="true"
              className="spin-slow pointer-events-none absolute -top-3 right-1 sm:top-0 sm:right-2 z-30 w-24 h-24 sm:w-28 sm:h-28 text-sun-pop"
            >
              <svg viewBox="0 0 120 120" className="w-full h-full">
                <defs>
                  <path
                    id="heroStampCircle"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text className="fill-current font-label text-[10.5px] font-bold tracking-[0.18em] uppercase">
                  <textPath href="#heroStampCircle">
                    • DROP 01 • PRIORITIZE • ESTD 2026 •
                  </textPath>
                </text>
              </svg>
            </div>

            {/* Subtle floating geometric accent chips around photo frame */}
            <div
              aria-hidden="true"
              className="float-chip pointer-events-none hidden sm:flex absolute left-4 top-8 z-30 w-10 h-10 rounded-2xl bg-sun-pop/95 text-wine-core items-center justify-center shadow-lg font-funky font-black text-lg"
            >
              ✦
            </div>
            <div
              aria-hidden="true"
              className="float-chip-alt pointer-events-none hidden sm:flex absolute right-6 bottom-8 z-30 w-9 h-9 rounded-full border-2 border-sun-pop bg-blaze-orange/90 shadow-lg"
            />

            {/* Back Left: Navy Ball */}
            <button
              type="button"
              onClick={() => onSelectOutfit(heroNavy)}
              aria-label={`Inspect ${heroNavy.name}`}
              className="float-delayed card-sheen group absolute left-0 sm:left-2 bottom-4 sm:bottom-8 w-[46%] sm:w-[45%] aspect-[3/4] rounded-[22px] sm:rounded-[24px] overflow-hidden border-2 border-white/40 shadow-2xl -rotate-6 hover:rotate-0 hover:scale-[1.04] hover:z-30 transition-all duration-300 bg-wine-core text-left"
            >
              <ProductVisual
                src={heroNavy.image}
                alt={heroNavy.imageAlt}
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: heroNavy.objectPosition }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-core/85 via-transparent to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-3 sm:p-4 text-white">
                <p className="font-label text-[10px] sm:text-[11px] font-bold text-sun-pop">
                  Tap to inspect
                </p>
                <p className="font-funky font-bold text-sm sm:text-base leading-tight">
                  {heroNavy.name}
                </p>
              </div>
            </button>

            {/* Back Right: Night Sprint */}
            <button
              type="button"
              onClick={() => onSelectOutfit(heroNight)}
              aria-label={`Inspect ${heroNight.name}`}
              className="float-slow card-sheen group absolute right-0 sm:right-2 top-2 sm:top-4 w-[44%] sm:w-[43%] aspect-[3/4] rounded-[22px] sm:rounded-[24px] overflow-hidden border-2 border-white/40 shadow-2xl rotate-6 hover:rotate-0 hover:scale-[1.04] hover:z-30 transition-all duration-300 bg-wine-core text-left"
            >
              <ProductVisual
                src={heroNight.image}
                alt={heroNight.imageAlt}
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: heroNight.objectPosition }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-track-cobalt/85 via-transparent to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-3 sm:p-4 text-white">
                <p className="font-label text-[10px] sm:text-[11px] font-bold text-sun-pop">
                  Tap to inspect
                </p>
                <p className="font-funky font-bold text-sm sm:text-base leading-tight">
                  {heroNight.name}
                </p>
              </div>
            </button>

            {/* Center Front Hero Card: Sun Track */}
            <button
              type="button"
              onClick={() => onSelectOutfit(heroSun)}
              aria-label={`Inspect ${heroSun.name}`}
              className="card-sheen group relative z-20 w-[56%] sm:w-[53%] aspect-[3/4] rounded-[26px] sm:rounded-[28px] overflow-hidden border-2 border-sun-pop shadow-[0_24px_60px_rgba(38,7,13,0.55)] hover:scale-[1.03] hover:-translate-y-1.5 transition-all duration-300 bg-wine-core text-left"
            >
              <ProductVisual
                src={heroSun.image}
                alt={heroSun.imageAlt}
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: heroSun.objectPosition }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-core/85 via-wine-core/10 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-3.5 sm:p-5 text-white space-y-1">
                <p className="font-label text-[10px] sm:text-[11px] font-bold tracking-wide text-sun-pop inline-flex items-center gap-1.5">
                  <MousePointerClick className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Click for details</span>
                </p>
                <p className="font-funky font-extrabold text-lg sm:text-2xl leading-[1.08]">
                  {heroSun.name}
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Bold Marquee Strip */}
      <div className="bg-wine-core text-sun-pop py-3.5 overflow-hidden border-y border-white/10">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (text, idx) => (
              <span
                key={`${text}-${idx}`}
                className="font-funky font-bold text-lg sm:text-xl tracking-tight whitespace-nowrap px-7 inline-flex items-center gap-7"
              >
                <span>{text}</span>
                <span aria-hidden="true" className="text-blaze-orange">
                  ✦
                </span>
              </span>
            )
          )}
        </div>
      </div>

      {/* 2. Interactive Multi-Person Collage Spotlight */}
      <section className="hazy-soft-wash py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="font-label text-xs font-bold tracking-wider text-blaze-orange">
                Interactive Studio Collage · 6 People Tagged
              </p>
              <h2 className="font-funky font-extrabold text-3xl sm:text-5xl text-wine-core leading-[1.04] text-balance">
                How do you inspect every person&apos;s outfit?
              </h2>
            </div>
            <p className="font-body text-[15px] text-[#5B342D] max-w-sm leading-relaxed">
              Click any numbered dot to open its color swatches, sizes, GSM
              fabric weight, and standout features. Drop 01 sets range $54–$78
              USD via direct inquiry — no rushed checkout.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Collage Canvas with 6 Pulsing Hotspots + Breathing Aura Halo */}
            <div className="lg:col-span-7 relative">
              <div
                aria-hidden="true"
                className="halo-breathe-delayed pointer-events-none absolute -inset-3 rounded-[34px] bg-gradient-to-br from-molten-amber/30 via-sunset-coral/25 to-track-cobalt/20 blur-2xl"
              />
              <div className="relative rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(38,7,13,0.16)] border border-light-outline-variant bg-[#ECE3D5]">
                <div className="relative w-full aspect-[9/16] max-h-[820px] mx-auto overflow-hidden">
                <ProductVisual
                  src={LOOK_IMAGES.studioCollage}
                  alt="Multi-athlete studio outfit collage — click any numbered marker to inspect each outfit"
                  loading="eager"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />

                {collageLooks.map((look, idx) => {
                  if (!look.hotspot) return null;
                  const isHovered = hoveredHotspotId === look.id;
                  return (
                    <button
                      key={look.id}
                      type="button"
                      onClick={() => onSelectOutfit(look)}
                      onMouseEnter={() => setHoveredHotspotId(look.id)}
                      onMouseLeave={() => setHoveredHotspotId(null)}
                      onFocus={() => setHoveredHotspotId(look.id)}
                      onBlur={() => setHoveredHotspotId(null)}
                      aria-label={`Inspect ${look.name} (${look.colorLabel})`}
                      style={{
                        left: `${look.hotspot.x}%`,
                        top: `${look.hotspot.y}%`,
                      }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 z-20 focus-visible:outline-none"
                    >
                      <span
                        aria-hidden="true"
                        className="hotspot-ring absolute inset-0 rounded-full bg-blaze-orange"
                      />
                      <span
                        className={`relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full font-label text-xs font-extrabold shadow-lg border-2 border-white transition-transform duration-150 ${
                          isHovered
                            ? 'bg-sun-pop text-wine-core scale-115'
                            : 'bg-wine-core text-white group-hover:scale-110'
                        }`}
                      >
                        {idx + 1}
                      </span>

                      {/* Hover Tooltip */}
                      <span
                        className={`pointer-events-none hidden sm:flex absolute left-1/2 -translate-x-1/2 bottom-full mb-2.5 px-3 py-1.5 rounded-xl bg-wine-core text-white shadow-xl whitespace-nowrap items-center gap-2 transition-all duration-150 ${
                          isHovered
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-1'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-white/40 shrink-0"
                          style={{ backgroundColor: look.colorways[0].hex }}
                          aria-hidden="true"
                        />
                        <span className="font-body text-xs font-semibold">
                          {look.hotspot.label}
                        </span>
                        <Plus className="w-3 h-3 text-sun-pop" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
                </div>
              </div>
            </div>

            {/* Companion Interactive Directory of the 6 Collage Outfits */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {collageLooks.map((look, idx) => {
                const isActive = hoveredHotspotId === look.id;
                return (
                  <button
                    key={look.id}
                    type="button"
                    onClick={() => onSelectOutfit(look)}
                    onMouseEnter={() => setHoveredHotspotId(look.id)}
                    onMouseLeave={() => setHoveredHotspotId(null)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex items-center gap-4 ${
                      isActive
                        ? 'bg-wine-core text-white border-wine-core -translate-y-0.5 shadow-lg'
                        : 'bg-white text-wine-core border-light-outline-variant hover:border-blaze-orange hover:-translate-y-0.5'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-full font-label text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-sun-pop text-wine-core'
                          : 'bg-[#FFE6CE] text-wine-core'
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="font-funky font-bold text-lg leading-tight truncate">
                        {look.name}
                      </p>
                      <p
                        className={`font-body text-xs truncate ${
                          isActive ? 'text-white/80' : 'text-[#6B4138]'
                        }`}
                      >
                        {look.colorLabel}
                        <span aria-hidden="true"> · </span>
                        {look.fabricWeight}
                      </p>
                    </div>

                    <span
                      className="w-5 h-5 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: look.colorways[0].hex }}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}

              <div className="pt-3 flex items-center justify-between gap-4 px-1">
                <p className="font-body text-sm text-[#5B342D]">
                  Love a piece from the wall? Tap to inspect &amp; add to your
                  inquiry list.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('inquiry')}
                  className="shrink-0 font-label text-sm font-bold text-blaze-orange hover:text-wine-core underline underline-offset-4 whitespace-nowrap"
                >
                  Open Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bold Outfit Rotation Grid (Every single photo 100% unique — zero repeats!) */}
      <section
        id="all-outfits"
        className="hazy-dark-band relative py-16 sm:py-24 text-white overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="hazy-grain pointer-events-none absolute inset-0 opacity-30"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="font-label text-xs font-bold tracking-wider text-sun-pop">
                Fresh Outfit Rotation · Every Shot Unique
              </p>
              <h2 className="font-funky font-extrabold text-3xl sm:text-5xl leading-[1.04] text-balance">
                Which aesthetic workout sets match your training day?
              </h2>
              <p className="font-body text-sm sm:text-base text-white/82 max-w-xl pt-1">
                Filter across track, studio, compression, women, and men. Every
                card shows exact fabric blends from 125 GSM aero mesh for speed
                to 265 GSM matte interlock for squat-proof lifting.
              </p>
            </div>

            {/* Interactive Filter Buttons */}
            <div
              role="tablist"
              aria-label="Filter outfits by category"
              className="flex flex-wrap gap-2"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-4 py-2 rounded-full font-label text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                      active
                        ? 'bg-sun-pop text-wine-core shadow-md'
                        : 'bg-white/10 text-white hover:bg-white/20 border border-white/15'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredLooks.map((look) => (
              <button
                key={look.id}
                type="button"
                onClick={() => onSelectOutfit(look)}
                className="group tilt-pop text-left rounded-[24px] overflow-hidden bg-white/6 border border-white/14 hover:border-sun-pop/80 flex flex-col focus-visible:outline-sun-pop shadow-lg hover:shadow-[0_22px_50px_rgba(255,85,20,0.28)]"
              >
                <div className="card-sheen relative w-full aspect-[3/4] overflow-hidden bg-wine-core">
                  <ProductVisual
                    src={look.image}
                    alt={look.imageAlt}
                    loading="eager"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{
                      objectPosition: look.objectPosition || 'center 18%',
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-core/85 via-transparent to-transparent" />

                  <div className="relative z-10 h-full flex items-end justify-between gap-3 p-4 sm:p-5">
                    <div className="text-white space-y-0.5 min-w-0">
                      <p className="font-label text-[11px] font-semibold tracking-wide text-sun-pop">
                        {look.code} · {look.category}
                      </p>
                      <h3 className="font-funky font-bold text-xl leading-tight truncate">
                        {look.name}
                      </h3>
                    </div>
                    <span className="shrink-0 w-9 h-9 rounded-full bg-sun-pop text-wine-core flex items-center justify-center group-hover:bg-blaze-orange group-hover:text-white transition-colors">
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex items-center justify-between gap-3 text-white">
                  <div className="min-w-0">
                    <p className="font-body text-sm text-white/90 truncate">
                      {look.colorLabel}
                      <span aria-hidden="true" className="text-white/45">
                        {' '}
                        ·{' '}
                      </span>
                      <span className="text-white/70">{look.sizes.join('/')}</span>
                    </p>
                    <p className="font-body text-xs text-white/60 truncate mt-0.5">
                      {look.fabricType}
                    </p>
                  </div>
                  <div className="flex -space-x-1.5 shrink-0">
                    {look.colorways.slice(0, 3).map((cw) => (
                      <span
                        key={cw.id}
                        className="w-4 h-4 rounded-full border border-wine-core"
                        style={{ backgroundColor: cw.hex }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="pt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-sun-pop/60 bg-white/8 text-sun-pop font-label text-sm font-bold hover:bg-sun-pop hover:text-wine-core transition-colors"
            >
              <span>View Full Archive (12 Looks)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Journal / Long Reads Section (3 full-length articles) */}
      <section className="hazy-soft-wash relative py-16 sm:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="corner-pulse pointer-events-none absolute -top-20 -right-16 w-[300px] h-[300px] rounded-full bg-molten-amber/20 blur-[80px]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-2xl">
              <p className="font-label text-xs font-bold tracking-wider text-blaze-orange inline-flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>The Prioritize Journal · 3 Long Reads</span>
              </p>
              <h2 className="font-funky font-extrabold text-3xl sm:text-5xl text-wine-core leading-[1.04] text-balance">
                What should you know about color, fabric &amp; gym rotation?
              </h2>
              <p className="font-body text-sm sm:text-base text-[#5B342D] max-w-xl pt-1">
                Read our three research-backed guides covering color psychology,
                activewear GSM weight comparisons, and how six sets cover your
                entire week.
              </p>
            </div>
            <a
              href={getPathForRoute('blog')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog');
              }}
              className="inline-flex items-center gap-2 font-label text-sm font-bold text-wine-core hover:text-blaze-orange underline underline-offset-4 self-start md:self-auto whitespace-nowrap"
            >
              <span>Visit Full Journal</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {BLOG_ARTICLES.map((article, idx) => (
              <a
                key={article.id}
                href={getPathForRoute('blog', article.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArticle(article.id);
                }}
                className="group tilt-pop text-left flex flex-col gap-4 focus-visible:outline-blaze-orange"
              >
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-2 rounded-[26px] blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      idx === 0
                        ? 'bg-molten-amber/40'
                        : idx === 1
                          ? 'bg-sage-pop/55'
                          : 'bg-blaze-orange/35'
                    }`}
                  />
                  <div className="card-sheen relative w-full aspect-[4/5] rounded-[24px] overflow-hidden border border-light-outline-variant shadow-[0_14px_34px_rgba(38,7,13,0.12)] bg-wine-core">
                    <ProductVisual
                      src={article.coverImage}
                      alt={article.coverAlt}
                      loading="eager"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{
                        objectPosition: article.objectPosition || 'center 18%',
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-2 px-1">
                  <p className="font-label text-xs font-bold tracking-wider text-blaze-orange">
                    {article.issue} · {article.searchIntent} · {article.readTime}
                  </p>
                  <h3 className="font-funky font-bold text-2xl leading-[1.12] text-wine-core group-hover:text-blaze-orange transition-colors">
                    {article.title}
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-[#5B342D] line-clamp-3">
                    {article.subtitle}
                  </p>
                  <span className="pt-1 inline-flex items-center gap-1.5 font-label text-xs font-extrabold text-wine-core group-hover:text-blaze-orange transition-colors">
                    <span>Read {article.searchIntent.toLowerCase()} guide</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bold Hazy Sunset Inquiry CTA Band */}
      <section className="hazy-sunset-band relative py-16 sm:py-24 text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="hazy-grain pointer-events-none absolute inset-0 opacity-40"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="font-label text-xs sm:text-sm font-bold tracking-wider text-sun-pop">
            Personal Styling · Direct Orders · Custom Drops
          </p>
          <h2 className="font-funky font-extrabold text-4xl sm:text-6xl leading-[1.02] text-balance">
            Skip the payment gateway — just send an inquiry.
          </h2>
          <p className="font-body text-lg sm:text-xl text-white/92 max-w-2xl mx-auto">
            Pick your favorite fits, choose colors and sizes in the pop-up, and
            send us a quick note. We reply personally with sizing guidance,
            availability, and next steps.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('inquiry')}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-wine-core text-sun-pop font-label text-sm sm:text-base font-extrabold hover:bg-white hover:text-wine-core transition-all duration-150 shadow-xl"
            >
              <span>Open Inquiry Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('size-guide')}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-white/55 bg-white/10 backdrop-blur-sm text-white font-label text-sm sm:text-base font-bold hover:bg-white/25 transition-colors"
            >
              <span>Check Size Guide</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
