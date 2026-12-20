import { useEffect, useState } from 'react';
import { Check, MessageCircle, Ruler } from 'lucide-react';
import type { CatalogueFilter, PageRoute, Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface ProductDetailViewProps {
  product: Product;
  onAddToBag: (
    product: Product,
    size: string,
    colorway: string,
    quantity: number
  ) => void;
  onOpenBag: () => void;
  onNavigate: (route: PageRoute, filter?: CatalogueFilter) => void;
}

const BADGE_CLASSES: Record<Product['catalogueBadgeVariant'], string> = {
  amber: 'bg-amber-drop text-light-on-surface',
  light: 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant',
  forest: 'bg-forest-track text-light-on-tertiary',
  blush: 'bg-blush-movement text-light-on-surface',
  lime: 'bg-lime-track text-light-on-surface',
};

export function ProductDetailView({
  product,
  onAddToBag,
  onOpenBag,
  onNavigate,
}: ProductDetailViewProps) {
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes('M') ? 'M' : product.sizes[0] || 'M'
  );
  const [selectedColorway, setSelectedColorway] = useState(
    product.colorways[0]?.name || 'Default'
  );
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedSize(
      product.sizes.includes('M') ? 'M' : product.sizes[0] || 'M'
    );
    setSelectedColorway(product.colorways[0]?.name || 'Default');
    setAddedFeedback(false);
  }, [product]);

  const handleAddToBag = () => {
    onAddToBag(product, selectedSize, selectedColorway, 1);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
    onOpenBag();
  };

  const breadcrumbCategory =
    product.collections.includes('compression')
      ? { label: 'Compression', filter: 'compression' as CatalogueFilter }
      : product.collections.includes('accessories')
      ? { label: 'Accessories & Footwear', filter: 'accessories' as CatalogueFilter }
      : { label: product.categoryLabel, filter: 'all' as CatalogueFilter };

  const whatsappText = encodeURIComponent(
    `Hi Prioritize! I'd like to order:\n• ${product.name} (${product.sku})\n• Color: ${selectedColorway}\n• Size: ${selectedSize}\n• Price: $${product.price.toFixed(2)}`
  );

  return (
    <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 mb-8 font-label text-xs font-medium uppercase tracking-wider text-light-on-surface-variant"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="hover:text-light-on-surface transition-colors"
        >
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate('shop', breadcrumbCategory.filter)}
          className="hover:text-light-on-surface transition-colors"
        >
          {breadcrumbCategory.label}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-light-on-surface">{product.name}</span>
      </nav>

      {/* Product Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Multi-image editorial gallery */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {product.gallery.map((media, idx) => (
            <div
              key={`${product.id}-img-${idx}`}
              className={`${
                idx === 0 ? 'sm:col-span-2' : ''
              } aspect-[4/5] rounded-lg overflow-hidden bg-light-surface-container-low border border-light-outline-variant`}
            >
              <ProductVisual
                src={media.src}
                alt={media.alt}
                fallbackType={product.fallbackType}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Sticky Product Info & Buy Box */}
        <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`px-2.5 py-1 rounded-sm font-label text-[11px] font-semibold uppercase tracking-wider ${
                  BADGE_CLASSES[product.catalogueBadgeVariant]
                }`}
              >
                {product.catalogueBadge}
              </span>
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-light-on-surface-variant">
                SKU: {product.sku}
              </span>
            </div>

            <h1 className="font-headline font-bold text-3xl sm:text-4xl leading-tight tracking-tight text-light-on-surface">
              {product.name}
            </h1>

            <p className="font-title font-semibold text-xl text-light-on-surface tabular-nums">
              ${product.price.toFixed(2)}
            </p>

            <p className="font-body text-[15px] text-light-on-surface-variant leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Colorway selector */}
          {product.colorways.length > 1 && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-light-on-surface">
                  Colorway
                </span>
                <span className="font-body text-xs text-light-on-surface-variant">
                  {selectedColorway}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.colorways.map((color) => {
                  const active = color.name === selectedColorway;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedColorway(color.name)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border font-label text-xs font-semibold transition-colors ${
                        active
                          ? 'border-light-primary bg-light-surface-container text-light-on-surface'
                          : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-light-outline-variant"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selector */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-light-on-surface">
                Select Size
              </span>
              <button
                type="button"
                onClick={() => onNavigate('size-guide')}
                className="inline-flex items-center gap-1 font-label text-xs font-medium uppercase tracking-wider text-light-secondary underline underline-offset-2 hover:text-light-primary transition-colors"
              >
                <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Size &amp; Fit Guide</span>
              </button>
            </div>
            <div
              className={`grid gap-2 ${
                product.sizes.length === 2
                  ? 'grid-cols-2'
                  : product.sizes.length === 4
                  ? 'grid-cols-4'
                  : product.sizes.length === 6
                  ? 'grid-cols-3 sm:grid-cols-6'
                  : 'grid-cols-5'
              }`}
              role="group"
              aria-label="Select size"
            >
              {product.sizes.map((size) => {
                const active = size === selectedSize;
                return (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 px-2 rounded-sm border font-label text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleAddToBag}
              className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-semibold uppercase tracking-wider hover:bg-light-primary-container transition-colors"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span className="tabular-nums">
                  Add to Bag — ${product.price.toFixed(2)}
                </span>
              )}
            </button>

            <a
              href={`https://wa.me/15552348910?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-sm font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order via WhatsApp / DM</span>
            </a>
          </div>

          {/* Delivery & Policy Highlights */}
          <div className="p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-body text-[13px] text-light-on-surface">
                Free standard shipping over $75
              </span>
              <button
                type="button"
                onClick={() => onNavigate('delivery-charges')}
                className="font-label text-xs font-medium uppercase tracking-wider text-light-secondary underline underline-offset-2 hover:text-light-primary shrink-0"
              >
                Rates
              </button>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-body text-[13px] text-light-on-surface">
                14-day unworn size exchanges
              </span>
              <button
                type="button"
                onClick={() => onNavigate('returns')}
                className="font-label text-xs font-medium uppercase tracking-wider text-light-secondary underline underline-offset-2 hover:text-light-primary shrink-0"
              >
                Policy
              </button>
            </div>
          </div>

          {/* Fabric & Care Specs */}
          <div className="border-t border-light-outline-variant pt-5 flex flex-col gap-2.5">
            <h2 className="font-title font-semibold text-base text-light-on-surface">
              Fabric &amp; Care
            </h2>
            <ul className="flex flex-col gap-1.5 font-body text-[13px] text-light-on-surface-variant leading-relaxed">
              <li>{product.fabric}</li>
              {product.details.slice(0, 2).map((item) => (
                <li key={item}>{item}</li>
              ))}
              {product.care[0] && <li>{product.care[0]}</li>}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
