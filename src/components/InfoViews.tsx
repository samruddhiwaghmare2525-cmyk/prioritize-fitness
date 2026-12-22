import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  EXPRESS_SHIPPING_FEE,
  FAQ_ITEMS,
  FREE_SHIPPING_THRESHOLD,
  LOOKBOOK_IMAGE,
  STANDARD_SHIPPING_FEE,
} from '../data/catalog';
import type { OrderRecord } from '../types/store';
import { ProductVisual } from './ProductVisual';

export function StoryView() {
  return (
    <>
      <section className="bg-amber-drop text-light-on-surface py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-label text-xs font-semibold uppercase tracking-widest">
              ESTD 2026 · @prioritize_fitness
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[64px] lg:leading-[68px] lg:tracking-[-1.5px] text-balance">
              Built Around What Matters.
            </h1>
            <p className="font-body text-lg max-w-prose text-pretty">
              Prioritize started with a single reminder: before the noise,
              before the excuses, prioritize your movement. We design gym
              apparel that feels as strong as the work you put in.
            </p>
          </div>
          <div className="lg:col-span-6 rounded-lg overflow-hidden border border-light-primary">
            <ProductVisual
              src={LOOKBOOK_IMAGE}
              alt="Sprinter in mid-stride wearing the Midnight Tempo jet black sleeveless tank and split athletic shorts illuminated by vivid cobalt-blue night motion haze"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
          <h2 className="font-title font-semibold text-xl text-light-on-surface">
            01 / Purpose-Built Fit
          </h2>
          <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant mt-1">
            Every seam and compression panel is tested through squats, sprints,
            and overhead presses.
          </p>
        </div>
        <div className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
          <h2 className="font-title font-semibold text-xl text-light-on-surface">
            02 / Editorial Identity
          </h2>
          <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant mt-1">
            Training gear shouldn&apos;t look generic. Our drops pair bold color
            stories with timeless athletic cuts.
          </p>
        </div>
        <div className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
          <h2 className="font-title font-semibold text-xl text-light-on-surface">
            03 / Community First
          </h2>
          <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant mt-1">
            From Instagram DMs to studio pop-ups, we build directly alongside
            the athletes who wear Prioritize daily.
          </p>
        </div>
      </section>
    </>
  );
}

export function ShippingTrackingView({
  orders,
  initialQuery = '',
}: {
  orders: OrderRecord[];
  initialQuery?: string;
}) {
  const defaultId = initialQuery || 'PRZ-2026-8419';
  const [query, setQuery] = useState(defaultId);
  const [activeQuery, setActiveQuery] = useState(defaultId);

  const normalized = activeQuery.trim().replace(/^#/, '').toUpperCase();
  const match = orders.find((o) => o.id.toUpperCase() === normalized);

  const isDefaultSample = match?.id === 'PRZ-2026-8419';

  const milestones = match
    ? isDefaultSample
      ? [
          {
            dotClass: 'bg-light-tertiary',
            title: 'Out for Regional Hub Delivery',
            meta: 'Dec 20, 2026 · 07:45 AM — New York Metro Sort Facility',
          },
          {
            dotClass: 'bg-light-primary',
            title: 'Dispatched from Prioritize Studio',
            meta: 'Dec 19, 2026 · 03:20 PM — Packed & Quality Checked',
          },
          {
            dotClass: 'bg-light-outline',
            title: 'Order Confirmed',
            meta: 'Dec 19, 2026 · 11:04 AM — 2 Items (Drop 01)',
          },
        ]
      : [
          {
            dotClass: 'bg-light-primary',
            title: 'Preparing Shipment',
            meta: `Estimated delivery: ${match.estimatedDelivery} — ${match.city}, ${match.postalCode}`,
          },
          {
            dotClass: 'bg-light-outline',
            title: 'Order Confirmed',
            meta: `${new Date(match.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })} — ${match.items.reduce((s, i) => s + i.quantity, 0)} Item(s) (Drop 01)`,
          },
        ]
    : [];

  return (
    <section className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8 space-y-1.5">
        <span className="font-label text-xs font-semibold uppercase tracking-widest text-light-secondary">
          Parcel Status
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-tight text-light-on-surface">
          Shipping &amp; Order Tracking
        </h1>
        <p className="font-body text-lg text-light-on-surface-variant">
          Enter your Prioritize order number to view live dispatch and courier
          milestones.
        </p>
      </div>

      {/* Lookup Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setActiveQuery(query);
        }}
        className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row gap-4 mb-8"
      >
        <input
          id="track-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Order Number"
          placeholder="PRZ-2026-8419"
          className="flex-1 rounded-full border border-light-outline-variant bg-light-surface px-6 py-3 font-label text-sm font-semibold tabular-nums text-light-on-surface"
        />
        <button
          id="track-btn"
          type="submit"
          className="px-8 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors whitespace-nowrap"
        >
          Track Order
        </button>
      </form>

      {/* Live Timeline */}
      {match ? (
        <section className="p-6 sm:p-8 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-light-outline-variant">
            <div>
              <p className="font-label text-xs font-medium uppercase tracking-wider text-light-on-surface-variant">
                Order #{match.id}
              </p>
              <h2 className="font-title font-semibold text-xl text-light-on-surface mt-0.5">
                {match.status === 'In Transit'
                  ? `In Transit — ${match.estimatedDelivery}`
                  : `${match.status} — Est. ${match.estimatedDelivery}`}
              </h2>
            </div>
            <span className="px-4 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-xs font-semibold">
              On Schedule
            </span>
          </div>

          <ol className="flex flex-col gap-4">
            {milestones.map((m) => (
              <li key={m.title} className="flex items-start gap-4">
                <span
                  className={`w-3 h-3 rounded-full ${m.dotClass} mt-1.5 shrink-0`}
                  aria-hidden="true"
                />
                <div>
                  <p className="font-title font-semibold text-base text-light-on-surface">
                    {m.title}
                  </p>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    {m.meta}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <div className="p-8 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-center">
          <p className="font-title font-semibold text-base text-light-on-surface">
            No order found for &ldquo;{activeQuery}&rdquo;
          </p>
          <p className="font-body text-sm text-light-on-surface-variant mt-1">
            Double-check your confirmation receipt or enter sample order{' '}
            <button
              type="button"
              onClick={() => {
                setQuery('PRZ-2026-8419');
                setActiveQuery('PRZ-2026-8419');
              }}
              className="underline font-semibold text-light-primary"
            >
              PRZ-2026-8419
            </button>
            .
          </p>
        </div>
      )}
    </section>
  );
}

export function DeliveryChargesView() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2 pb-6 border-b border-light-outline-variant">
        <p className="font-label text-xs font-semibold uppercase tracking-widest text-light-secondary">
          Rates &amp; Timelines
        </p>
        <h1 className="font-display font-bold text-4xl text-light-on-surface">
          Delivery Charges
        </h1>
      </div>

      <div className="overflow-x-auto rounded-xl border border-light-outline-variant bg-light-surface-container-lowest">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
              <th className="py-3.5 px-5 font-label text-xs font-semibold uppercase tracking-wider">
                Service
              </th>
              <th className="py-3.5 px-5 font-label text-xs font-semibold uppercase tracking-wider">
                Timeline
              </th>
              <th className="py-3.5 px-5 font-label text-xs font-semibold uppercase tracking-wider">
                Fee
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant font-body text-sm">
            <tr>
              <td className="py-4 px-5 font-semibold text-light-on-surface">
                Standard Tracked (Orders ${FREE_SHIPPING_THRESHOLD}+)
              </td>
              <td className="py-4 px-5 text-light-on-surface-variant">
                4–6 business days
              </td>
              <td className="py-4 px-5 font-semibold text-success">Free</td>
            </tr>
            <tr>
              <td className="py-4 px-5 font-semibold text-light-on-surface">
                Standard Tracked (Under ${FREE_SHIPPING_THRESHOLD})
              </td>
              <td className="py-4 px-5 text-light-on-surface-variant">
                4–6 business days
              </td>
              <td className="py-4 px-5 tabular-nums font-semibold">
                ${STANDARD_SHIPPING_FEE.toFixed(2)}
              </td>
            </tr>
            <tr>
              <td className="py-4 px-5 font-semibold text-light-on-surface">
                Express Tracked Courier
              </td>
              <td className="py-4 px-5 text-light-on-surface-variant">
                2–3 business days
              </td>
              <td className="py-4 px-5 tabular-nums font-semibold">
                ${EXPRESS_SHIPPING_FEE.toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function ReturnsView() {
  const steps = [
    {
      step: 'Step 01',
      title: 'Request Within 14 Days',
      description:
        'Message us your order ID on WhatsApp or via Contact Support within 14 days of delivery.',
    },
    {
      step: 'Step 02',
      title: 'Doorstep Pickup',
      description:
        'Our courier collects the unworn item with tags intact in its original pouch.',
    },
    {
      step: 'Step 03',
      title: 'Instant Exchange or Refund',
      description:
        'Replacement sizes ship immediately; refunds clear to your original payment method in 3–5 days.',
    },
  ];

  return (
    <section className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8 space-y-1.5">
        <span className="font-label text-xs font-semibold uppercase tracking-widest text-light-secondary">
          14-Day Guarantee
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-tight text-light-on-surface">
          Returns &amp; Exchange Policy
        </h1>
        <p className="font-body text-lg text-light-on-surface-variant max-w-prose">
          Need a different size or silhouette? We offer complimentary size
          exchanges and straightforward 14-day returns on unworn apparel with
          original tags attached.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {steps.map((item) => (
          <div
            key={item.step}
            className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
          >
            <span className="font-label text-xs font-semibold uppercase tracking-widest text-light-secondary">
              {item.step}
            </span>
            <h2 className="font-title font-semibold text-xl text-light-on-surface mt-1">
              {item.title}
            </h2>
            <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant mt-1">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <section className="p-6 rounded-lg bg-light-surface-container-low border border-light-outline-variant">
        <h2 className="font-title font-semibold text-xl text-light-on-surface mb-2">
          Non-Returnable Items
        </h2>
        <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
          For hygiene reasons, opened crew sock packs and final-sale items
          marked &ldquo;Limited&rdquo; are eligible for exchange only if
          defective upon arrival.
        </p>
      </section>
    </section>
  );
}

export function FaqView() {
  return (
    <section className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8 space-y-1">
        <span className="font-label text-xs font-semibold uppercase tracking-widest text-light-secondary">
          Help Center
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-tight text-light-on-surface">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="flex flex-col gap-4">
        {FAQ_ITEMS.map((item, idx) => (
          <details
            key={item.id}
            open={idx === 0}
            className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
          >
            <summary className="font-title font-semibold text-xl text-light-on-surface cursor-pointer">
              {item.question}
            </summary>
            <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant mt-2">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function ContactSupportView() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('https://formspree.io/f/mjyrajkr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Prioritize Contact Support — ${name.trim()}`,
          recipient_email: 'samruddhiwaghmare2525@gmail.com',
          name: name.trim(),
          contact: contact.trim() || 'Not provided',
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        setError('Could not send your message right now. Please try again or email us directly.');
        return;
      }
      setSent(true);
    } catch {
      setError('Network error while sending. Please email samruddhiwaghmare2525@gmail.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8 space-y-1">
        <span className="font-label text-xs font-semibold uppercase tracking-widest text-light-secondary">
          Concierge &amp; Support
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-tight text-light-on-surface">
          Contact &amp; Customer Support
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="p-6 rounded-lg bg-forest-track text-light-on-tertiary flex flex-col gap-2">
            <span className="font-label text-xs font-medium uppercase tracking-widest text-lime-track">
              Fastest Response
            </span>
            <h2 className="font-title font-semibold text-xl">
              WhatsApp &amp; Instagram DM
            </h2>
            <p className="font-body text-[13px] leading-[19px] text-light-on-tertiary/85">
              Mon – Sat, 9 AM – 8 PM. Message{' '}
              <a
                href="https://wa.me/15552348910?text=Hi%20Prioritize!%20I%20have%20a%20question%20about%20Drop%2001."
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-lime-track font-semibold"
              >
                @prioritize_fitness
              </a>{' '}
              for instant sizing checks or direct orders.
            </p>
          </div>
          <div className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
            <h2 className="font-title font-semibold text-base text-light-on-surface">
              Email Support
            </h2>
            <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant mt-1 break-all">
              <a
                href="mailto:samruddhiwaghmare2525@gmail.com"
                className="underline font-semibold text-light-primary hover:text-blaze-orange"
              >
                samruddhiwaghmare2525@gmail.com
              </a>{' '}
              · Replies within 12 hours
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
          {sent ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-success mx-auto" aria-hidden="true" />
              <h2 className="font-title font-semibold text-xl text-light-on-surface">
                Message Sent!
              </h2>
              <p className="font-body text-[15px] text-light-on-surface-variant max-w-sm mx-auto">
                Thanks, {name}. Your message was delivered via Formspree to
                samruddhiwaghmare2525@gmail.com.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setMessage('');
                }}
                className="mt-2 px-6 py-2.5 rounded-full border border-light-outline-variant font-label text-xs font-semibold uppercase tracking-wider text-light-on-surface hover:border-light-primary transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              action="https://formspree.io/f/mjyrajkr"
              method="POST"
              className="flex flex-col gap-4"
            >
              <h2 className="font-title font-semibold text-xl text-light-on-surface">
                Send a Message
              </h2>
              {error && (
                <p
                  role="alert"
                  className="p-3 rounded-lg bg-light-error-container text-light-on-error-container font-body text-sm font-semibold"
                >
                  {error}
                </p>
              )}
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-medium uppercase tracking-wider text-light-on-surface-variant">
                  Name *
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-sm text-light-on-surface"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-medium uppercase tracking-wider text-light-on-surface-variant">
                  Email or WhatsApp Number
                </span>
                <input
                  type="text"
                  name="contact"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="you@domain.com"
                  className="rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-sm text-light-on-surface"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-medium uppercase tracking-wider text-light-on-surface-variant">
                  How can we help? *
                </span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Sizing question, order ID, or product inquiry..."
                  className="rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-sm text-light-on-surface"
                />
              </label>
              <button
                type="submit"
                disabled={submitting}
                className="self-start px-8 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors disabled:opacity-65 disabled:cursor-not-allowed"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function LegalView({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
      <div className="space-y-2 pb-6 border-b border-light-outline-variant">
        <p className="font-label text-xs font-semibold uppercase tracking-widest text-light-secondary">
          Legal · Updated December 2026
        </p>
        <h1 className="font-display font-bold text-4xl text-light-on-surface">
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>
      </div>
      <div className="space-y-4 font-body text-base text-light-on-surface-variant leading-relaxed">
        {isPrivacy ? (
          <>
            <p>
              Prioritize Apparel respects your privacy. In this storefront
              preview, your shopping bag and demo orders are saved locally in
              your browser using localStorage so your selections persist across
              refreshes.
            </p>
            <p>
              When contacting us directly via WhatsApp or Instagram DM, only the
              information you voluntarily share is used to fulfill orders and
              coordinate delivery.
            </p>
          </>
        ) : (
          <>
            <p>
              All Drop 01 items are produced in limited quantities and listed in
              USD. Prices and availability may change without prior notice.
            </p>
            <p>
              By placing an order, you agree to provide accurate delivery
              details so our courier partners can complete fulfillment cleanly.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
