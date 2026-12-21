import { useState } from 'react';
import { Menu, MessageSquareHeart, X } from 'lucide-react';
import type { PageRoute } from '../types/store';
import { getPathForRoute } from '../utils/seo';

interface HeaderProps {
  currentRoute: PageRoute;
  inquiryCount: number;
  onNavigate: (route: PageRoute) => void;
  onOpenInquiry: () => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Outfits', route: 'shop' },
  { label: 'Lookbook', route: 'lookbook' },
  { label: 'Journal', route: 'blog' },
  { label: 'Our Story', route: 'story' },
];

export function Header({
  currentRoute,
  inquiryCount,
  onNavigate,
  onOpenInquiry,
}: HeaderProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <div className="sticky top-0 z-30">
      {bannerVisible && (
        <div className="bg-wine-core text-sun-pop px-4 py-1.5 flex items-center justify-center relative min-h-[30px]">
          <p className="font-label text-[11px] sm:text-xs font-semibold tracking-wider text-center pr-6 truncate">
            Drop 01 Live · Tap any outfit to see color, size &amp; fabric · Inquiry only
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-sun-pop/80 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <header className="bg-[#FFF6EC]/92 backdrop-blur-md border-b border-light-outline-variant/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href={getPathForRoute('home')}
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className="font-funky font-extrabold text-[28px] leading-none tracking-tight text-wine-core hover:text-blaze-orange transition-colors whitespace-nowrap shrink-0"
            aria-label="Prioritize home"
          >
            pr<span className="macron-i">i</span>or
            <span className="macron-i">i</span>t
            <span className="macron-i">i</span>ze
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentRoute === item.route ||
                (item.route === 'shop' && currentRoute === 'compression');
              return (
                <a
                  key={item.route}
                  href={getPathForRoute(item.route)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.route);
                  }}
                  className={`font-label text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
                    isActive
                      ? 'text-blaze-orange border-blaze-orange'
                      : 'text-wine-core border-transparent hover:text-blaze-orange hover:border-blaze-orange/40'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-wine-core text-sun-pop font-label text-xs sm:text-sm font-extrabold hover:bg-blaze-orange hover:text-white transition-all duration-150 whitespace-nowrap shrink-0 shadow-sm"
              aria-label={`Open inquiry list with ${inquiryCount} saved looks`}
            >
              <MessageSquareHeart className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Inquire ({inquiryCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-white text-wine-core"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-light-outline-variant bg-[#FFF6EC] px-4 py-4 flex flex-col gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={getPathForRoute(item.route)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.route);
                  }}
                  className={`text-left px-4 py-2.5 rounded-xl font-label text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-wine-core text-sun-pop'
                      : 'text-wine-core hover:bg-[#FFE6CE]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>
    </div>
  );
}
