import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CheckoutView } from './components/CheckoutView';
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
import { LookbookView } from './components/LookbookView';
import { LandingView } from './components/LandingView';
import { ProductDetailView } from './components/ProductDetailView';
import { SizeGuideView } from './components/SizeGuideView';
import { INITIAL_CART_ITEMS, PRODUCTS, SAMPLE_ORDERS } from './data/catalog';
import type { CatalogueFilter, CartItem, OrderRecord, PageRoute, Product } from './types/store';

const CART_STORAGE_KEY = 'prioritize_cart_v2';
const ORDERS_STORAGE_KEY = 'prioritize_orders_v2';

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return INITIAL_CART_ITEMS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_CART_ITEMS;
  } catch {
    return INITIAL_CART_ITEMS;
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
  const [route, setRoute] = useState<PageRoute>('landing');
  const [catalogFilter, setCatalogFilter] = useState<CatalogueFilter>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[1]);
  const [cart, setCart] = useState<CartItem[]>(loadStoredCart);
  const [orders, setOrders] = useState<OrderRecord[]>(loadStoredOrders);
  const [trackingQuery, setTrackingQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setRoute('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToBag = (
    product: Product,
    size: string,
    colorway: string,
    quantity: number
  ) => {
    const key = `${product.id}::${colorway}::${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          subtitle: product.subtitle,
          price: product.price,
          image: product.image,
          fallbackType: product.fallbackType,
          size,
          colorway,
          quantity,
        },
      ];
    });
    setToast(`Added ${product.name} (${size}) to bag`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const handleTrackOrder = (orderId: string) => {
    setTrackingQuery(orderId);
    setRoute('shipping');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        currentRoute={route}
        bagCount={bagCount}
        onNavigate={handleNavigate}
        onOpenBag={() => handleNavigate('checkout')}
      />

      <main id="top" className="flex-1">
        {route === 'landing' && (
          <LandingView onNavigate={handleNavigate} />
        )}

        {route === 'home' && (
          <HomeView
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
          />
        )}

        {route === 'shop' && (
          <CatalogueView
            key={`shop-${catalogFilter}`}
            initialFilter={catalogFilter}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {route === 'compression' && (
          <CatalogueView
            key="compression-only"
            initialFilter="compression"
            onSelectProduct={handleSelectProduct}
          />
        )}

        {route === 'product' && (
          <ProductDetailView
            product={selectedProduct}
            onAddToBag={handleAddToBag}
            onOpenBag={() => handleNavigate('checkout')}
            onNavigate={handleNavigate}
          />
        )}

        {route === 'checkout' && (
          <CheckoutView
            items={cart}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemove}
            onPlaceOrder={handlePlaceOrder}
            onTrackOrder={handleTrackOrder}
            onNavigate={handleNavigate}
          />
        )}

        {route === 'lookbook' && (
          <LookbookView
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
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
        onOpenBag={() => handleNavigate('checkout')}
      />

      {/* Non-intrusive add-to-bag toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-light-primary text-light-on-primary shadow-lg flex items-center gap-2 font-label text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
        >
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              handleNavigate('checkout');
            }}
            className="ml-2 underline underline-offset-2 text-amber-drop"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
