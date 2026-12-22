import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { BlogView } from './components/BlogView';
import { CatalogueView } from './components/CatalogueView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import {
  ContactSupportView,
  DeliveryChargesView,
  FaqView,
  LegalView,
  ReturnsView,
  ShippingTrackingView,
  StoryView,
} from './components/InfoViews';
import { InquiryView } from './components/InquiryView';
import { LandingView } from './components/LandingView';
import { LogoSplashIntro } from './components/LogoSplashIntro';
import { LookbookView } from './components/LookbookView';
import { OutfitModal } from './components/OutfitModal';
import { ProductDetailView } from './components/ProductDetailView';
import { SizeGuideView } from './components/SizeGuideView';
import { BLOG_ARTICLES } from './data/blog';
import {
  INITIAL_INQUIRY_ITEMS,
  OUTFIT_LOOKS,
  PRODUCTS,
  SAMPLE_ORDERS,
} from './data/catalog';
import {
  applyRouteSeo,
  getPathForRoute,
  resolveRouteFromPath,
} from './utils/seo';
import type {
  CatalogueFilter,
  InquiryItem,
  InquiryRecord,
  OrderRecord,
  OutfitLook,
  PageRoute,
  Product,
} from './types/store';

const INQUIRY_ITEMS_STORAGE_KEY = 'prioritize_inquiry_items_v2';
const INQUIRIES_STORAGE_KEY = 'prioritize_inquiries_v1';
const ORDERS_STORAGE_KEY = 'prioritize_orders_v2';

function loadStoredInquiryItems(): InquiryItem[] {
  try {
    const raw = window.localStorage.getItem(INQUIRY_ITEMS_STORAGE_KEY);
    if (!raw) return INITIAL_INQUIRY_ITEMS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_INQUIRY_ITEMS;
  } catch {
    return INITIAL_INQUIRY_ITEMS;
  }
}

function loadStoredInquiries(): InquiryRecord[] {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStoredOrders(): OrderRecord[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return SAMPLE_ORDERS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SAMPLE_ORDERS;
  } catch {
    return SAMPLE_ORDERS;
  }
}

export default function App() {
  const initialLocation =
    typeof window !== 'undefined'
      ? resolveRouteFromPath(window.location.pathname, BLOG_ARTICLES)
      : { route: 'home' as PageRoute, articleId: null };

  const [route, setRoute] = useState<PageRoute>(initialLocation.route);
  const [showSplash, setShowSplash] = useState<boolean>(
    initialLocation.route === 'home'
  );
  const [catalogFilter, setCatalogFilter] = useState<CatalogueFilter>('all');
  const [selectedProduct] = useState<Product>(PRODUCTS[0]);
  const [activeOutfit, setActiveOutfit] = useState<OutfitLook | null>(null);
  const [activeArticleId, setActiveArticleId] = useState<string | null>(
    initialLocation.articleId
  );
  const [inquiryItems, setInquiryItems] = useState<InquiryItem[]>(loadStoredInquiryItems);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(loadStoredInquiries);
  const [orders] = useState<OrderRecord[]>(loadStoredOrders);
  const [trackingQuery, setTrackingQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        INQUIRY_ITEMS_STORAGE_KEY,
        JSON.stringify(inquiryItems)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [inquiryItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        INQUIRIES_STORAGE_KEY,
        JSON.stringify(inquiries)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [inquiries]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Keep <title>, meta description, canonical tag, OG/Twitter tags & JSON-LD synced
  useEffect(() => {
    const activeArticle =
      route === 'blog' && activeArticleId
        ? BLOG_ARTICLES.find((a) => a.id === activeArticleId) || null
        : null;
    applyRouteSeo(route, activeArticle);
  }, [route, activeArticleId]);

  // Listen to browser back/forward buttons for clean URL routing
  useEffect(() => {
    const onPopState = () => {
      const next = resolveRouteFromPath(window.location.pathname, BLOG_ARTICLES);
      setRoute(next.route);
      setActiveArticleId(next.articleId);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const pushCleanUrl = (nextRoute: PageRoute, articleSlug?: string | null) => {
    const path = getPathForRoute(nextRoute, articleSlug);
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
  };

  const handleNavigate = (nextRoute: PageRoute, filter?: CatalogueFilter) => {
    setRoute(nextRoute);
    if (filter) {
      setCatalogFilter(filter);
    } else if (nextRoute === 'compression') {
      setCatalogFilter('compression');
    } else if (nextRoute === 'shop') {
      setCatalogFilter('all');
    }
    if (nextRoute !== 'shipping') {
      setTrackingQuery('');
    }
    if (nextRoute !== 'blog') {
      setActiveArticleId(null);
    }
    pushCleanUrl(nextRoute, null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArticle = (articleId: string) => {
    const match = BLOG_ARTICLES.find((a) => a.id === articleId);
    setActiveArticleId(articleId);
    setRoute('blog');
    pushCleanUrl('blog', match?.slug || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddOutfitToInquiry = (
    outfit: OutfitLook,
    colorName: string,
    colorHex: string,
    size: string
  ) => {
    const key = `${outfit.id}::${colorName}::${size}`;
    setInquiryItems((prev) => {
      if (prev.some((item) => item.key === key)) return prev;
      return [
        {
          key,
          outfitId: outfit.id,
          name: outfit.name,
          tagline: outfit.tagline,
          image: outfit.image,
          objectPosition: outfit.hotspot?.objectPosition || outfit.objectPosition,
          selectedColor: colorName,
          selectedColorHex: colorHex,
          selectedSize: size,
          availableSizes: outfit.sizes,
          fabricType: outfit.fabricType,
        },
        ...prev,
      ];
    });
    setToast(`Saved ${outfit.name} (${colorName}, ${size}) to inquiry list`);
  };

  const handleInquireNow = (
    outfit: OutfitLook,
    colorName: string,
    colorHex: string,
    size: string
  ) => {
    handleAddOutfitToInquiry(outfit, colorName, colorHex, size);
    setActiveOutfit(null);
    handleNavigate('inquiry');
  };

  const handleRemoveInquiryItem = (key: string) => {
    setInquiryItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleUpdateInquirySize = (key: string, size: string) => {
    setInquiryItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, selectedSize: size } : item))
    );
  };

  const handleSubmitInquiry = (record: InquiryRecord) => {
    setInquiries((prev) => [record, ...prev]);
    setInquiryItems([]);
    setToast(`Inquiry ${record.id} submitted!`);
  };

  const handleLegacyAddToInquiry = (
    product: Product,
    size: string,
    colorway: string
  ) => {
    const matched = OUTFIT_LOOKS.find((l) => l.id === product.id) || OUTFIT_LOOKS[0];
    const colorObj =
      matched.colorways.find((c) => c.name === colorway) || matched.colorways[0];
    handleAddOutfitToInquiry(matched, colorObj.name, colorObj.hex, size);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      {showSplash && (
        <LogoSplashIntro onComplete={() => setShowSplash(false)} />
      )}

      <Header
        currentRoute={route}
        inquiryCount={inquiryItems.length}
        onNavigate={handleNavigate}
        onOpenInquiry={() => handleNavigate('inquiry')}
      />

      <main id="top" className="flex-1">
        {route === 'landing' && (
          <LandingView onNavigate={handleNavigate} />
        )}

        {route === 'home' && (
          <HomeView
            onSelectOutfit={setActiveOutfit}
            onNavigate={handleNavigate}
            onOpenArticle={handleOpenArticle}
          />
        )}

        {route === 'shop' && (
          <CatalogueView
            key={`shop-${catalogFilter}`}
            initialFilter={catalogFilter}
            onSelectOutfit={setActiveOutfit}
          />
        )}

        {route === 'compression' && (
          <CatalogueView
            key="compression-only"
            initialFilter="compression"
            onSelectOutfit={setActiveOutfit}
          />
        )}

        {route === 'product' && (
          <ProductDetailView
            product={selectedProduct}
            onAddToBag={(product, size, colorway) =>
              handleLegacyAddToInquiry(product, size, colorway)
            }
            onOpenBag={() => handleNavigate('inquiry')}
            onNavigate={handleNavigate}
          />
        )}

        {route === 'inquiry' && (
          <InquiryView
            items={inquiryItems}
            onRemoveItem={handleRemoveInquiryItem}
            onUpdateSize={handleUpdateInquirySize}
            onSubmitInquiry={handleSubmitInquiry}
            onNavigate={handleNavigate}
          />
        )}

        {route === 'lookbook' && (
          <LookbookView
            onSelectOutfit={setActiveOutfit}
            onNavigate={handleNavigate}
          />
        )}

        {route === 'blog' && (
          <BlogView
            initialArticleId={activeArticleId}
            onSelectOutfit={setActiveOutfit}
            onNavigate={handleNavigate}
            onClearInitialArticle={() => {
              setActiveArticleId(null);
              pushCleanUrl('blog', null);
            }}
          />
        )}

        {route === 'size-guide' && (
          <SizeGuideView onNavigate={handleNavigate} />
        )}

        {route === 'story' && <StoryView />}

        {route === 'shipping' && (
          <ShippingTrackingView
            key={trackingQuery || 'default'}
            orders={orders}
            initialQuery={trackingQuery}
          />
        )}

        {route === 'delivery-charges' && <DeliveryChargesView />}

        {route === 'returns' && <ReturnsView />}

        {route === 'faq' && <FaqView />}

        {route === 'contact' && <ContactSupportView />}

        {route === 'privacy' && <LegalView type="privacy" />}

        {route === 'terms' && <LegalView type="terms" />}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenInquiry={() => handleNavigate('inquiry')}
      />

      {/* Interactive Outfit Inspector Pop-up */}
      <OutfitModal
        outfit={activeOutfit}
        onClose={() => setActiveOutfit(null)}
        onAddToInquiry={handleAddOutfitToInquiry}
        onInquireNow={handleInquireNow}
      />

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 pl-4 pr-3 py-2.5 rounded-full bg-wine-core text-white shadow-2xl border border-sun-pop/40 font-label text-xs font-bold"
        >
          <Check className="w-4 h-4 text-sun-pop shrink-0" aria-hidden="true" />
          <span className="max-w-[260px] truncate">{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              handleNavigate('inquiry');
            }}
            className="ml-1 px-3 py-1 rounded-full bg-sun-pop text-wine-core font-extrabold hover:bg-white transition-colors whitespace-nowrap"
          >
            View Inquiry
          </button>
        </div>
      )}
    </div>
  );
}
