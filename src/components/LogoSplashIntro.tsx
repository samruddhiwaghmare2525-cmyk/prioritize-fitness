import { useCallback, useEffect, useRef, useState } from 'react';
import { PRIORITIZE_LOGO_SRC } from './BrandLogoBadge';

interface LogoSplashIntroProps {
  onComplete: () => void;
}

export function LogoSplashIntro({ onComplete }: LogoSplashIntroProps) {
  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);
  const doneCalledRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const completeTimerRef = useRef<number | null>(null);

  const finish = useCallback(() => {
    if (doneCalledRef.current) return;
    doneCalledRef.current = true;
    onComplete();
  }, [onComplete]);

  const startExit = useCallback(() => {
    setExiting((prev) => {
      if (prev) return true;
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      completeTimerRef.current = window.setTimeout(finish, 820);
      return true;
    });
  }, [finish]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      completeTimerRef.current = window.setTimeout(finish, 260);
      return () => {
        if (completeTimerRef.current) window.clearTimeout(completeTimerRef.current);
      };
    }

    // Trigger frame-0 -> frame-1 GPU transition on next paint (zero mid-flight snap)
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setEntered(true);
      });
      exitTimerRef.current = window.setTimeout(startExit, 1550);
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      if (completeTimerRef.current) window.clearTimeout(completeTimerRef.current);
    };
  }, [finish, startExit]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        startExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [startExit]);

  return (
    <div
      role="dialog"
      aria-label="Prioritize intro animation — tap anywhere to skip"
      onClick={startExit}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#070505] cursor-pointer select-none will-change-transform [backface-visibility:hidden] transition-transform duration-[780ms] ease-[cubic-bezier(0.72,0,0.22,1)] ${
        exiting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {/* Pure radial gradient glow (NO CSS blur filter = locked 60fps/120fps on mobile) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute w-[min(125vw,920px)] h-[min(125vw,920px)] rounded-full will-change-transform transition-all duration-[1100ms] ease-out ${
          entered ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(255,154,31,0.34) 0%, rgba(255,85,20,0.20) 28%, rgba(196,37,59,0.09) 52%, rgba(7,5,5,0) 74%)',
        }}
      />

      {/* Two pure GPU-composited expanding ripple frames */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute w-[min(64vw,380px)] aspect-[868/910] rounded-[12%] border border-sun-pop/40 will-change-transform ${
          entered ? 'splash-ring-smooth-a' : 'opacity-0'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute w-[min(64vw,380px)] aspect-[868/910] rounded-[12%] border border-blaze-orange/40 will-change-transform ${
          entered ? 'splash-ring-smooth-b' : 'opacity-0'
        }`}
      />

      {/* Outer exit glide layer (never conflicts with inner entrance transition) */}
      <div
        className={`relative will-change-transform [backface-visibility:hidden] transition-all duration-[650ms] ease-[cubic-bezier(0.7,0,0.25,1)] ${
          exiting ? 'opacity-0 -translate-y-10 scale-105' : 'opacity-100 translate-y-0 scale-100'
        }`}
      >
        {/* Inner silky entrance layer (single continuous transition, zero keyframe swap!) */}
        <div
          className={`relative will-change-transform [backface-visibility:hidden] transition-all duration-[820ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            entered
              ? 'opacity-100 translate-y-0 scale-100 rotate-0'
              : 'opacity-0 translate-y-8 scale-[0.82] -rotate-3'
          }`}
        >
          <div className="splash-sheen-smooth relative w-[min(72vw,410px)] aspect-[868/910] rounded-[11%] overflow-hidden bg-black shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
            <img
              src={PRIORITIZE_LOGO_SRC}
              alt="Prioritize Apparel ESTD 2026 logo"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover scale-[1.89] pointer-events-none select-none"
            />
          </div>
        </div>
      </div>

      {/* Hairline bottom progress edge using pure transform scaleX */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 right-0 h-[3px] bg-white/10"
      >
        <div
          className={`h-full origin-left bg-gradient-to-r from-blaze-orange via-sun-pop to-sunset-coral will-change-transform transition-transform duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            entered ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      </div>
    </div>
  );
}
