import { useState } from 'react';
import type { PageRoute } from '../types/store';

interface SizeGuideViewProps {
  onNavigate: (route: PageRoute) => void;
}

const CHART_IN = [
  { size: 'XS', chest: '34 – 36"', waist: '27 – 29"', length: '26.0"' },
  { size: 'S', chest: '36 – 38"', waist: '29 – 31"', length: '27.0"' },
  { size: 'M', chest: '38 – 40"', waist: '31 – 33"', length: '28.0"' },
  { size: 'L', chest: '40 – 42"', waist: '33 – 35"', length: '29.0"' },
  { size: 'XL', chest: '42 – 45"', waist: '35 – 38"', length: '30.0"' },
];

const CHART_CM = [
  { size: 'XS', chest: '86 – 91 cm', waist: '69 – 74 cm', length: '66.0 cm' },
  { size: 'S', chest: '91 – 97 cm', waist: '74 – 79 cm', length: '68.6 cm' },
  { size: 'M', chest: '97 – 102 cm', waist: '79 – 84 cm', length: '71.1 cm' },
  { size: 'L', chest: '102 – 107 cm', waist: '84 – 89 cm', length: '73.7 cm' },
  { size: 'XL', chest: '107 – 114 cm', waist: '89 – 97 cm', length: '76.2 cm' },
];

const FIT_TYPES = [
  {
    badge: 'Compression Fit',
    badgeClass: 'bg-amber-drop text-light-on-surface',
    title: 'Second-Skin Support',
    description: 'Snug across chest, shoulders, and core. Take your true size.',
  },
  {
    badge: 'Oversized Fit',
    badgeClass: 'bg-light-surface-container text-light-on-surface',
    title: 'Relaxed Pump Drape',
    description: 'Dropped shoulder and generous chest room for heavy lifting days.',
  },
  {
    badge: 'Slim Athletic',
    badgeClass: 'bg-forest-track text-light-on-tertiary',
    title: 'Tailored Mobility',
    description: 'Streamlined cut for running shorts and track sessions.',
  },
];

export function SizeGuideView({ onNavigate }: SizeGuideViewProps) {
  const [unit, setUnit] = useState<'in' | 'cm'>('in');
  const rows = unit === 'in' ? CHART_IN : CHART_CM;

  return (
    <section className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8 space-y-1.5">
        <span className="font-label text-xs font-semibold uppercase tracking-widest text-light-secondary">
          Sizing &amp; Measurements
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-tight text-light-on-surface">
          Size &amp; Fit Guide
        </h1>
        <p className="font-body text-lg text-light-on-surface-variant max-w-prose">
          Compression fits are engineered for a locked-in second-skin feel; size
          up if you prefer a relaxed training drape.
        </p>
      </div>

      {/* Fit Types */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {FIT_TYPES.map((fit) => (
          <div
            key={fit.badge}
            className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
          >
            <span
              className={`inline-block px-2.5 py-1 rounded-sm font-label text-[11px] font-semibold uppercase tracking-wide ${fit.badgeClass}`}
            >
              {fit.badge}
            </span>
            <h2 className="font-title font-semibold text-base text-light-on-surface mt-3">
              {fit.title}
            </h2>
            <p className="font-body text-[13px] text-light-on-surface-variant mt-1 leading-relaxed">
              {fit.description}
            </p>
          </div>
        ))}
      </div>

      {/* Measurement Table */}
      <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden mb-8">
        <header className="px-6 py-4 bg-light-surface-container-low border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-title font-semibold text-xl text-light-on-surface">
            Tops &amp; Compression Chest Chart ({unit === 'in' ? 'Inches' : 'Centimeters'})
          </h2>

          <div
            className="inline-flex p-0.5 rounded-full bg-light-surface-container border border-light-outline-variant"
            role="group"
            aria-label="Measurement unit"
          >
            <button
              type="button"
              onClick={() => setUnit('in')}
              className={`px-3 py-1 rounded-full font-label text-xs font-semibold uppercase tracking-wider transition-colors ${
                unit === 'in'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface'
              }`}
            >
              in
            </button>
            <button
              type="button"
              onClick={() => setUnit('cm')}
              className={`px-3 py-1 rounded-full font-label text-xs font-semibold uppercase tracking-wider transition-colors ${
                unit === 'cm'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface'
              }`}
            >
              cm
            </button>
          </div>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-light-outline-variant font-label text-xs font-medium uppercase tracking-wider text-light-on-surface-variant">
                <th className="px-6 py-4">Size</th>
                <th className="px-6 py-4">Chest</th>
                <th className="px-6 py-4">Waist</th>
                <th className="px-6 py-4">Length</th>
              </tr>
            </thead>
            <tbody className="font-body text-[15px] tabular-nums divide-y divide-light-outline-variant">
              {rows.map((row) => (
                <tr key={row.size}>
                  <td className="px-6 py-4 font-label font-semibold text-light-on-surface">
                    {row.size}
                  </td>
                  <td className="px-6 py-4 text-light-on-surface">{row.chest}</td>
                  <td className="px-6 py-4 text-light-on-surface">{row.waist}</td>
                  <td className="px-6 py-4 text-light-on-surface">{row.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Between two sizes callout */}
      <div className="p-6 rounded-lg bg-amber-drop text-light-on-surface flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-title font-semibold text-base text-light-on-surface">
            Between two sizes?
          </h3>
          <p className="font-body text-[13px] text-light-on-surface mt-0.5">
            Message us your height and weight on WhatsApp or IG DM for a
            5-minute fit recommendation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors shrink-0 whitespace-nowrap"
        >
          Ask Sizing Team
        </button>
      </div>
    </section>
  );
}
