import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  ExternalLink,
  Plus,
} from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blog';
import { OUTFIT_LOOKS } from '../data/catalog';
import type { BlogArticle, OutfitLook, PageRoute } from '../types/store';
import { getPathForRoute } from '../utils/seo';
import { ProductVisual } from './ProductVisual';

interface BlogViewProps {
  initialArticleId?: string | null;
  onSelectOutfit: (outfit: OutfitLook) => void;
  onNavigate: (route: PageRoute) => void;
  onClearInitialArticle?: () => void;
}

export function BlogView({
  initialArticleId,
  onSelectOutfit,
  onNavigate,
  onClearInitialArticle,
}: BlogViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(
    initialArticleId ?? null
  );
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setSelectedId(initialArticleId ?? null);
  }, [initialArticleId]);

  useEffect(() => {
    const onScroll = () => {
      if (!selectedId) {
        setScrollProgress(0);
        return;
      }
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / total) * 100));
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [selectedId]);

  const activeArticle: BlogArticle | undefined = selectedId
    ? BLOG_ARTICLES.find((a) => a.id === selectedId)
    : undefined;

  const openArticle = (id: string) => {
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeArticle = () => {
    setSelectedId(null);
    onClearInitialArticle?.();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeArticle) {
    const currentIndex = BLOG_ARTICLES.findIndex(
      (a) => a.id === activeArticle.id
    );
    const otherArticles = BLOG_ARTICLES.filter((a) => a.id !== activeArticle.id);
    const nextArticle =
      BLOG_ARTICLES[(currentIndex + 1) % BLOG_ARTICLES.length];
    const relatedOutfits = activeArticle.relatedOutfitIds
      .map((id) => OUTFIT_LOOKS.find((o) => o.id === id))
      .filter((o): o is OutfitLook => Boolean(o));

    return (
      <article className="hazy-soft-wash min-h-screen relative overflow-x-clip">
        {/* Reading Progress Bar */}
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-1 z-50 bg-transparent pointer-events-none"
        >
          <div
            className="h-full bg-gradient-to-r from-blaze-orange via-sun-pop to-sunset-coral transition-[width] duration-75"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Hazy Article Hero */}
        <section className="hazy-hero-bg relative text-white pt-10 pb-16 sm:pt-14 sm:pb-24 overflow-hidden">
          <div
            aria-hidden="true"
            className="orb-drift-a pointer-events-none absolute -top-24 -right-16 w-[380px] h-[380px] rounded-full bg-sun-pop/25 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="hazy-grain pointer-events-none absolute inset-0 opacity-40"
          />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={closeArticle}
              className="inline-flex items-center gap-2 font-label text-xs sm:text-sm font-bold text-sun-pop hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Journal</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="font-label text-xs sm:text-sm font-bold tracking-wider text-sun-pop">
                  {activeArticle.issue} · {activeArticle.searchIntent} Guide ·{' '}
                  {activeArticle.category} · {activeArticle.readTime}
                </p>

                <h1 className="font-funky font-extrabold text-[clamp(2.3rem,5vw,4.1rem)] leading-[1.02] tracking-[-0.025em] text-balance">
                  {activeArticle.title}
                </h1>

                <p className="font-body text-lg sm:text-xl leading-relaxed text-[#FFF1E6]/92 max-w-2xl">
                  {activeArticle.subtitle}
                </p>

                <div className="pt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/85 border-t border-white/15">
                  <span className="font-semibold text-white">
                    {activeArticle.author}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.authorRole}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-sun-pop" aria-hidden="true" />
                    {activeArticle.date}
                  </span>
                </div>
              </div>

              {/* Animated Cover Frame with Orbit Stamp & Breathing Halo */}
              <div className="lg:col-span-5 relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="halo-breathe pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-sun-pop/45 via-blaze-orange/35 to-sunset-coral/45 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="spin-slow pointer-events-none absolute -top-8 -right-6 sm:-right-8 z-20 w-24 h-24 sm:w-28 sm:h-28 text-sun-pop"
                >
                  <svg viewBox="0 0 120 120" className="w-full h-full">
                    <defs>
                      <path
                        id="blogOrbitPath"
                        d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                      />
                    </defs>
                    <text className="fill-current font-label text-[10px] font-bold tracking-[0.2em] uppercase">
                      <textPath href="#blogOrbitPath">
                        • PRIORITIZE JOURNAL • LONG READ •
                      </textPath>
                    </text>
                  </svg>
                </div>

                <div className="card-sheen relative w-full max-w-[390px] aspect-[3/4] rounded-[28px] overflow-hidden border-2 border-sun-pop/80 shadow-[0_24px_60px_rgba(38,7,13,0.5)] bg-wine-core">
                  <ProductVisual
                    src={activeArticle.coverImage}
                    alt={activeArticle.coverAlt}
                    loading="eager"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{
                      objectPosition: activeArticle.objectPosition || 'center 18%',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Readable Editorial Body */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
          <p className="font-body text-xl sm:text-[22px] leading-[1.68] text-wine-core font-medium first-letter:font-funky first-letter:text-5xl first-letter:font-extrabold first-letter:text-blaze-orange first-letter:float-left first-letter:mr-3 first-letter:leading-[0.95]">
            {activeArticle.intro}
          </p>

          {/* Insider Pricing & Experience Note */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#FFE9D4] border border-blaze-orange/30 space-y-1.5">
            <p className="font-label text-xs font-extrabold uppercase tracking-wider text-blaze-orange">
              Direct Studio Note · Drop 01 Pricing &amp; Experience
            </p>
            <p className="font-body text-[15px] sm:text-base leading-relaxed text-wine-core">
              {activeArticle.priceNote}{' '}
              <a
                href={getPathForRoute('inquiry')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('inquiry');
                }}
                className="font-bold underline underline-offset-4 text-blaze-orange hover:text-wine-core"
              >
                Send a sizing inquiry
              </a>{' '}
              or check our{' '}
              <a
                href={getPathForRoute('size-guide')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('size-guide');
                }}
                className="font-bold underline underline-offset-4 text-blaze-orange hover:text-wine-core"
              >
                full size chart
              </a>
              .
            </p>
          </div>

          {activeArticle.sections.map((section, idx) => (
            <div key={section.heading} className="space-y-5">
              <h2 className="font-funky font-extrabold text-3xl sm:text-4xl text-wine-core leading-[1.08] pt-2">
                {section.heading}
              </h2>

              {section.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="font-body text-[17px] sm:text-lg leading-[1.78] text-[#3B1E1A]"
                >
                  {p}
                </p>
              ))}

              {section.bullets && (
                <ul className="space-y-3 pl-5 border-l-2 border-blaze-orange/60 my-4">
                  {section.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="font-body text-[16px] sm:text-[17px] leading-relaxed text-wine-core"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {section.subHeading && section.subParagraph && (
                <div className="pt-2 space-y-2">
                  <h3 className="font-title font-bold text-xl sm:text-2xl text-wine-core leading-snug">
                    {section.subHeading}
                  </h3>
                  <p className="font-body text-[16px] sm:text-[17px] leading-[1.75] text-[#4E2822]">
                    {section.subParagraph}
                  </p>
                </div>
              )}

              {section.pullQuote && (
                <blockquote className="my-8 pl-6 pr-4 py-5 border-l-4 border-blaze-orange bg-white/75 rounded-r-2xl shadow-sm">
                  <p className="font-funky italic font-bold text-2xl sm:text-[26px] leading-snug text-wine-core">
                    {section.pullQuote}
                  </p>
                </blockquote>
              )}

              {/* Mid-article animated secondary editorial photo */}
              {idx === 1 && (
                <figure className="my-10 relative">
                  <div
                    aria-hidden="true"
                    className="halo-breathe-delayed pointer-events-none absolute -inset-3 rounded-[30px] bg-gradient-to-r from-blaze-orange/25 via-sun-pop/30 to-sunset-coral/25 blur-xl"
                  />
                  <div className="group card-sheen relative w-full aspect-[4/5] sm:aspect-[5/4] rounded-[24px] overflow-hidden border border-light-outline-variant shadow-xl bg-wine-core">
                    <ProductVisual
                      src={activeArticle.secondaryImage}
                      alt={activeArticle.secondaryAlt}
                      loading="eager"
                      className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-3 font-body text-xs sm:text-sm text-[#6B4138]">
                    {activeArticle.secondaryAlt}
                  </figcaption>
                </figure>
              )}
            </div>
          ))}

          {/* Key Takeaways Summary Box */}
          <div className="p-6 sm:p-8 rounded-[26px] bg-wine-core text-white space-y-4 shadow-xl">
            <p className="font-label text-xs font-bold tracking-wider text-sun-pop">
              Key Takeaways · Save for Your Next Session
            </p>
            <ul className="space-y-3">
              {activeArticle.keyTakeaways.map((item, idx) => (
                <li
                  key={idx}
                  className="font-body text-[15px] sm:text-base leading-relaxed text-white/92 flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-sun-pop text-wine-core font-label text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Authoritative Outbound Sources & Internal Links */}
          <div className="p-6 rounded-2xl bg-white border border-light-outline-variant space-y-4">
            <h3 className="font-title font-bold text-lg text-wine-core">
              Sources, Further Reading &amp; Helpful Links
            </h3>
            <ul className="space-y-2.5">
              {activeArticle.externalLinks.map((ref) => (
                <li key={ref.url}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body text-sm sm:text-[15px] text-blaze-orange hover:text-wine-core underline underline-offset-4 transition-colors"
                  >
                    <span>
                      {ref.label}{' '}
                      <span className="text-[#6B4138] no-underline">
                        ({ref.source})
                      </span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-body text-xs sm:text-sm text-[#6B4138] pt-2 border-t border-light-outline-variant/70">
              Explore next:{' '}
              <a
                href={getPathForRoute('shop')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('shop');
                }}
                className="font-semibold text-wine-core underline underline-offset-2 hover:text-blaze-orange"
              >
                All 12 Outfits
              </a>{' '}
              ·{' '}
              <a
                href={getPathForRoute('lookbook')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('lookbook');
                }}
                className="font-semibold text-wine-core underline underline-offset-2 hover:text-blaze-orange"
              >
                Drop 01 Lookbook
              </a>{' '}
              ·{' '}
              <a
                href={getPathForRoute('inquiry')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('inquiry');
                }}
                className="font-semibold text-wine-core underline underline-offset-2 hover:text-blaze-orange"
              >
                Direct Inquiry Page
              </a>
            </p>
          </div>
        </section>

        {/* Shop / Inspect Related Outfits */}
        <section className="hazy-dark-band py-16 sm:py-20 text-white overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="font-label text-xs font-bold tracking-wider text-sun-pop">
                  Featured in This Article
                </p>
                <h2 className="font-funky font-extrabold text-3xl sm:text-4xl">
                  Inspect the looks mentioned above.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('inquiry')}
                className="font-label text-sm font-bold text-sun-pop hover:text-white underline underline-offset-4 self-start sm:self-auto"
              >
                Open Inquiry List
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedOutfits.map((look) => (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => onSelectOutfit(look)}
                  className="group tilt-pop text-left rounded-[22px] overflow-hidden bg-white/6 border border-white/14 hover:border-sun-pop/80 flex flex-col"
                >
                  <div className="card-sheen relative w-full aspect-[3/4] overflow-hidden bg-wine-core">
                    <ProductVisual
                      src={look.image}
                      alt={look.imageAlt}
                      loading="eager"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ objectPosition: look.objectPosition || 'center 18%' }}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-core/85 via-transparent to-transparent" />
                    <div className="relative z-10 h-full flex items-end justify-between p-4 gap-3">
                      <div className="min-w-0">
                        <p className="font-label text-[11px] font-bold text-sun-pop">
                          {look.colorLabel}
                        </p>
                        <p className="font-funky font-bold text-lg leading-tight truncate">
                          {look.name}
                        </p>
                      </div>
                      <span className="w-8 h-8 rounded-full bg-sun-pop text-wine-core flex items-center justify-center shrink-0">
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Continue Reading Next Article */}
            <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1">
                <p className="font-label text-xs font-bold tracking-wider text-sun-pop">
                  Continue Reading
                </p>
                <p className="font-funky font-bold text-2xl sm:text-3xl leading-tight">
                  {nextArticle.title}
                </p>
                <p className="font-body text-sm text-white/75">
                  {otherArticles.map((a) => a.category).join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openArticle(nextArticle.id)}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-sun-pop text-wine-core font-label text-sm font-extrabold hover:bg-white transition-colors shrink-0 whitespace-nowrap"
              >
                <span>Read Next Story</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </article>
    );
  }

  // Journal Index View (3 lengthy articles)
  return (
    <div className="overflow-x-clip">
      <section className="hazy-hero-bg relative text-white py-16 sm:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="orb-drift-a pointer-events-none absolute -top-24 left-12 w-[380px] h-[380px] rounded-full bg-sun-pop/30 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="orb-drift-b pointer-events-none absolute -bottom-24 right-8 w-[420px] h-[420px] rounded-full bg-sunset-coral/35 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="hazy-grain pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="font-label text-xs sm:text-sm font-bold tracking-wider text-sun-pop inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>The Prioritize Journal · Long Reads</span>
          </p>
          <h1 className="font-funky font-extrabold text-[clamp(2.8rem,6vw,5rem)] leading-[0.98] tracking-[-0.03em] max-w-3xl text-balance">
            Color, fabric &amp; how we actually move.
          </h1>
          <p className="font-body text-lg sm:text-xl text-[#FFF1E6]/92 max-w-2xl leading-relaxed">
            Three deep editorial reads breaking down our bright hazy palette,
            the exact GSM weights inside every knit, and how six pieces build a
            zero-stress gym-to-street rotation.
          </p>
        </div>
      </section>

      <section className="hazy-soft-wash py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          {BLOG_ARTICLES.map((article, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={article.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-5 relative ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-3 rounded-[32px] blur-xl ${
                      idx === 0
                        ? 'halo-breathe bg-molten-amber/35'
                        : idx === 1
                          ? 'halo-breathe-delayed bg-sage-pop/45'
                          : 'halo-breathe bg-blaze-orange/30'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => openArticle(article.id)}
                    aria-label={`Read ${article.title}`}
                    className="group tilt-pop card-sheen relative block w-full aspect-[4/5] rounded-[26px] overflow-hidden border-2 border-wine-core/10 shadow-[0_20px_48px_rgba(38,7,13,0.18)] bg-wine-core text-left"
                  >
                    <ProductVisual
                      src={article.coverImage}
                      alt={article.coverAlt}
                      loading="eager"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{
                        objectPosition: article.objectPosition || 'center 18%',
                      }}
                    />
                  </button>
                </div>

                <div
                  className={`lg:col-span-7 space-y-5 ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <p className="font-label text-xs sm:text-sm font-bold tracking-wider text-blaze-orange">
                    {article.issue} · {article.searchIntent} · {article.category} ·{' '}
                    {article.readTime}
                  </p>

                  <h2 className="font-funky font-extrabold text-3xl sm:text-5xl text-wine-core leading-[1.04] text-balance">
                    <a
                      href={getPathForRoute('blog', article.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        openArticle(article.id);
                      }}
                      className="text-left hover:text-blaze-orange transition-colors"
                    >
                      {article.title}
                    </a>
                  </h2>

                  <p className="font-body text-base sm:text-lg leading-relaxed text-[#4E2822] max-w-2xl">
                    {article.subtitle}
                  </p>

                  <p className="font-body text-[15px] leading-relaxed text-[#6B4138] max-w-2xl line-clamp-3">
                    {article.intro}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => openArticle(article.id)}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-wine-core text-sun-pop font-label text-sm font-extrabold hover:bg-blaze-orange hover:text-white transition-all shadow-md"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <span className="font-body text-sm text-[#6B4138]">
                      By <strong className="text-wine-core">{article.author}</strong>{' '}
                      · {article.date}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
