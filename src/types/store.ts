export type CategoryId = 'all' | 'compression' | 'tops' | 'shorts' | 'socks';

export type CatalogueFilter = 'all' | 'men' | 'women' | 'compression' | 'accessories';

export type PageRoute =
  | 'landing'
  | 'home'
  | 'shop'
  | 'compression'
  | 'product'
  | 'checkout'
  | 'lookbook'
  | 'size-guide'
  | 'story'
  | 'shipping'
  | 'delivery-charges'
  | 'returns'
  | 'faq'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface ColorwayOption {
  id: string;
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  collections: Exclude<CatalogueFilter, 'all'>[];
  catalogueBadge: string;
  catalogueBadgeVariant: 'light' | 'amber' | 'forest' | 'blush' | 'lime';
  sizeSummary: string;
  price: number;
  image: string;
  gallery: { src: string; alt: string }[];
  imageAlt: string;
  fallbackType: 'socks' | 'runner' | 'apparel';
  badge?: string;
  badgeVariant?: 'light' | 'amber' | 'forest' | 'lime';
  dropTag: string;
  fit: string;
  fabric: string;
  description: string;
  details: string[];
  care: string[];
  sizes: string[];
  colorways: ColorwayOption[];
  inStock: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  fallbackType: Product['fallbackType'];
  size: string;
  colorway: string;
  quantity: number;
}

export type PaymentMethod = 'card' | 'cod' | 'whatsapp';

export interface OrderRecord {
  id: string;
  createdAt: string;
  status: 'Confirmed' | 'Preparing Shipment' | 'In Transit' | 'Delivered';
  paymentMethod: PaymentMethod;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  estimatedDelivery: string;
}

export interface FeaturedDrop {
  id: string;
  label: string;
  labelStyle: 'amber' | 'forest' | 'blush';
  title: string;
  subtitle: string;
  filter: CategoryId;
}

export interface FaqItem {
  id: string;
  category: 'Orders' | 'Sizing' | 'Shipping' | 'Returns';
  question: string;
  answer: string;
}
