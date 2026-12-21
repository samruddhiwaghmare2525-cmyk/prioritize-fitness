import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Send,
  Trash2,
} from 'lucide-react';
import type { InquiryItem, InquiryRecord, PageRoute } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface InquiryViewProps {
  items: InquiryItem[];
  onRemoveItem: (key: string) => void;
  onUpdateSize: (key: string, size: string) => void;
  onSubmitInquiry: (record: InquiryRecord) => void;
  onNavigate: (route: PageRoute) => void;
}

const INQUIRY_TYPES = [
  'Personal Order / Availability',
  'Sizing & Fabric Guidance',
  'Studio / Team Bulk Inquiry',
  'Styling or Collaboration',
];

export function InquiryView({
  items,
  onRemoveItem,
  onUpdateSize,
  onSubmitInquiry,
  onNavigate,
}: InquiryViewProps) {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState<InquiryRecord | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim()) {
      setError('Please enter your name and email or Instagram handle.');
      return;
    }
    setError('');
    const id = `INQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: InquiryRecord = {
      id,
      createdAt: new Date().toISOString(),
      status: 'Received',
      customerName: name.trim(),
      contactInfo: contactInfo.trim(),
      phone: phone.trim(),
      city: city.trim(),
      inquiryType,
      notes: notes.trim(),
      items: [...items],
    };
    onSubmitInquiry(record);
    setSubmitted(record);
  };

  const buildWhatsAppLink = (rec?: InquiryRecord | null) => {
    const targetItems = rec ? rec.items : items;
    const lookSummary =
      targetItems.length > 0
        ? targetItems
            .map(
              (item) =>
                `- ${item.name} (${item.selectedColor}, Size ${item.selectedSize})`
            )
            .join('\n')
        : '- General Drop 01 collection inquiry';
    const message = `Hi Prioritize!${
      rec ? ` Inquiry ${rec.id}` : ''
    }\nName: ${rec?.customerName || name || 'New Customer'}\nTopic: ${
      rec?.inquiryType || inquiryType
    }\nLooks I'm interested in:\n${lookSummary}\nNotes: ${
      rec?.notes || notes || 'Would love availability & sizing help.'
    }`;
    return `https://wa.me/15552348910?text=${encodeURIComponent(message)}`;
  };

  if (submitted) {
    return (
      <section className="hazy-soft-wash py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto p-8 sm:p-10 rounded-[28px] bg-white border border-light-outline-variant shadow-xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-sun-pop/35 text-wine-core flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9 text-blaze-orange" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold text-blaze-orange tracking-wider">
              REF: {submitted.id}
            </p>
            <h1 className="font-funky font-extrabold text-4xl sm:text-5xl text-wine-core leading-tight text-balance">
              Inquiry sent!
            </h1>
            <p className="font-body text-base text-[#5B342D] max-w-md mx-auto">
              Thanks, <span className="font-bold text-wine-core">{submitted.customerName}</span>.
              No payment was collected — our team will reply to{' '}
              <span className="font-bold text-wine-core">{submitted.contactInfo}</span>{' '}
              with availability, fabric swatches, and sizing details.
            </p>
          </div>

          {submitted.items.length > 0 && (
            <div className="text-left p-5 rounded-2xl bg-[#FFF3E6] space-y-3">
              <p className="font-label text-xs font-bold tracking-wider text-crimson-glow">
                Looks Included ({submitted.items.length})
              </p>
              <ul className="divide-y divide-light-outline-variant/70">
                {submitted.items.map((item) => (
                  <li
                    key={item.key}
                    className="py-2.5 flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="font-semibold text-wine-core truncate">
                      {item.name}
                    </span>
                    <span className="font-body text-xs text-[#6B4138] whitespace-nowrap shrink-0">
                      {item.selectedColor} · Size {item.selectedSize}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <a
              href={buildWhatsAppLink(submitted)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-wine-core text-sun-pop font-label text-sm font-bold hover:bg-blaze-orange hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Send on WhatsApp Too</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-wine-core/25 bg-white text-wine-core font-label text-sm font-bold hover:border-wine-core transition-colors"
            >
              <span>Back to Looks</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="hazy-soft-wash pb-20">
      {/* Bold Hazy Page Header */}
      <section className="hazy-hero-bg text-white py-14 sm:py-16 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="hazy-grain pointer-events-none absolute inset-0 opacity-35"
        />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="font-label text-xs sm:text-sm font-bold tracking-wider text-sun-pop">
            Direct Inquiry · No Payment Gateway
          </p>
          <h1 className="font-funky font-extrabold text-4xl sm:text-6xl leading-[1.02] text-balance">
            Ask about any outfit.
          </h1>
          <p className="font-body text-base sm:text-lg text-white/90 max-w-2xl">
            No credit cards, no checkout steps. Tell us which looks caught your
            eye and our studio will reply personally with sizing, fabric info,
            and availability.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Inquiry Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 p-6 sm:p-8 rounded-[28px] bg-white border border-light-outline-variant shadow-[0_18px_45px_rgba(38,7,13,0.1)] space-y-5"
        >
          <div className="space-y-1">
            <h2 className="font-funky font-bold text-2xl sm:text-3xl text-wine-core">
              Your Inquiry Details
            </h2>
            <p className="font-body text-sm text-[#6B4138]">
              We typically reply within a few hours via Instagram DM, WhatsApp,
              or email.
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="p-3.5 rounded-xl bg-light-error-container text-light-on-error-container font-body text-sm font-semibold"
            >
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-bold tracking-wider text-wine-core">
                Full Name *
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="rounded-xl border border-light-outline-variant bg-[#FFFBF7] px-4 py-3 font-body text-sm text-wine-core focus:border-blaze-orange focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-bold tracking-wider text-wine-core">
                Email or Instagram Handle *
              </span>
              <input
                type="text"
                required
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder="@yourhandle or you@email.com"
                className="rounded-xl border border-light-outline-variant bg-[#FFFBF7] px-4 py-3 font-body text-sm text-wine-core focus:border-blaze-orange focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-bold tracking-wider text-wine-core">
                WhatsApp / Phone (Optional)
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 234-8910"
                className="rounded-xl border border-light-outline-variant bg-[#FFFBF7] px-4 py-3 font-body text-sm text-wine-core focus:border-blaze-orange focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-bold tracking-wider text-wine-core">
                City / Country
              </span>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Mumbai / New York"
                className="rounded-xl border border-light-outline-variant bg-[#FFFBF7] px-4 py-3 font-body text-sm text-wine-core focus:border-blaze-orange focus:outline-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-xs font-bold tracking-wider text-wine-core">
              What are you inquiring about?
            </span>
            <select
              value={inquiryType}
              onChange={(e) => setInquiryType(e.target.value)}
              className="rounded-xl border border-light-outline-variant bg-[#FFFBF7] px-4 py-3 font-body text-sm text-wine-core focus:border-blaze-orange focus:outline-none"
            >
              {INQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-xs font-bold tracking-wider text-wine-core">
              Notes, Fit Questions, or Custom Requests
            </span>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ask about stretch, chest/waist measurements, color swaps, or bundle options..."
              className="rounded-xl border border-light-outline-variant bg-[#FFFBF7] px-4 py-3 font-body text-sm text-wine-core focus:border-blaze-orange focus:outline-none"
            />
          </label>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-blaze-orange text-white font-label text-sm font-extrabold hover:bg-wine-core transition-colors shadow-md whitespace-nowrap"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Submit Inquiry</span>
            </button>

            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-wine-core/25 bg-white text-wine-core font-label text-sm font-bold hover:border-wine-core transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Quick WhatsApp</span>
            </a>
          </div>
        </form>

        {/* Right: Saved Looks for Inquiry */}
        <aside className="lg:col-span-5 p-6 sm:p-7 rounded-[28px] bg-wine-core text-white shadow-xl space-y-5 lg:sticky lg:top-24">
          <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-white/15">
            <h2 className="font-funky font-bold text-2xl text-sun-pop">
              Saved Looks ({items.length})
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-label text-xs font-semibold text-white/80 hover:text-sun-pop underline underline-offset-4 whitespace-nowrap"
            >
              Add more
            </button>
          </div>

          {items.length === 0 ? (
            <div className="py-8 text-center space-y-3">
              <p className="font-body text-sm text-white/80">
                No looks saved yet. You can still send a general inquiry or tap
                any outfit on the homepage to attach it here.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-sun-pop text-wine-core font-label text-xs font-extrabold hover:bg-white transition-colors"
              >
                <span>Browse Outfits</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="p-3.5 rounded-2xl bg-white/8 border border-white/12 flex gap-3.5 items-start"
                >
                  <div className="w-20 aspect-[3/4] rounded-xl overflow-hidden shrink-0 bg-wine-core">
                    <ProductVisual
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      style={{
                        objectPosition: item.objectPosition || 'center 20%',
                      }}
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-funky font-bold text-base leading-tight text-white">
                        {item.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.name} from inquiry`}
                        className="p-1 text-white/60 hover:text-sun-pop transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-white/80 font-body">
                      <span
                        className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                        style={{ backgroundColor: item.selectedColorHex }}
                        aria-hidden="true"
                      />
                      <span>{item.selectedColor}</span>
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs text-white/80">
                      <span>Size:</span>
                      <select
                        value={item.selectedSize}
                        onChange={(e) => onUpdateSize(item.key, e.target.value)}
                        className="rounded-lg bg-wine-core border border-white/25 px-2 py-1 font-label text-xs font-bold text-sun-pop focus:outline-none focus:border-sun-pop"
                      >
                        {item.availableSizes.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <p className="font-body text-xs text-white/65 pt-2 border-t border-white/15 leading-relaxed">
            No online payments are taken on this site. Every inquiry goes
            straight to our team for personal sizing, fabric details, and order
            coordination.
          </p>
        </aside>
      </section>
    </div>
  );
}
