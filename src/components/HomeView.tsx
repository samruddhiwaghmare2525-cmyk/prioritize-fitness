import { useState } from 'react';
import { ArrowRight, MousePointerClick, Plus } from 'lucide-react';
import { LOOK_IMAGES, OUTFIT_LOOKS } from '../data/catalog';
import type { CatalogueFilter, OutfitLook, PageRoute } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface HomeViewProps {
  onSelectOutfit: (outfit: OutfitLook) => void;
  onNavigate: (route: PageRoute, filter?: CatalogueFilter) => void;
}

const FILTER_TABS: { id: CatalogueFilter; label: string }[] = [
  { id: 'all', label: 'All Looks (12)' },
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

export function HomeView({ onSelectOutfit, onNavigate }: HomeViewProps) {
  const [activeFilter, setActiveFilter] = useState<CatalogueFilter>('all');
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null);

  const heroSun = OUTFIT_LOOKS.find((o) => o.id === 'trackside-glow-set')!;
  const heroNavy = OUTFIT_LOOKS.find((o) => o.id === 'studio-soundcheck-set')!;
  const heroNight = OUTFIT_LOOKS.find((o) => o.id === 'midnight-tempo-kit')!;
  const collageLooks = OUTFIT_LOOKS.filter((o) => o.sourceGroup === 'collage');

  const filteredLooks =
    activeFilter === 'all'
      ? OUTFIT_LOOKS
      : OUTFIT_LOOKS.filter((look) => look.collections.includes(activeFilter));

  return (
    <div className="overflow-x-clip">
      {/* 1. Bold Hazy Glowing Hero */}
      <section className="hazy-hero-bg relative text-white overflow-hidden">
        {/* Ambient drifting hazy glow orbs */}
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

            <h1 className="font-funky font-extrabold text-[clamp(3rem,6.4vw,5.4rem)] leading-[0.98] tracking-[-0.03em] text-white text-balance">
              Movement that <em className="italic text-sun-pop">moves</em> you.
            </h1>

            <p className="font-body text-lg sm:text-xl leading-relaxed text-[#FFF1E6]/92 max-w-xl">
              Vibrant gym fits built to feel loud, soft, and unstoppable. Click
              any person on the page to pop open their exact color, size, type
              of fabric, and standout features — then send us an inquiry.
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
              <span>12 clickable outfits</span>
              <span aria-hidden="true">·</span>
              <span>Interactive collage tags</span>
              <span aria-hidden="true">·</span>
              <span>Direct inquiry — no payment page</span>
            </div>
          </div>

          {/* Interactive Floating 3-Photo Stack */}
          <div className="lg:col-span-6 relative h-[430px] sm:h-[510px] flex items-center justify-center">
            {/* Back Left: Navy Ball */}
            <button
              type="button"
              onClick={() => onSelectOutfit(heroNavy)}
              aria-label={`Inspect ${heroNavy.name}`}
              className="float-delayed group absolute left-0 sm:left-2 bottom-6 sm:bottom-8 w-[48%] sm:w-[46%] aspect-[3/4] rounded-[24px] overflow-hidden border-2 border-white/40 shadow-2xl -rotate-6 hover:rotate-0 hover:scale-[1.04] hover:z-30 transition-all duration-300 bg-wine-core text-left"
            >
              <ProductVisual
                src={heroNavy.image}
                alt={heroNavy.imageAlt}
                loading="eager"
                className="w-full h-full object-cover"
                style={{ objectPosition: heroNavy.objectPosition }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-core/80 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                <p className="font-label text-[11px] font-bold text-sun-pop">
                  Tap to inspect
                </p>
                <p className="font-funky font-bold text-base leading-tight">
                  {heroNavy.name}
                </p>
              </div>
            </button>

            {/* Back Right: Night Sprint */}
            <button
              type="button"
              onClick={() => onSelectOutfit(heroNight)}
              aria-label={`Inspect ${heroNight.name}`}
              className="float-slow group absolute right-0 sm:right-2 top-3 sm:top-4 w-[46%] sm:w-[44%] aspect-[3/4] rounded-[24px] overflow-hidden border-2 border-white/40 shadow-2xl rotate-6 hover:rotate-0 hover:scale-[1.04] hover:z-30 transition-all duration-300 bg-wine-core text-left"
            >
              <ProductVisual
                src={heroNight.image}
                alt={heroNight.imageAlt}
                loading="eager"
                className="w-full h-full object-cover"
                style={{ objectPosition: heroNight.objectPosition }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-track-cobalt/80 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                <p className="font-label text-[11px] font-bold text-sun-pop">
                  Tap to inspect
                </p>
                <p className="font-funky font-bold text-base leading-tight">
                  {heroNight.name}
                </p>
              </div>
            </button>

            {/* Center Front Hero Card: Sun Track */}
            <button
              type="button"
              onClick={() => onSelectOutfit(heroSun)}
              aria-label={`Inspect ${heroSun.name}`}
              className="group relative z-20 w-[56%] sm:w-[54%] aspect-[3/4] rounded-[28px] overflow-hidden border-2 border-sun-pop shadow-[0_24px_60px_rgba(38,7,13,0.55)] hover:scale-[1.03] hover:-translate-y-1 transition-all duration-300 bg-wine-core text-left"
            >
              <ProductVisual
                src={heroSun.image}
                alt={heroSun.imageAlt}
                loading="eager"
                className="w-full h-full object-cover"
                style={{ objectPosition: heroSun.objectPosition }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-core/85 via-wine-core/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <p className="font-label text-[11px] font-bold tracking-wide text-sun-pop inline-flex items-center gap-1.5">
                  <MousePointerClick className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Butter Yellow · Click for details</span>
                </p>
                <p className="font-funky font-extrabold text-xl sm:text-2xl leading-[1.08]">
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
              <h2 className="font-funky font-extrabold text-4xl sm:text-5xl text-wine-core leading-[1.02] text-balance">
                Click any person to see their exact fit.
              </h2>
            </div>
            <p className="font-body text-[15px] text-[#5B342D] max-w-sm">
              Every numbered dot pops up the outfit&apos;s color swatches, sizes,
              fabric breakdown, and key performance features.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Collage Canvas with 6 Pulsing Hotspots */}
            <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(38,7,13,0.16)] border border-light-outline-variant bg-[#ECE3D5]">
              <div className="relative w-full aspect-[9/16] max-h-[820px] mx-auto overflow-hidden">
                <ProductVisual
                  src={LOOK_IMAGES.studioCollage}
                  alt="Multi-athlete studio outfit collage — click any numbered marker to inspect each outfit"
                  className="w-full h-full object-cover object-center"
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

      {/* 3. Bold Outfit Rotation Grid (All 12 Clickable Outfits) */}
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
                The Full Rotation · Click Any Look
              </p>
              <h2 className="font-funky font-extrabold text-4xl sm:text-5xl leading-[1.02] text-balance">
                Bright cuts, bold textures, real details.
              </h2>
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
                className="group text-left rounded-[24px] overflow-hidden bg-white/6 border border-white/14 hover:border-sun-pop/80 transition-all duration-200 hover:-translate-y-1.5 flex flex-col focus-visible:outline-sun-pop"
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
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-core/80 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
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
        </div>
      </section>

      {/* 4. Bold Hazy Sunset Inquiry CTA Band */}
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
