import type { PageRoute } from '../types/store';
import { getPathForRoute } from '../utils/seo';
import { PRIORITIZE_LOGO_SRC } from './BrandLogoBadge';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenInquiry: () => void;
}

export function Footer({ onNavigate, onOpenInquiry }: FooterProps) {
  const linkClass =
    'text-left font-body text-sm text-white/80 hover:text-sun-pop transition-colors';

  const makeLink = (route: PageRoute, label: string) => (
    <a
      href={getPathForRoute(route)}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(route);
      }}
      className={linkClass}
    >
      {label}
    </a>
  );

  return (
    <footer className="hazy-dark-band text-white py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          <div className="flex flex-col gap-3">
            <a
              href={getPathForRoute('home')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="Prioritize Apparel home"
              className="relative inline-flex items-center justify-center w-16 h-16 rounded-[15px] overflow-hidden bg-black border border-sun-pop/40 shadow-lg hover:scale-105 hover:-rotate-2 transition-transform"
            >
              <img
                src={PRIORITIZE_LOGO_SRC}
                alt="Prioritize Apparel ESTD 2026 logo"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover scale-[1.9] select-none pointer-events-none"
              />
            </a>
            <p className="font-body text-sm text-white/75 leading-relaxed max-w-xs">
              ESTD 2026 · Prioritize fitness without compromising on aesthetics.
              Direct studio inquiries for vibrant athletic sets ($28–$78 USD).
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-label text-xs font-bold tracking-wider text-sun-pop mb-1">
              Explore
            </h2>
            {makeLink('home', 'Homepage')}
            {makeLink('shop', 'All 12 Outfits')}
            {makeLink('lookbook', 'Editorial Lookbook')}
            {makeLink('blog', 'Journal & Long Reads')}
            <a
              href={getPathForRoute('inquiry')}
              onClick={(e) => {
                e.preventDefault();
                onOpenInquiry();
              }}
              className={linkClass}
            >
              Send an Inquiry
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-label text-xs font-bold tracking-wider text-sun-pop mb-1">
              Support &amp; Info
            </h2>
            {makeLink('size-guide', 'Size & Fit Guide')}
            {makeLink('shipping', 'Shipping & Tracking')}
            {makeLink('returns', 'Returns & Exchanges')}
            {makeLink('faq', 'FAQ')}
            <a
              href="https://www.ftc.gov/business-guidance/resources/clothes-captioning-complying-care-labeling-rule"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Fabric Care Standard (FTC)
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-label text-xs font-bold tracking-wider text-sun-pop mb-1">
              Brand &amp; Legal
            </h2>
            {makeLink('story', 'About & Story')}
            {makeLink('contact', 'Contact & Support')}
            {makeLink('privacy', 'Privacy Policy')}
            {makeLink('terms', 'Terms & Conditions')}
            <a
              href="https://www.instagram.com/prioritize_fitness/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Instagram (@prioritize_fitness)
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p className="font-body">© 2026 Prioritize Apparel. All rights reserved.</p>
          <p className="font-label font-semibold text-sun-pop">
            Sitemap: /sitemap.xml · Prioritize fitness without compromising on aesthetics.
          </p>
        </div>
      </div>
    </footer>
  );
}
