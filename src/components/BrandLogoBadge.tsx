import { useState } from 'react';

export const PRIORITIZE_LOGO_SRC =
  '/assets/aistudio/WhatsApp_Image_2026-12-22_at_7.42.05_AM_11629a9b.jpeg';

interface BrandLogoBadgeProps {
  variant?: 'hero' | 'header';
  onClick?: () => void;
}

export function BrandLogoBadge({
  variant = 'hero',
  onClick,
}: BrandLogoBadgeProps) {
  const [spinning, setSpinning] = useState(false);

  const handleTrigger = () => {
    if (!spinning) {
      setSpinning(true);
      window.setTimeout(() => setSpinning(false), 680);
    }
    onClick?.();
  };

  if (variant === 'header') {
    return (
      <span className="relative inline-flex items-center justify-center w-11 h-11 rounded-[11px] overflow-hidden bg-black shadow-md border border-wine-core/15 shrink-0 transition-transform duration-200 hover:scale-105 hover:-rotate-2">
        <img
          src={PRIORITIZE_LOGO_SRC}
          alt="Prioritize Apparel ESTD 2026 logo"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover scale-[1.9] select-none pointer-events-none"
        />
      </span>
    );
  }

  return (
    <div className="relative inline-flex items-center gap-5 sm:gap-6">
      {/* Interactive animated hero emblem */}
      <button
        type="button"
        onClick={handleTrigger}
        aria-label="Prioritize Apparel ESTD 2026 logo — click for spin flourish"
        className="group relative flex items-center justify-center w-[112px] h-[112px] sm:w-[132px] sm:h-[132px] shrink-0 focus-visible:outline-sun-pop rounded-full"
      >
        {/* Breathing golden-orange hazy halo behind emblem */}
        <span
          aria-hidden="true"
          className="logo-glow-pulse pointer-events-none absolute -inset-3 rounded-full bg-gradient-to-tr from-sun-pop/70 via-blaze-orange/65 to-sunset-coral/60 blur-xl"
        />

        {/* Rotating circular editorial stamp orbiting the logo */}
        <span
          aria-hidden="true"
          className="spin-slow pointer-events-none absolute -inset-5 sm:-inset-6 text-sun-pop/90"
        >
          <svg viewBox="0 0 160 160" className="w-full h-full">
            <defs>
              <path
                id="heroLogoOrbit"
                d="M 80, 80 m -62, 0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0"
              />
            </defs>
            <text className="fill-current font-label text-[10.5px] font-bold tracking-[0.22em] uppercase">
              <textPath href="#heroLogoOrbit">
                • PRIORITIZE APPAREL • ESTD 2026 • DROP 01
              </textPath>
            </text>
          </svg>
        </span>

        {/* Outer entrance wrapper -> inner gentle floating tilt-bob -> click spin */}
        <span className="logo-hero-enter relative block w-[82px] h-[86px] sm:w-[96px] sm:h-[100px]">
          <span
            className={`logo-float block w-full h-full transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${
              spinning ? 'logo-spin-pop' : ''
            }`}
          >
            <span className="logo-auto-sheen relative block w-full h-full rounded-[20px] sm:rounded-[22px] overflow-hidden bg-black border-2 border-sun-pop/75 shadow-[0_18px_40px_rgba(0,0,0,0.52)]">
              <img
                src={PRIORITIZE_LOGO_SRC}
                alt="Prioritize Apparel ESTD 2026 official rounded black logo mark with stacked cream lettering"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover scale-[1.91] select-none pointer-events-none"
              />
            </span>
          </span>
        </span>
      </button>

      {/* Editorial lockup copy beside the emblem */}
      <div className="space-y-1">
        <p className="font-label text-xs sm:text-sm font-extrabold tracking-[0.14em] uppercase text-sun-pop">
          Official Mark · ESTD 2026
        </p>
        <p className="font-body text-xs sm:text-sm text-white/85 leading-snug max-w-[210px]">
          Drop 01 · Interactive Lookbook · @prioritize_fitness
        </p>
      </div>
    </div>
  );
}
