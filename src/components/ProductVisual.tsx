import { type CSSProperties, useState } from 'react';
import type { Product } from '../types/store';

interface ProductVisualProps {
  src: string;
  alt: string;
  fallbackType?: Product['fallbackType'];
  className?: string;
  style?: CSSProperties;
  loading?: 'lazy' | 'eager';
}

export function ProductVisual({
  src,
  alt,
  fallbackType = 'apparel',
  className = 'w-full h-full object-cover',
  style,
  loading = 'eager',
}: ProductVisualProps) {
  const [failed, setFailed] = useState(false);

  if (!failed && src) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={loading}
        decoding="async"
        style={style}
        onError={() => setFailed(true)}
        className={`block ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className="w-full h-full bg-light-surface-container-low flex flex-col items-center justify-center p-6 text-center select-none"
    >
      {fallbackType === 'socks' ? (
        <svg
          viewBox="0 0 220 260"
          className="w-3/4 h-3/4 max-w-[200px]"
          fill="none"
          aria-hidden="true"
        >
          <rect x="38" y="28" width="52" height="148" rx="12" fill="#401F07" />
          <path d="M38 146 H90 V184 C90 212 126 226 150 226 C162 226 168 214 162 204 C156 194 128 184 90 156 Z" fill="#401F07" />
          <rect x="38" y="42" width="52" height="6" fill="#E7BF9F" />
          <rect x="38" y="54" width="52" height="4" fill="#F4DFCC" />
          <rect x="98" y="22" width="48" height="136" rx="11" fill="#8F4E00" opacity="0.92" />
          <path d="M98 134 H146 V168 C146 192 178 206 196 206 C206 206 210 194 204 186 C198 178 176 168 146 144 Z" fill="#8F4E00" opacity="0.92" />
          <rect x="98" y="36" width="48" height="5" fill="#FFF8F4" opacity="0.85" />
          <rect x="98" y="46" width="48" height="3" fill="#FFF8F4" opacity="0.6" />
          <rect x="64" y="58" width="46" height="122" rx="10" fill="#E7BF9F" />
          <path d="M64 156 H110 V186 C110 208 138 220 156 220 C166 220 170 210 164 202 C158 194 138 186 110 164 Z" fill="#E7BF9F" />
          <rect x="64" y="70" width="46" height="5" fill="#401F07" opacity="0.55" />
        </svg>
      ) : fallbackType === 'runner' ? (
        <svg
          viewBox="0 0 260 180"
          className="w-4/5 h-auto max-w-[230px]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M28 118 C24 94 34 62 60 54 L94 48 C108 62 126 70 150 74 L208 88 C228 93 238 108 236 122 L232 134 C178 142 96 144 34 132 Z"
            fill="#F4DFCC"
            stroke="#401F07"
            strokeWidth="3"
          />
          <path
            d="M26 128 C82 140 168 140 236 128 L234 142 C170 154 84 154 28 140 Z"
            fill="#401F07"
          />
          <path d="M112 62 L148 76 M124 58 L160 72 M136 68 L172 80" stroke="#8F4E00" strokeWidth="3" strokeLinecap="round" />
          <path d="M44 96 C84 106 144 108 214 104" stroke="#E7BF9F" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="130" cy="158" rx="96" ry="6" fill="#D5C3B9" opacity="0.5" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 180 200"
          className="w-1/2 h-1/2 max-w-[140px]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M58 34 L76 48 Q90 58 104 48 L122 34 L150 56 L138 92 L120 82 L124 170 L56 170 L60 82 L42 92 L30 56 Z"
            fill="#E7BF9F"
            stroke="#401F07"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <span className="mt-3 font-label text-xs uppercase tracking-widest text-light-on-surface-variant">
        {alt}
      </span>
    </div>
  );
}
