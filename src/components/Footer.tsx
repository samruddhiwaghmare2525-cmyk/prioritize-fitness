import type { PageRoute } from '../types/store';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBag: () => void;
}

export function Footer({ onNavigate, onOpenBag }: FooterProps) {
  return (
    <footer className="bg-light-surface border-t border-light-outline-variant py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-light-outline-variant">
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 text-left w-fit"
            >
              <span className="w-8 h-8 rounded-md bg-light-primary text-light-on-primary flex flex-col items-center justify-center leading-none select-none">
                <span className="font-display font-extrabold text-xs tracking-tight leading-none">
                  pr
                </span>
              </span>
              <span className="font-title font-semibold text-xl text-light-on-surface">
                prioritize apparel
              </span>
            </button>
            <p className="font-body text-sm text-light-on-surface-variant leading-relaxed max-w-xs">
              ESTD 2026 · @prioritize_fitness. Feeling strong. Built for what
              your movement needs.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-light-on-surface mb-1">
              Shop
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Landing Page
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Homepage
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              All Categories
            </button>
            <button
              type="button"
              onClick={() => onNavigate('product')}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Product Detail
            </button>
            <button
              type="button"
              onClick={onOpenBag}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Cart &amp; Checkout
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-light-on-surface mb-1">
              Support &amp; Orders
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('size-guide')}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Size &amp; Fit Guide
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shipping')}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Shipping &amp; Order Tracking
            </button>
            <button
              type="button"
              onClick={() => onNavigate('delivery-charges')}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Delivery Charges
            </button>
            <button
              type="button"
              onClick={() => onNavigate('returns')}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Returns &amp; Exchange Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              FAQ
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-light-on-surface mb-1">
              Brand &amp; Legal
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('story')}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              About &amp; Brand Story
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Contact &amp; Support
            </button>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="text-left font-body text-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-light-on-surface-variant">
            © 2026 Prioritize Apparel. All rights reserved.
          </p>
          <p className="font-label text-xs font-medium uppercase tracking-wider text-light-on-surface-variant">
            Don&apos;t Give Up.
          </p>
        </div>
      </div>
    </footer>
  );
}
