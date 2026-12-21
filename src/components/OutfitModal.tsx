import { useEffect, useState } from 'react';
import { ArrowRight, BookmarkPlus, Check, X } from 'lucide-react';
import type { OutfitLook } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface OutfitModalProps {
  outfit: OutfitLook | null;
  onClose: () => void;
  onAddToInquiry: (outfit: OutfitLook, colorName: string, colorHex: string, size: string) => void;
  onInquireNow: (outfit: OutfitLook, colorName: string, colorHex: string, size: string) => void;
}

export function OutfitModal({
  outfit,
  onClose,
  onAddToInquiry,
  onInquireNow,
}: OutfitModalProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!outfit) return;
    setSelectedColorIdx(0);
    setSelectedSize(outfit.sizes[1] || outfit.sizes[0] || 'M');
    setJustAdded(false);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [outfit, onClose]);

  if (!outfit) return null;

  const activeColor = outfit.colorways[selectedColorIdx] || outfit.colorways[0];

  const handleSave = () => {
    onAddToInquiry(outfit, activeColor.name, activeColor.hex, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="outfit-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Hazy warm dark backdrop */}
      <button
        type="button"
        aria-label="Close outfit details"
        onClick={onClose}
        className="backdrop-fade absolute inset-0 bg-wine-core/80 backdrop-blur-md cursor-default"
      />

      {/* Pop-up Card */}
      <div className="pop-modal relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-[#FFF8F1] text-espresso-ink shadow-2xl border border-white/60 grid grid-cols-1 md:grid-cols-12">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close pop-up"
          className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-wine-core text-white hover:bg-blaze-orange transition-colors flex items-center justify-center shadow-lg"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Left: Unique Outfit Photo with rock-solid mobile aspect sizing */}
        <div className="md:col-span-5 relative aspect-[4/5] md:aspect-auto md:min-h-[540px] bg-wine-core overflow-hidden rounded-t-[28px] md:rounded-t-none md:rounded-l-[28px]">
          <ProductVisual
            src={outfit.image}
            alt={outfit.imageAlt}
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: outfit.objectPosition || 'center 18%' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-core/75 via-transparent to-blaze-orange/15"
          />
          <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
            <p className="font-label text-xs font-semibold tracking-wider text-sun-pop">
              {outfit.code} · {outfit.category}
            </p>
            <p className="font-body text-sm text-white/90 leading-snug">
              {outfit.fabricWeight}
            </p>
          </div>
        </div>

        {/* Right: Color, Size, Type of Fabric, Features */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col gap-5 justify-between">
          <div className="space-y-5">
            {/* Title & tagline */}
            <div className="pr-8">
              <p className="font-label text-xs font-semibold tracking-wider text-blaze-orange">
                {outfit.sourceGroup === 'collage'
                  ? 'Studio Spotlight Pick'
                  : 'Campaign Feature'}
                <span aria-hidden="true"> · </span>
                {outfit.category}
              </p>
              <h2
                id="outfit-modal-title"
                className="font-funky font-extrabold text-3xl sm:text-4xl leading-[1.06] text-wine-core mt-1 text-balance"
              >
                {outfit.name}
              </h2>
              <p className="font-body text-[15px] leading-relaxed text-[#5B342D] mt-2">
                {outfit.tagline}
              </p>
            </div>

            {/* 1. Color */}
            <div className="space-y-2.5 pt-3 border-t border-light-outline-variant/80">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-label text-xs font-bold tracking-wider text-wine-core">
                  Color
                </span>
                <span className="font-body text-sm font-semibold text-blaze-orange">
                  {activeColor.name}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {outfit.colorways.map((cw, idx) => {
                  const active = idx === selectedColorIdx;
                  return (
                    <button
                      key={cw.id}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        active
                          ? 'bg-wine-core text-white shadow-sm'
                          : 'bg-white text-wine-core border border-light-outline-variant hover:border-blaze-orange'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: cw.hex }}
                        aria-hidden="true"
                      />
                      <span className="whitespace-nowrap">{cw.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Size */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-label text-xs font-bold tracking-wider text-wine-core">
                  Size
                </span>
                <span className="font-body text-xs text-[#6B4138]">
                  {outfit.fitNote}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {outfit.sizes.map((size) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[50px] h-10 px-3.5 rounded-xl font-label text-sm font-bold transition-all ${
                        active
                          ? 'bg-blaze-orange text-white shadow-sm scale-[1.03]'
                          : 'bg-white text-wine-core border border-light-outline-variant hover:border-wine-core'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Type of Fabric */}
            <div className="p-4 rounded-2xl bg-[#FFEAD6]/75 space-y-1">
              <span className="font-label text-xs font-bold tracking-wider text-crimson-glow">
                Type of Fabric
              </span>
              <p className="font-body text-[15px] font-semibold text-wine-core leading-snug">
                {outfit.fabricType}
              </p>
              <p className="font-body text-xs text-[#5B342D]">
                {outfit.fabricWeight}
              </p>
            </div>

            {/* 4. Features */}
            <div className="space-y-2">
              <span className="font-label text-xs font-bold tracking-wider text-wine-core">
                Standout Features
              </span>
              <ul className="space-y-1.5">
                {outfit.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 font-body text-sm text-[#4A2620] leading-snug"
                  >
                    <Check
                      className="w-4 h-4 text-blaze-orange shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Actions — Inquiry Only */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-light-outline-variant/80">
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white text-wine-core border border-wine-core/25 font-label text-sm font-bold hover:border-wine-core transition-colors whitespace-nowrap"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 text-success" aria-hidden="true" />
                  <span>Saved to Inquiry List</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-4 h-4" aria-hidden="true" />
                  <span>Save to Inquiry List</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                onInquireNow(outfit, activeColor.name, activeColor.hex, selectedSize)
              }
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-wine-core text-sun-pop font-label text-sm font-bold hover:bg-blaze-orange hover:text-white transition-colors whitespace-nowrap shadow-md"
            >
              <span>Inquire About This Look</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
