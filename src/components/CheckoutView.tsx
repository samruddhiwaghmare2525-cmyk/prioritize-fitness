import { useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '../data/catalog';
import type { CartItem, OrderRecord, PageRoute, PaymentMethod } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface CheckoutViewProps {
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
  onTrackOrder: (orderId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export function CheckoutView({
  items,
  onUpdateQty,
  onRemove,
  onPlaceOrder,
  onTrackOrder,
  onNavigate,
}: CheckoutViewProps) {
  const [fullName, setFullName] = useState('Aarav Mehta');
  const [phone, setPhone] = useState('+1 (555) 234-8910');
  const [address, setAddress] = useState('412 Mercer St, Apt 4B');
  const [city, setCity] = useState('New York');
  const [postalCode, setPostalCode] = useState('10013');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = items.length === 0 ? 0 : freeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const whatsappText = encodeURIComponent(
    `Hi Prioritize! I'd like to complete my order:\n${items
      .map((i) => `• ${i.name} (Size ${i.size} × ${i.quantity}) — $${(i.price * i.quantity).toFixed(2)}`)
      .join('\n')}\nTotal: $${total.toFixed(2)}\nShip to: ${fullName}, ${address}, ${city} ${postalCode} (${phone})`
  );

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!fullName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      setFormError('Please fill in your name, phone number, street address, and postal code.');
      return;
    }
    setFormError('');

    const order: OrderRecord = {
      id: `PR-${Math.floor(1050 + Math.random() * 8900)}`,
      createdAt: new Date().toISOString(),
      status: 'Confirmed',
      paymentMethod,
      customerName: fullName.trim(),
      phone: phone.trim(),
      email: 'guest@prioritizeapparel.com',
      address: address.trim(),
      city: city.trim() || 'New York',
      postalCode: postalCode.trim(),
      items: [...items],
      subtotal,
      discount: 0,
      shipping,
      total,
      estimatedDelivery: '4–6 business days',
    };

    onPlaceOrder(order);
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-success/15 text-success flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-light-secondary">
            Order #{confirmedOrder.id} Confirmed
          </p>
          <h1 className="font-display font-bold text-4xl text-light-on-surface">
            Thank you, {confirmedOrder.customerName.split(' ')[0]}.
          </h1>
          <p className="font-body text-base text-light-on-surface-variant">
            Your order is confirmed and preparing shipment. Estimated delivery:{' '}
            {confirmedOrder.estimatedDelivery}.
          </p>
        </div>

        <div className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-left space-y-3 text-sm">
          {confirmedOrder.items.map((item) => (
            <div key={item.key} className="flex justify-between gap-4">
              <span className="text-light-on-surface">
                {item.name} · Size {item.size} · Qty {item.quantity}
              </span>
              <span className="font-label font-semibold tabular-nums shrink-0">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
          <div className="pt-3 border-t border-light-outline-variant flex justify-between font-title font-semibold text-base">
            <span>Total Paid ({confirmedOrder.paymentMethod === 'cod' ? 'COD' : 'Card'})</span>
            <span className="tabular-nums">${confirmedOrder.total.toFixed(2)}</span>
          </div>
          <p className="font-body text-xs text-light-on-surface-variant pt-1">
            Shipping to: {confirmedOrder.address}, {confirmedOrder.city}{' '}
            {confirmedOrder.postalCode}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onTrackOrder(confirmedOrder.id)}
            className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-xs font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors"
          >
            Track Order #{confirmedOrder.id}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="px-6 py-3 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-xs font-semibold uppercase tracking-wider hover:border-light-primary transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="mb-8">
        <span className="font-label text-xs font-semibold uppercase tracking-widest text-light-secondary">
          Bag &amp; Checkout
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight tracking-tight text-light-on-surface mt-1">
          Your Bag &amp; Delivery Details
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="p-12 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center text-center gap-4">
          <div className="w-14 h-14 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface-variant">
            <ShoppingBag className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="font-title font-semibold text-xl text-light-on-surface">
            Your bag is empty
          </h2>
          <p className="font-body text-sm text-light-on-surface-variant max-w-sm">
            Browse Drop 01 essentials to add compression tops, heavyweight tees,
            or track shorts to your bag.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="mt-1 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-xs font-semibold uppercase tracking-wider"
          >
            Browse Catalogue
          </button>
        </div>
      ) : (
        <form
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left: Shipping & Payment Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <section className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-5">
              <h2 className="font-title font-semibold text-xl text-light-on-surface">
                1. Contact &amp; Shipping Address
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-medium uppercase tracking-wider text-light-on-surface-variant">
                    Full Name
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-medium uppercase tracking-wider text-light-on-surface-variant">
                    Phone / WhatsApp
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface tabular-nums"
                  />
                </label>

                <label className="sm:col-span-2 flex flex-col gap-1.5">
                  <span className="font-label text-xs font-medium uppercase tracking-wider text-light-on-surface-variant">
                    Street Address
                  </span>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-medium uppercase tracking-wider text-light-on-surface-variant">
                    City
                  </span>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-medium uppercase tracking-wider text-light-on-surface-variant">
                    Postal Code
                  </span>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface tabular-nums"
                  />
                </label>
              </div>
            </section>

            <section className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-5">
              <h2 className="font-title font-semibold text-xl text-light-on-surface">
                2. Payment Method
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label
                  className={`flex items-center gap-3 p-4 rounded-sm border cursor-pointer transition-colors ${
                    paymentMethod === 'card'
                      ? 'border-light-primary bg-light-surface-container-low'
                      : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                  }`}
                >
                  <input
                    type="radio"
                    name="pay"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="accent-light-primary"
                  />
                  <span className="font-label text-xs font-semibold text-light-on-surface">
                    Card / Apple Pay
                  </span>
                </label>

                <label
                  className={`flex items-center gap-3 p-4 rounded-sm border cursor-pointer transition-colors ${
                    paymentMethod === 'cod'
                      ? 'border-light-primary bg-light-surface-container-low'
                      : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                  }`}
                >
                  <input
                    type="radio"
                    name="pay"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="accent-light-primary"
                  />
                  <span className="font-label text-xs font-semibold text-light-on-surface">
                    Cash on Delivery / WhatsApp
                  </span>
                </label>
              </div>
            </section>

            {formError && (
              <p className="font-body text-sm text-light-error">{formError}</p>
            )}
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-6 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-title font-semibold text-xl text-light-on-surface">
                Order Summary
              </h2>
              <span className="px-2.5 py-1 rounded-sm bg-light-tertiary-container text-light-on-tertiary-container font-label text-xs font-medium">
                {freeShipping
                  ? 'Free Shipping Unlocked'
                  : `$${remaining.toFixed(0)} away from Free Shipping`}
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex items-start gap-4 pb-4 border-b border-light-outline-variant"
                >
                  <div className="w-16 h-20 rounded-sm overflow-hidden bg-light-surface-container-low shrink-0">
                    <ProductVisual
                      src={item.image}
                      alt={item.name}
                      fallbackType={item.fallbackType}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-title font-semibold text-base text-light-on-surface leading-snug">
                      {item.name}
                    </p>
                    <p className="font-label text-xs font-medium text-light-on-surface-variant mt-0.5">
                      Size {item.size} · Qty {item.quantity}
                    </p>

                    <div className="flex items-center gap-3 mt-2">
                      <div className="inline-flex items-center border border-light-outline-variant rounded-full bg-light-surface">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-6 h-6 flex items-center justify-center text-light-on-surface hover:text-light-secondary"
                        >
                          <Minus className="w-3 h-3" aria-hidden="true" />
                        </button>
                        <span className="w-5 text-center font-label text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-6 h-6 flex items-center justify-center text-light-on-surface hover:text-light-secondary"
                        >
                          <Plus className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-light-on-surface-variant hover:text-light-error transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <span className="font-label text-sm font-semibold tabular-nums text-light-on-surface shrink-0">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2 text-[15px]">
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">Subtotal</span>
                <span className="tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">
                  Shipping (Over $75)
                </span>
                {freeShipping ? (
                  <span className="text-success font-label font-semibold">
                    FREE
                  </span>
                ) : (
                  <span className="tabular-nums">${shipping.toFixed(2)}</span>
                )}
              </div>
              <div className="flex justify-between pt-3 border-t border-light-outline-variant font-title font-semibold text-xl">
                <span>Total</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors tabular-nums"
              >
                Place Order — ${total.toFixed(2)}
              </button>

              <a
                href={`https://wa.me/15552348910?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-sm font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Complete via WhatsApp</span>
              </a>
            </div>
          </aside>
        </form>
      )}
    </section>
  );
}
