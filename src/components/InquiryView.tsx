import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { InquiryItem, InquiryRecord, PageRoute } from '../types/store';
import { ProductVisual } from './ProductVisual';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mjyrajkr';
const TARGET_EMAIL = 'samruddhiwaghmare2525@gmail.com';

interface InquiryViewProps {
  items: InquiryItem[];
  onRemoveItem: (key: string) => void;
  onUpdateSize: (key: string, size: string) => void;
  onSubmitInquiry: (record: InquiryRecord) => void;
  onNavigate: (route: PageRoute) => void;
}

const INQUIRY_TYPES = [
  { id: 'order', label: 'Personal Order', hint: 'Stock & pricing' },
  { id: 'sizing', label: 'Sizing & Fit', hint: 'Measurements help' },
  { id: 'bulk', label: 'Studio / Team Bulk', hint: '5+ matching sets' },
  { id: 'collab', label: 'Styling / Collab', hint: 'Creator inquiries' },
];

type ReplyChannel = 'Email' | 'Instagram DM' | 'WhatsApp';

const QUICK_PROMPTS = [
  'Help me pick my size for compression fit',
  'Please share Drop 01 bundle pricing',
  'Are these colorways currently in stock?',
];

export function InquiryView({
  items,
  onRemoveItem,
  onUpdateSize,
  onSubmitInquiry,
  onNavigate,
}: InquiryViewProps) {
  const [name, setName] = useState('');
  const [replyChannel, setReplyChannel] = useState<ReplyChannel>('Email');
  const [email, setEmail] = useState('');
  const [handleOrPhone, setHandleOrPhone] = useState('');
  const [city, setCity] = useState('');
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0].label);
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<InquiryRecord | null>(null);
  const [error, setError] = useState('');

  const MAX_NOTES = 500;
  const emailValid =
    email.trim().length === 0 || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleQuickPrompt = (promptText: string) => {
    setNotes((prev) => {
      if (prev.includes(promptText)) return prev;
      const next = prev.trim() ? `${prev.trim()} — ${promptText}` : promptText;
      return next.slice(0, MAX_NOTES);
    });
  };

  const formatLooksSummary = (targetItems: InquiryItem[]) => {
    if (targetItems.length === 0) return 'General Drop 01 collection inquiry';
    return targetItems
      .map(
        (item) =>
          `${item.name} | Color: ${item.selectedColor} | Size: ${item.selectedSize} | Fabric: ${item.fabricType}`
      )
      .join('\n');
  };

  const buildMailtoLink = (rec?: InquiryRecord | null) => {
    const subject = rec
      ? `Prioritize Inquiry ${rec.id} — ${rec.inquiryType}`
      : `Prioritize Inquiry — ${inquiryType}`;
    const body = [
      `Name: ${rec?.customerName || name || ''}`,
      `Email: ${email || ''}`,
      `Preferred Reply: ${replyChannel}${handleOrPhone ? ` (${handleOrPhone})` : ''}`,
      `City: ${rec?.city || city || ''}`,
      `Topic: ${rec?.inquiryType || inquiryType}`,
      '',
      'Looks:',
      formatLooksSummary(rec ? rec.items : items),
      '',
      `Notes: ${rec?.notes || notes || ''}`,
    ].join('\n');
    return `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // silent anti-spam guard

    if (!name.trim()) {
      setError('Please enter your full name so we know how to address you.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address so we can send your quote.');
      return;
    }
    if (replyChannel !== 'Email' && !handleOrPhone.trim()) {
      setError(
        replyChannel === 'Instagram DM'
          ? 'Please enter your Instagram handle (e.g. @yourname).'
          : 'Please enter your WhatsApp number including country code.'
      );
      return;
    }

    setError('');
    setIsSubmitting(true);

    const id = `INQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const primaryContact =
      replyChannel === 'Email'
        ? email.trim()
        : `${email.trim()} (${replyChannel}: ${handleOrPhone.trim()})`;

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Prioritize Inquiry [${id}] — ${inquiryType}`,
          _replyto: email.trim(),
          recipient_email: TARGET_EMAIL,
          reference_id: id,
          name: name.trim(),
          email: email.trim(),
          preferred_reply_channel: replyChannel,
          handle_or_whatsapp: handleOrPhone.trim() || 'N/A',
          city: city.trim() || 'Not specified',
          inquiry_type: inquiryType,
          saved_looks_count: items.length,
          saved_looks: formatLooksSummary(items),
          message: notes.trim() || 'No extra notes provided.',
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const msg =
          data?.errors?.map((err: { message?: string }) => err.message).join(' ') ||
          'Formspree could not process this inquiry right now. Please retry or email us directly.';
        setError(msg);
        setIsSubmitting(false);
        return;
      }

      const record: InquiryRecord = {
        id,
        createdAt: new Date().toISOString(),
        status: 'Received',
        customerName: name.trim(),
        contactInfo: primaryContact,
        phone: replyChannel === 'WhatsApp' ? handleOrPhone.trim() : '',
        city: city.trim(),
        inquiryType,
        notes: notes.trim(),
        items: [...items],
      };

      onSubmitInquiry(record);
      setSubmitted(record);
    } catch {
      setError(
        'Network error while sending your inquiry. Please check your connection or use the direct email button below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section className="hazy-soft-wash py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="pop-modal max-w-2xl mx-auto p-8 sm:p-10 rounded-[28px] bg-white border border-light-outline-variant shadow-xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-sun-pop/40 text-wine-core flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9 text-blaze-orange" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold text-blaze-orange tracking-wider">
              REF: {submitted.id} · SENT VIA FORMSPREE
            </p>
            <h1 className="font-funky font-extrabold text-4xl sm:text-5xl text-wine-core leading-tight text-balance">
              Inquiry delivered!
            </h1>
            <p className="font-body text-base text-[#5B342D] max-w-md mx-auto leading-relaxed">
              Thanks,{' '}
              <span className="font-bold text-wine-core">
                {submitted.customerName}
              </span>
              . Your details have been submitted to{' '}
              <span className="font-semibold text-wine-core">{TARGET_EMAIL}</span>
              . We&apos;ll reply to{' '}
              <span className="font-bold text-wine-core">
                {submitted.contactInfo}
              </span>{' '}
              with pricing, swatches, and sizing help.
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

          <div className="flex flex-wrap gap-3 justify-center pt-2">
            <a
              href={buildWhatsAppLink(submitted)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-wine-core text-sun-pop font-label text-sm font-bold hover:bg-blaze-orange hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Follow Up on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setNotes('');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-wine-core/25 bg-white text-wine-core font-label text-sm font-bold hover:border-wine-core transition-colors"
            >
              <span>Send Another Inquiry</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FFF0E0] text-wine-core font-label text-sm font-bold hover:bg-sun-pop transition-colors"
            >
              <span>Back to Outfits</span>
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
            Direct Studio Inquiry · No Payment Gateway
          </p>
          <h1 className="font-funky font-extrabold text-4xl sm:text-6xl leading-[1.02] text-balance">
            Ask about any outfit.
          </h1>
          <p className="font-body text-base sm:text-lg text-white/90 max-w-2xl">
            No checkout or credit cards. Pick your topic, attach saved looks,
            and send your inquiry straight to{' '}
            <span className="font-semibold text-sun-pop">{TARGET_EMAIL}</span>.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Formspree Inquiry Form */}
        <form
          onSubmit={handleSubmit}
          action={FORMSPREE_ENDPOINT}
          method="POST"
          noValidate
          className="lg:col-span-7 p-6 sm:p-8 rounded-[28px] bg-white border border-light-outline-variant shadow-[0_18px_45px_rgba(38,7,13,0.1)] space-y-6"
        >
          {/* Honeypot anti-spam field */}
          <input
            type="text"
            name="_gotcha"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <div className="space-y-1">
            <h2 className="font-funky font-bold text-2xl sm:text-3xl text-wine-core">
              How can we help with your fit?
            </h2>
            <p className="font-body text-sm text-[#6B4138]">
              Choose a topic below — we reply within 12 hours with live Drop 01
              stock, sizing advice, and exact pricing.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-4 rounded-2xl bg-light-error-container text-light-on-error-container font-body text-sm space-y-2"
            >
              <p className="font-semibold">{error}</p>
              <a
                href={buildMailtoLink()}
                className="inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-2"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Send directly via email app to {TARGET_EMAIL}</span>
              </a>
            </div>
          )}

          {/* Interactive Topic Selector Grid */}
          <fieldset className="space-y-2">
            <legend className="font-label text-xs font-bold tracking-wider text-wine-core">
              1. Pick your inquiry topic
            </legend>
            <div className="grid grid-cols-2 gap-2.5">
              {INQUIRY_TYPES.map((type) => {
                const active = inquiryType === type.label;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setInquiryType(type.label)}
                    className={`p-3.5 rounded-2xl border text-left transition-all duration-150 ${
                      active
                        ? 'bg-wine-core text-white border-wine-core shadow-md -translate-y-0.5'
                        : 'bg-[#FFFBF7] text-wine-core border-light-outline-variant hover:border-blaze-orange'
                    }`}
                  >
                    <p className="font-label text-sm font-bold leading-tight">
                      {type.label}
                    </p>
                    <p
                      className={`font-body text-xs mt-0.5 ${
                        active ? 'text-sun-pop' : 'text-[#6B4138]'
                      }`}
                    >
                      {type.hint}
                    </p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-bold tracking-wider text-wine-core">
                Full Name *
              </span>
              <input
                type="text"
                name="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="rounded-xl border border-light-outline-variant bg-[#FFFBF7] px-4 py-3 font-body text-sm text-wine-core focus:border-blaze-orange focus:outline-none transition-colors"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-bold tracking-wider text-wine-core">
                Email Address *
              </span>
              <input
                type="email"
                name="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`rounded-xl border px-4 py-3 font-body text-sm text-wine-core bg-[#FFFBF7] focus:outline-none transition-colors ${
                  !emailValid
                    ? 'border-light-error focus:border-light-error'
                    : 'border-light-outline-variant focus:border-blaze-orange'
                }`}
              />
              {!emailValid && (
                <span className="font-body text-[11px] text-light-error font-semibold">
                  Enter a valid email address
                </span>
              )}
            </label>
          </div>

          {/* Interactive Preferred Reply Channel */}
          <div className="space-y-2.5">
            <span className="font-label text-xs font-bold tracking-wider text-wine-core block">
              2. How should we reply back?
            </span>
            <div className="flex flex-wrap gap-2">
              {(['Email', 'Instagram DM', 'WhatsApp'] as ReplyChannel[]).map(
                (channel) => {
                  const active = replyChannel === channel;
                  return (
                    <button
                      key={channel}
                      type="button"
                      onClick={() => setReplyChannel(channel)}
                      className={`px-4 py-2 rounded-full font-label text-xs font-bold transition-all ${
                        active
                          ? 'bg-blaze-orange text-white shadow-sm'
                          : 'bg-[#FFF3E6] text-wine-core hover:bg-[#FFE3C7]'
                      }`}
                    >
                      {channel}
                    </button>
                  );
                }
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {replyChannel !== 'Email' && (
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold tracking-wider text-wine-core">
                    {replyChannel === 'Instagram DM'
                      ? 'Instagram Handle *'
                      : 'WhatsApp Number *'}
                  </span>
                  <input
                    type={replyChannel === 'WhatsApp' ? 'tel' : 'text'}
                    name="handle_or_whatsapp"
                    value={handleOrPhone}
                    onChange={(e) => setHandleOrPhone(e.target.value)}
                    placeholder={
                      replyChannel === 'Instagram DM'
                        ? '@yourhandle'
                        : '+91 98765 43210'
                    }
                    className="rounded-xl border border-light-outline-variant bg-[#FFFBF7] px-4 py-3 font-body text-sm text-wine-core focus:border-blaze-orange focus:outline-none"
                  />
                </label>
              )}

              <label
                className={`flex flex-col gap-1.5 ${
                  replyChannel === 'Email' ? 'sm:col-span-2' : ''
                }`}
              >
                <span className="font-label text-xs font-bold tracking-wider text-wine-core">
                  City / Country (Optional)
                </span>
                <input
                  type="text"
                  name="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Mumbai, Pune, New York"
                  className="rounded-xl border border-light-outline-variant bg-[#FFFBF7] px-4 py-3 font-body text-sm text-wine-core focus:border-blaze-orange focus:outline-none"
                />
              </label>
            </div>
          </div>

          {/* Interactive Notes with Quick-Fill Starters & Character Count */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="inquiry-notes"
                className="font-label text-xs font-bold tracking-wider text-wine-core"
              >
                3. Fit Questions or Custom Notes
              </label>
              <span className="font-mono text-[11px] text-[#6B4138] tabular-nums">
                {notes.length}/{MAX_NOTES}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 pb-1">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleQuickPrompt(prompt)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFF3E6] hover:bg-sun-pop/60 text-wine-core font-body text-[11px] font-semibold transition-colors"
                >
                  <Sparkles className="w-3 h-3 text-blaze-orange shrink-0" aria-hidden="true" />
                  <span>{prompt}</span>
                </button>
              ))}
            </div>

            <textarea
              id="inquiry-notes"
              name="message"
              rows={4}
              maxLength={MAX_NOTES}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ask about stretch, chest/waist measurements, color swaps, or bundle options..."
              className="w-full rounded-xl border border-light-outline-variant bg-[#FFFBF7] px-4 py-3 font-body text-sm text-wine-core focus:border-blaze-orange focus:outline-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-blaze-orange text-white font-label text-sm font-extrabold hover:bg-wine-core transition-colors shadow-md whitespace-nowrap disabled:opacity-65 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Sending Inquiry...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Inquiry</span>
                </>
              )}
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
                  <div className="relative w-20 aspect-[3/4] rounded-xl overflow-hidden shrink-0 bg-wine-core">
                    <ProductVisual
                      src={item.image}
                      alt={`${item.name} in ${item.selectedColor}, size ${item.selectedSize}, made from ${item.fabricType}`}
                      loading="eager"
                      className="absolute inset-0 w-full h-full object-cover"
                      style={{
                        objectPosition: item.objectPosition || 'center 18%',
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

          <p className="font-body text-xs text-white/70 pt-2 border-t border-white/15 leading-relaxed">
            Every saved look above is automatically attached to your email
            inquiry sent via Formspree to{' '}
            <span className="text-sun-pop font-semibold">{TARGET_EMAIL}</span>.
          </p>
        </aside>
      </section>
    </div>
  );
}
