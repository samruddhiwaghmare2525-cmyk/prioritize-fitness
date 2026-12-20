import { useState } from 'react';
import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import type { PageRoute } from '../types/store';

interface HeaderProps {
  currentRoute: PageRoute;
  bagCount: number;
  onNavigate: (route: PageRoute) => void;
  onOpenBag: () => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Shop All', route: 'shop' },
  { label: 'Compression', route: 'compression' },
  { label: 'Size Guide', route: 'size-guide' },
  { label: 'Our Story', route: 'story' },
];

export function Header({
  currentRoute,
  bagCount,
  onNavigate,
  onOpenBag,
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
        <div className="bg-light-primary text-light-on-primary px-4 py-1.5 flex items-center justify-center relative min-h-[32px]">
          <p className="font-label text-[11px] sm:text-xs uppercase tracking-widest text-center pr-6 truncate">
            Drop 01 Live — Free Shipping Over $75 · Order Online or via WhatsApp
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-light-on-primary/80 hover:text-light-on-primary transition-colors"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <header className="bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Brand zone */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 shrink-0 text-left whitespace-nowrap"
            aria-label="Prioritize home"
          >
            <span className="w-9 h-9 rounded-md bg-light-primary text-light-on-primary flex flex-col items-center justify-center leading-none select-none shrink-0">
              <span className="font-display font-extrabold text-[11px] tracking-tight leading-none">
                prior
              </span>
              <span className="font-display font-extrabold text-[11px] tracking-tight leading-none">
                itize
              </span>
            </span>
            <span className="font-display font-bold text-2xl text-light-on-surface tracking-tight leading-none">
              pr<span className="macron-i">i</span>or
              <span className="macron-i">i</span>t
              <span className="macron-i">i</span>ze
            </span>
          </button>

          {/* Desktop nav zone */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`font-label text-sm uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 pb-0.5 border-b ${
                    isActive
                      ? 'text-light-secondary border-light-secondary font-semibold'
                      : 'text-light-on-surface border-transparent hover:text-light-secondary hover:border-light-secondary/40 font-semibold'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Actions zone */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-xs font-semibold uppercase tracking-wider hover:border-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Order via DM</span>
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
              aria-label={`Open shopping bag with ${bagCount} items`}
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">Bag ({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface"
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
            className="md:hidden border-t border-light-outline-variant bg-light-surface px-4 py-4 flex flex-col gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`text-left px-3 py-2.5 rounded-md font-label text-sm uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-light-surface-container text-light-secondary font-semibold'
                      : 'text-light-on-surface hover:bg-light-surface-container-low font-semibold'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-xs font-semibold uppercase tracking-wider"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order via DM / WhatsApp</span>
            </button>
          </nav>
        )}
      </header>
    </div>
  );
}
