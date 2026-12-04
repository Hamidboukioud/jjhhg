import type {
  CartItem,
  CountryDeliveryConfig,
  CurrencyCode,
  LanguageCode,
  OrderRecord,
} from '../types/jewelry';

export const CURRENCY_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
};

export const COUNTRIES: CountryDeliveryConfig[] = [
  {
    code: 'US',
    name: 'United States',
    defaultCurrency: 'USD',
    taxRate: 0.08,
    standardShippingUSD: 45,
    freeShippingThresholdUSD: 3500,
    estimatedDays: '2–4 business days',
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    defaultCurrency: 'GBP',
    taxRate: 0.2,
    standardShippingUSD: 55,
    freeShippingThresholdUSD: 4000,
    estimatedDays: '2–4 business days',
  },
  {
    code: 'FR',
    name: 'France',
    defaultCurrency: 'EUR',
    taxRate: 0.2,
    standardShippingUSD: 40,
    freeShippingThresholdUSD: 3500,
    estimatedDays: '1–3 business days',
  },
  {
    code: 'CH',
    name: 'Switzerland',
    defaultCurrency: 'EUR',
    taxRate: 0.081,
    standardShippingUSD: 45,
    freeShippingThresholdUSD: 3500,
    estimatedDays: '1–3 business days',
  },
  {
    code: 'DE',
    name: 'Germany',
    defaultCurrency: 'EUR',
    taxRate: 0.19,
    standardShippingUSD: 45,
    freeShippingThresholdUSD: 3500,
    estimatedDays: '2–4 business days',
  },
  {
    code: 'AE',
    name: 'United Arab Emirates',
    defaultCurrency: 'USD',
    taxRate: 0.05,
    standardShippingUSD: 65,
    freeShippingThresholdUSD: 5000,
    estimatedDays: '3–5 business days',
  },
  {
    code: 'CA',
    name: 'Canada',
    defaultCurrency: 'USD',
    taxRate: 0.13,
    standardShippingUSD: 50,
    freeShippingThresholdUSD: 4000,
    estimatedDays: '2–5 business days',
  },
  {
    code: 'JP',
    name: 'Japan',
    defaultCurrency: 'USD',
    taxRate: 0.1,
    standardShippingUSD: 65,
    freeShippingThresholdUSD: 5000,
    estimatedDays: '3–5 business days',
  },
];

export const PROMO_CODES: Record<string, number> = {
  AUR10: 0.1,
  PRIVILEGE: 0.15,
};

export function convertFromUSD(amountUSD: number, currency: CurrencyCode): number {
  return amountUSD * CURRENCY_RATES[currency];
}

export function formatPrice(
  amountUSD: number,
  currency: CurrencyCode,
  language: LanguageCode = 'en'
): string {
  const locale = language === 'fr' ? 'fr-FR' : language === 'ar' ? 'ar-AE' : 'en-US';
  const converted = convertFromUSD(amountUSD, currency);
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(converted);
}

export function formatOrderDate(isoDate: string, language: LanguageCode = 'en'): string {
  const locale = language === 'fr' ? 'fr-FR' : language === 'ar' ? 'ar-AE' : 'en-US';
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(isoDate));
}

export function calculateTotals(
  items: CartItem[],
  countryCode: string,
  promoCode: string | null,
  promoMap: Record<string, number> = PROMO_CODES
) {
  const country = COUNTRIES.find((c) => c.code === countryCode) ?? COUNTRIES[0];
  const subtotalUSD = items.reduce((sum, item) => sum + item.priceUSD * item.quantity, 0);
  const discountRate = promoCode ? (promoMap[promoCode.toUpperCase()] ?? 0) : 0;
  const discountUSD = subtotalUSD * discountRate;
  const discountedSubtotal = Math.max(0, subtotalUSD - discountUSD);
  const shippingUSD =
    items.length === 0 || discountedSubtotal >= country.freeShippingThresholdUSD
      ? 0
      : country.standardShippingUSD;
  const taxUSD = discountedSubtotal * country.taxRate;
  const totalUSD = discountedSubtotal + shippingUSD + taxUSD;

  return {
    country,
    subtotalUSD,
    discountRate,
    discountUSD,
    shippingUSD,
    taxUSD,
    totalUSD,
  };
}

export function getPaymentProviderConfig() {
  const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string | undefined;
  const paypalId = import.meta.env.VITE_PAYPAL_CLIENT_ID as string | undefined;
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;

  return {
    hasStripeKey: Boolean(stripeKey && stripeKey.trim().length > 0),
    hasPayPalKey: Boolean(paypalId && paypalId.trim().length > 0),
    hasSupabaseBackend: Boolean(supabaseUrl && supabaseUrl.trim().length > 0),
  };
}

export function createDemoOrder(params: {
  items: CartItem[];
  countryCode: string;
  promoCode: string | null;
  promoMap?: Record<string, number>;
  currency: CurrencyCode;
  paymentMethod: 'stripe' | 'paypal';
  customer: OrderRecord['customer'];
}): OrderRecord {
  const totals = calculateTotals(
    params.items,
    params.countryCode,
    params.promoCode,
    params.promoMap
  );
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return {
    orderNumber: `AUR-${randomDigits}`,
    createdAt: new Date().toISOString(),
    status: 'Confirmed (Demo)',
    paymentMethod: params.paymentMethod,
    currency: params.currency,
    subtotalUSD: totals.subtotalUSD,
    discountUSD: totals.discountUSD,
    shippingUSD: totals.shippingUSD,
    taxUSD: totals.taxUSD,
    totalUSD: totals.totalUSD,
    items: [...params.items],
    customer: params.customer,
  };
}
