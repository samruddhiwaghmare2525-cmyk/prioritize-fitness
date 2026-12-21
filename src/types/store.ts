export type CategoryId = 'all' | 'compression' | 'tops' | 'shorts' | 'socks';

export type CatalogueFilter =
  | 'all'
  | 'women'
  | 'men'
  | 'compression'
  | 'track'
  | 'studio'
  | 'accessories';

export type PageRoute =
  | 'landing'
  | 'home'
  | 'shop'
  | 'compression'
  | 'product'
  | 'inquiry'
  | 'lookbook'
  | 'blog'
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

export interface OutfitHotspot {
  x: number; // percentage from left (0-100)
  y: number; // percentage from top (0-100)
  label: string;
  objectPosition: string; // CSS object-position to focus this person in pop-up
}

export interface OutfitLook {
  id: string;
  code: string;
  name: string;
  tagline: string;
  category: 'Women' | 'Men' | 'Compression' | 'Track' | 'Studio';
  collections: Exclude<CatalogueFilter, 'all'>[];
  image: string;
  imageAlt: string;
  objectPosition?: string;
  hotspot?: OutfitHotspot;
  sourceGroup: 'featured' | 'collage';
  colorLabel: string;
  colorways: ColorwayOption[];
  sizes: string[];
  fitNote: string;
  fabricType: string;
  fabricWeight: string;
  features: string[];
  accentBg: string; // tailwind bg or gradient class for playful pop
  accentText: string;
  heroSlot?: boolean;
}

export interface InquiryItem {
  key: string;
  outfitId: string;
  name: string;
  tagline: string;
  image: string;
  objectPosition?: string;
  selectedColor: string;
  selectedColorHex: string;
  selectedSize: string;
  availableSizes: string[];
  fabricType: string;
}

export interface InquiryRecord {
  id: string;
  createdAt: string;
  status: 'Received' | 'Reviewing' | 'Replied';
  customerName: string;
  contactInfo: string;
  phone: string;
  city: string;
  inquiryType: string;
  notes: string;
  items: InquiryItem[];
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

export interface OrderRecord {
  id: string;
  createdAt: string;
  status: 'Confirmed' | 'Preparing Shipment' | 'In Transit' | 'Delivered';
  paymentMethod: 'whatsapp' | 'inquiry';
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  items: {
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
  }[];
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

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  subHeading?: string;
  subParagraph?: string;
  pullQuote?: string;
  bullets?: string[];
}

export interface ExternalReference {
  label: string;
  url: string;
  source: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  searchIntent: 'Informational' | 'Commercial' | 'Transactional' | 'Navigational';
  intentSummary: string;
  targetKeywords: string[];
  issue: string;
  category: string;
  title: string;
  subtitle: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  objectPosition?: string;
  secondaryImage: string;
  secondaryAlt: string;
  accentBg: string;
  accentText: string;
  relatedOutfitIds: string[];
  intro: string;
  priceNote: string;
  sections: BlogSection[];
  keyTakeaways: string[];
  externalLinks: ExternalReference[];
}
