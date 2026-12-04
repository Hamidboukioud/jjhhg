import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS as DEFAULT_PRODUCTS } from '../data/products';
import { TRANSLATIONS, type TranslationSchema } from '../data/i18n';
import {
  COUNTRIES,
  PROMO_CODES as DEFAULT_PROMO_CODES,
  calculateTotals,
  createDemoOrder,
} from '../services/checkoutService';
import type {
  AppRoute,
  CartItem,
  ClientProfile,
  CurrencyCode,
  FinishOption,
  JewelryCollectionId,
  JewelryProduct,
  LanguageCode,
  LegalDocType,
  OrderRecord,
  OrderStatus,
  SortOption,
} from '../types/jewelry';

const STORAGE_KEYS = {
  CART: 'aur_store_cart_v1',
  WISHLIST: 'aur_store_wishlist_v1',
  CURRENCY: 'aur_store_currency_v1',
  LANGUAGE: 'aur_store_language_v1',
  COUNTRY: 'aur_store_country_v1',
  ORDERS: 'aur_store_orders_v1',
  PROFILE: 'aur_store_profile_v1',
  PRODUCTS: 'aur_store_products_v1',
  PROMOS: 'aur_store_promos_v1',
};

const DEFAULT_PROFILE: ClientProfile = {
  fullName: '',
  email: '',
  phone: '',
  country: 'US',
  city: '',
  address: '',
  postalCode: '',
  preferredSize: '52',
};

interface StoreContextValue {
  route: AppRoute;
  products: JewelryProduct[];
  activeProduct: JewelryProduct;
  selectedCollectionFilter: JewelryCollectionId | 'all';
  sortBy: SortOption;
  currency: CurrencyCode;
  language: LanguageCode;
  countryCode: string;
  t: TranslationSchema;
  cart: CartItem[];
  wishlistIds: string[];
  orders: OrderRecord[];
  profile: ClientProfile;
  promoCode: string | null;
  promoCodesMap: Record<string, number>;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  legalDoc: LegalDocType;
  totals: ReturnType<typeof calculateTotals>;
  cartItemCount: number;
  setRoute: (route: AppRoute) => void;
  navigateToProduct: (productId: string) => void;
  navigateToCollection: (collectionId: JewelryCollectionId | 'all') => void;
  scrollToSection: (sectionId: string) => void;
  setSortBy: (sort: SortOption) => void;
  setCurrency: (currency: CurrencyCode) => void;
  setLanguage: (lang: LanguageCode) => void;
  setCountryCode: (code: string) => void;
  addToCart: (product: JewelryProduct, options?: { size?: string; finish?: FinishOption; quantity?: number }) => void;
  updateCartQuantity: (cartItemId: string, delta: number) => void;
  removeCartItem: (cartItemId: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setLegalDoc: (doc: LegalDocType) => void;
  updateProfile: (profile: ClientProfile) => void;
  submitDemoOrder: (paymentMethod: 'stripe' | 'paypal', customer: OrderRecord['customer']) => OrderRecord;
  // Admin actions
  addCatalogProduct: (product: JewelryProduct) => void;
  updateCatalogProduct: (id: string, patch: Partial<JewelryProduct>) => void;
  deleteCatalogProduct: (id: string) => void;
  resetCatalogToDefaults: () => void;
  updateOrderStatus: (orderNumber: string, status: OrderStatus) => void;
  upsertPromoCode: (code: string, rate: number) => void;
  deletePromoCodeEntry: (code: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRouteState] = useState<AppRoute>('home');
  const [products, setProducts] = useState<JewelryProduct[]>(() =>
    safeReadStorage<JewelryProduct[]>(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS)
  );
  const [promoCodesMap, setPromoCodesMap] = useState<Record<string, number>>(() =>
    safeReadStorage<Record<string, number>>(STORAGE_KEYS.PROMOS, DEFAULT_PROMO_CODES)
  );

  const [activeProductId, setActiveProductId] = useState<string>(DEFAULT_PRODUCTS[0].id);
  const [selectedCollectionFilter, setSelectedCollectionFilter] = useState<JewelryCollectionId | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    safeReadStorage<CurrencyCode>(STORAGE_KEYS.CURRENCY, 'USD')
  );
  const [language, setLanguage] = useState<LanguageCode>(() =>
    safeReadStorage<LanguageCode>(STORAGE_KEYS.LANGUAGE, 'en')
  );
  const [countryCode, setCountryCodeState] = useState<string>(() =>
    safeReadStorage<string>(STORAGE_KEYS.COUNTRY, 'US')
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    safeReadStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    safeReadStorage<string[]>(STORAGE_KEYS.WISHLIST, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    safeReadStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, [])
  );
  const [profile, setProfile] = useState<ClientProfile>(() =>
    safeReadStorage<ClientProfile>(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE)
  );

  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.PROMOS, JSON.stringify(promoCodesMap));
  }, [promoCodesMap]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.CURRENCY, JSON.stringify(currency));
  }, [currency]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.LANGUAGE, JSON.stringify(language));
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.COUNTRY, JSON.stringify(countryCode));
  }, [countryCode]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  }, [profile]);

  const setRoute = useCallback((nextRoute: AppRoute) => {
    setRouteState(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToProduct = useCallback((productId: string) => {
    setActiveProductId(productId);
    setRouteState('product');
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToCollection = useCallback((collectionId: JewelryCollectionId | 'all') => {
    setSelectedCollectionFilter(collectionId);
    setRouteState('home');
    setSearchOpen(false);
    window.setTimeout(() => {
      const target = document.getElementById('jewelry-catalog');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    setRouteState('home');
    window.setTimeout(() => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const setCountryCode = useCallback((code: string) => {
    setCountryCodeState(code);
    const match = COUNTRIES.find((c) => c.code === code);
    if (match) {
      setCurrency(match.defaultCurrency);
    }
  }, []);

  const addToCart = useCallback(
    (
      product: JewelryProduct,
      options?: { size?: string; finish?: FinishOption; quantity?: number }
    ) => {
      const chosenSize = options?.size ?? product.sizes[0] ?? 'One Size';
      const chosenFinish = options?.finish ?? product.finishes[0];
      const qty = Math.max(1, options?.quantity ?? 1);
      const itemId = `${product.id}__${chosenSize}__${chosenFinish.id}`;

      setCart((prev) => {
        const existing = prev.find((i) => i.id === itemId);
        if (existing) {
          return prev.map((i) =>
            i.id === itemId ? { ...i, quantity: Math.min(10, i.quantity + qty) } : i
          );
        }
        return [
          ...prev,
          {
            id: itemId,
            productId: product.id,
            name: product.name,
            reference: product.reference,
            image: product.image,
            priceUSD: product.priceUSD,
            size: chosenSize,
            finishId: chosenFinish.id,
            finishLabel: chosenFinish.label,
            finishHex: chosenFinish.hex,
            quantity: qty,
          },
        ];
      });
      setCartOpen(true);
    },
    []
  );

  const updateCartQuantity = useCallback((cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === cartItemId
            ? { ...item, quantity: Math.max(0, Math.min(10, item.quantity + delta)) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeCartItem = useCallback((cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const applyPromoCode = useCallback(
    (raw: string): boolean => {
      const clean = raw.trim().toUpperCase();
      if (promoCodesMap[clean]) {
        setPromoCode(clean);
        return true;
      }
      return false;
    },
    [promoCodesMap]
  );

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const updateProfile = useCallback((nextProfile: ClientProfile) => {
    setProfile(nextProfile);
  }, []);

  const submitDemoOrder = useCallback(
    (paymentMethod: 'stripe' | 'paypal', customer: OrderRecord['customer']) => {
      const order = createDemoOrder({
        items: cart,
        countryCode,
        promoCode,
        promoMap: promoCodesMap,
        currency,
        paymentMethod,
        customer,
      });
      setOrders((prev) => [order, ...prev]);
      setProfile((prev) => ({
        ...prev,
        ...customer,
      }));
      setCart([]);
      setPromoCode(null);
      return order;
    },
    [cart, countryCode, currency, promoCode, promoCodesMap]
  );

  // Admin CRUD actions
  const addCatalogProduct = useCallback((product: JewelryProduct) => {
    setProducts((prev) => [product, ...prev]);
  }, []);

  const updateCatalogProduct = useCallback((id: string, patch: Partial<JewelryProduct>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }, []);

  const deleteCatalogProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setWishlistIds((prev) => prev.filter((w) => w !== id));
  }, []);

  const resetCatalogToDefaults = useCallback(() => {
    setProducts(DEFAULT_PRODUCTS);
    setPromoCodesMap(DEFAULT_PROMO_CODES);
  }, []);

  const updateOrderStatus = useCallback((orderNumber: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderNumber === orderNumber ? { ...o, status } : o))
    );
  }, []);

  const upsertPromoCode = useCallback((code: string, rate: number) => {
    const clean = code.trim().toUpperCase();
    if (!clean) return;
    setPromoCodesMap((prev) => ({
      ...prev,
      [clean]: Math.max(0.01, Math.min(0.8, rate)),
    }));
  }, []);

  const deletePromoCodeEntry = useCallback((code: string) => {
    setPromoCodesMap((prev) => {
      const copy = { ...prev };
      delete copy[code];
      return copy;
    });
  }, []);

  const activeProduct = useMemo(
    () => products.find((p) => p.id === activeProductId) ?? products[0] ?? DEFAULT_PRODUCTS[0],
    [products, activeProductId]
  );

  const totals = useMemo(
    () => calculateTotals(cart, countryCode, promoCode, promoCodesMap),
    [cart, countryCode, promoCode, promoCodesMap]
  );

  const cartItemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const t = TRANSLATIONS[language];

  const value: StoreContextValue = {
    route,
    products,
    activeProduct,
    selectedCollectionFilter,
    sortBy,
    currency,
    language,
    countryCode,
    t,
    cart,
    wishlistIds,
    orders,
    profile,
    promoCode,
    promoCodesMap,
    isCartOpen,
    isSearchOpen,
    legalDoc,
    totals,
    cartItemCount,
    setRoute,
    navigateToProduct,
    navigateToCollection,
    scrollToSection,
    setSortBy,
    setCurrency,
    setLanguage,
    setCountryCode,
    addToCart,
    updateCartQuantity,
    removeCartItem,
    clearCart,
    applyPromoCode,
    removePromoCode,
    toggleWishlist,
    isWishlisted,
    setCartOpen,
    setSearchOpen,
    setLegalDoc,
    updateProfile,
    submitDemoOrder,
    addCatalogProduct,
    updateCatalogProduct,
    deleteCatalogProduct,
    resetCatalogToDefaults,
    updateOrderStatus,
    upsertPromoCode,
    deletePromoCodeEntry,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
