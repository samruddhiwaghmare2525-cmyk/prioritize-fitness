import { useEffect, useState } from 'react';
import { PRIORITIZE_LOGO_SRC } from './BrandLogoBadge';

interface LogoSplashIntroProps {
  onComplete: () => void;
}

export function LogoSplashIntro({ onComplete }: LogoSplashIntroProps) {
  const [phase, setPhase] = useState<'enter' | 'exit'>('enter');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const quickTimer = window.setTimeout(onComplete, 350);
      return () => window.clearTimeout(quickTimer);
    }

    // Phase 1: bold emblem drop + expanding rings + glossy sheen (~1450ms)
    // Phase 2: smooth upward curtain wipe unveiling the first hero slide (~720ms)
    const exitTimer = window.setTimeout(() => setPhase('exit'), 1450);
    const doneTimer = window.setTimeout(onComplete, 2180);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        setPhase('exit');
        window.setTimeout(onComplete, 580);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onComplete]);

  const handleSkip = () => {
    if (phase === 'exit') return;
    setPhase('exit');
    window.setTimeout(onComplete, 620);
  };

  return (
    <div
      role="dialog"
      aria-label="Prioritize intro animation — tap anywhere to enter"
      onClick={handleSkip}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#070505] cursor-pointer select-none ${
        phase === 'exit' ? 'splash-curtain-exit' : ''
      }`}
    >
      {/* Subtle warm hazy glow expanding behind the emblem */}
      <div
        aria-hidden="true"
        className="splash-ambient-glow pointer-events-none absolute w-[min(78vw,680px)] h-[min(78vw,680px)] rounded-full bg-[radial-gradient(circle,rgba(255,154,31,0.42)_0%,rgba(255,85,20,0.22)_42%,rgba(196,37,59,0.12)_65%,transparent_78%)] blur-3xl"
      />

      {/* Concentric expanding ripple rings (inspired by beyondthegroove.app 'ring' motion) */}
      <span
        aria-hidden="true"
        className="splash-ring-one pointer-events-none absolute w-[min(56vw,340px)] h-[min(56vw,340px)] rounded-[28%] border border-sun-pop/45"
      />
      <span
        aria-hidden="true"
        className="splash-ring-two pointer-events-none absolute w-[min(56vw,340px)] h-[min(56vw,340px)] rounded-[28%] border border-blaze-orange/45"
      />

      {/* Centered ONLY Logo — large, bold, frameless pure-black mark */}
      <div
        className={`relative flex items-center justify-center ${
          phase === 'exit' ? 'splash-logo-exit' : 'splash-logo-drop'
        }`}
      >
        <div className="splash-sheen relative w-[min(74vw,430px)] aspect-[868/910] rounded-[11%] overflow-hidden bg-black shadow-[0_32px_100px_rgba(0,0,0,0.85)]">
          <img
            src={PRIORITIZE_LOGO_SRC}
            alt="Prioritize Apparel ESTD 2026 logo"
            loading="eager"
            decoding="sync"
            className="w-full h-full object-cover scale-[1.89] pointer-events-none select-none"
          />
        </div>
      </div>

      {/* Subtle hairline progress bar along bottom edge (zero text clutter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 right-0 h-[3px] bg-white/10"
      >
        <div className="splash-progress-bar h-full bg-gradient-to-r from-blaze-orange via-sun-pop to-sunset-coral" />
      </div>
    </div>
  );
}
