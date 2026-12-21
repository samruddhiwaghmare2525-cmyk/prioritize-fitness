import type { PageRoute } from '../types/store';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenInquiry: () => void;
}

export function Footer({ onNavigate, onOpenInquiry }: FooterProps) {
  return (
    <footer className="hazy-dark-band text-white py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-funky font-extrabold text-3xl text-sun-pop hover:text-white transition-colors text-left w-fit"
            >
              pr<span className="macron-i">i</span>or
              <span className="macron-i">i</span>t
              <span className="macron-i">i</span>ze
            </button>
            <p className="font-body text-sm text-white/75 leading-relaxed max-w-xs">
              ESTD 2026 · @prioritize_fitness. Movement that moves you. Inquiry-only
              athletic wear built in bright color stories and tactile fabrics.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-label text-xs font-bold tracking-wider text-sun-pop mb-1">
              Explore
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left font-body text-sm text-white/80 hover:text-sun-pop transition-colors"
            >
              Homepage
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="text-left font-body text-sm text-white/80 hover:text-sun-pop transition-colors"
            >
              All Outfits
            </button>
            <button
              type="button"
              onClick={() => onNavigate('lookbook')}
              className="text-left font-body text-sm text-white/80 hover:text-sun-pop transition-colors"
            >
              Editorial Lookbook
            </button>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="text-left font-body text-sm text-white/80 hover:text-sun-pop transition-colors"
            >
              Send an Inquiry
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-label text-xs font-bold tracking-wider text-sun-pop mb-1">
              Support &amp; Info
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('size-guide')}
              className="text-left font-body text-sm text-white/80 hover:text-sun-pop transition-colors"
            >
              Size &amp; Fit Guide
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shipping')}
              className="text-left font-body text-sm text-white/80 hover:text-sun-pop transition-colors"
            >
              Shipping &amp; Tracking
            </button>
            <button
              type="button"
              onClick={() => onNavigate('returns')}
              className="text-left font-body text-sm text-white/80 hover:text-sun-pop transition-colors"
            >
              Returns &amp; Exchanges
            </button>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="text-left font-body text-sm text-white/80 hover:text-sun-pop transition-colors"
            >
              FAQ
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-label text-xs font-bold tracking-wider text-sun-pop mb-1">
              Brand &amp; Legal
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('story')}
              className="text-left font-body text-sm text-white/80 hover:text-sun-pop transition-colors"
            >
              About &amp; Story
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-left font-body text-sm text-white/80 hover:text-sun-pop transition-colors"
            >
              Contact &amp; Support
            </button>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="text-left font-body text-sm text-white/80 hover:text-sun-pop transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="text-left font-body text-sm text-white/80 hover:text-sun-pop transition-colors"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p className="font-body">© 2026 Prioritize Apparel. All rights reserved.</p>
          <p className="font-label font-semibold text-sun-pop">
            Inquiry only · Built for what your movement needs.
          </p>
        </div>
      </div>
    </footer>
  );
}
