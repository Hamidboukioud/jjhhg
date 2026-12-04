export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

export type LanguageCode = 'en' | 'fr' | 'ar';

export type JewelryCollectionId =
  | 'rings'
  | 'necklaces'
  | 'bracelets'
  | 'earrings'
  | 'fine-jewelry'
  | 'signature-pieces';

export type JewelryModelKind = 'ring' | 'necklace' | 'bracelet' | 'earring' | 'pendant' | 'cuff';

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'bestseller';

export type AppRoute =
  | 'home'
  | 'collections'
  | 'product'
  | 'wishlist'
  | 'account'
  | 'checkout'
  | 'admin';

export type LegalDocType = 'privacy' | 'terms' | 'shipping' | null;

export interface FinishOption {
  id: 'yellow-gold' | 'rose-gold' | 'platinum';
  label: string;
  hex: string;
  spec: string;
}

export interface ProductGalleryView {
  id: string;
  label: string;
  image: string;
  imageClass: string;
}

export interface JewelryProduct {
  id: string;
  slug: string;
  reference: string;
  name: string;
  collectionId: JewelryCollectionId;
  secondaryCollection?: JewelryCollectionId;
  categoryLabel: string;
  modelKind: JewelryModelKind;
  priceUSD: number;
  shortDescription: string;
  fullDescription: string;
  craftsmanshipNotes: string;
  materials: string[];
  dimensions: string;
  sizes: string[];
  finishes: FinishOption[];
  stockCount: number;
  isNew?: boolean;
  isBestseller?: boolean;
  featuredRank: number;
  image: string;
  cardImageClass: string;
  gallery: ProductGalleryView[];
}

export interface JewelryCollection {
  id: JewelryCollectionId;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageClass: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  reference: string;
  image: string;
  priceUSD: number;
  size: string;
  finishId: FinishOption['id'];
  finishLabel: string;
  finishHex: string;
  quantity: number;
}

export interface CountryDeliveryConfig {
  code: string;
  name: string;
  defaultCurrency: CurrencyCode;
  taxRate: number;
  standardShippingUSD: number;
  freeShippingThresholdUSD: number;
  estimatedDays: string;
}

export type OrderStatus =
  | 'Confirmed (Demo)'
  | 'Atelier Review (Demo)'
  | 'Prepared for Dispatch'
  | 'Delivered';

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  paymentMethod: 'stripe' | 'paypal';
  currency: CurrencyCode;
  subtotalUSD: number;
  discountUSD: number;
  shippingUSD: number;
  taxUSD: number;
  totalUSD: number;
  items: CartItem[];
  customer: {
    fullName: string;
    email: string;
    phone: string;
    country: string;
    city: string;
    address: string;
    postalCode: string;
  };
}

export interface ClientProfile {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  address: string;
  postalCode: string;
  preferredSize: string;
}
