import {
  FALLBACK_PRODUCT_IMAGE,
  SEED_PRODUCTS,
  type GarmentBadge,
  type GarmentCategory,
  type GarmentColor,
  type ProductRecord,
} from './seed-catalog.ts';

const CATALOG_STORAGE_KEY = 'rail_catalog_v1';
const ORDERS_STORAGE_KEY = 'rail_orders_v1';
const ADMIN_AUTH_STORAGE_KEY = 'rail_admin_auth_v1';
const ADMIN_SESSION_KEY = 'rail_admin_session_v1';

export interface OrderCustomerInput {
  name: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
}

export interface OrderItemInput {
  productId?: string;
  slug: string;
  colorName: string;
  size: string;
  quantity: number;
}

export interface LocalOrderItem {
  productId: string;
  slug: string;
  name: string;
  colorName: string;
  size: string;
  quantity: number;
  unitPriceCents: number;
  lineTotalCents: number;
}

export interface LocalOrder {
  id: string;
  orderNumber: string;
  status: 'confirmed';
  customer: OrderCustomerInput;
  items: LocalOrderItem[];
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  createdAt: string;
}

function isSafeImagePath(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:image/')) return true;
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getStoredProducts(): ProductRecord[] {
  try {
    const saved = window.localStorage.getItem(CATALOG_STORAGE_KEY);
    if (!saved) return [...SEED_PRODUCTS];
    const parsed = JSON.parse(saved) as ProductRecord[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [...SEED_PRODUCTS];
    }
    const seedBySlug = new Map<string, ProductRecord>(
      SEED_PRODUCTS.map((s) => [s.slug, s])
    );
    const bySlug = new Map<string, ProductRecord>();
    for (const p of parsed) {
      const seedMatch = seedBySlug.get(p.slug);
      if (seedMatch && (p.isSeed || p.frontImage.startsWith('/images/garments/'))) {
        bySlug.set(p.slug, {
          ...p,
          frontImage: seedMatch.frontImage,
          backImage: seedMatch.backImage,
          colors: seedMatch.colors,
        });
      } else {
        const safeFront =
          p.frontImage && !p.frontImage.startsWith('/images/garments/')
            ? p.frontImage
            : FALLBACK_PRODUCT_IMAGE;
        const safeBack =
          p.backImage && !p.backImage.startsWith('/images/garments/')
            ? p.backImage
            : safeFront;
        bySlug.set(p.slug, {
          ...p,
          frontImage: safeFront,
          backImage: safeBack,
        });
      }
    }
    for (const seed of SEED_PRODUCTS) {
      if (!bySlug.has(seed.slug)) {
        bySlug.set(seed.slug, seed);
      }
    }
    return Array.from(bySlug.values()).sort((a, b) => a.position - b.position);
  } catch {
    return [...SEED_PRODUCTS];
  }
}

function saveStoredProducts(products: ProductRecord[]): void {
  try {
    window.localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(products));
  } catch {
    // Ignore storage quota errors
  }
}

export function addLocalProduct(input: {
  name: string;
  category: GarmentCategory;
  priceCents: number;
  badge: GarmentBadge;
  description: string;
  frontImage: string;
  backImage: string;
  sizes: string[];
  colors: GarmentColor[];
}): ProductRecord {
  const name = input.name.trim();
  if (!name) throw new Error('Product name is required.');
  if (!Number.isFinite(input.priceCents) || input.priceCents <= 0) {
    throw new Error('Price must be a positive number.');
  }
  if (!isSafeImagePath(input.frontImage) || !isSafeImagePath(input.backImage)) {
    throw new Error(
      'Image paths must be valid relative /images/... paths or http/https URLs.'
    );
  }

  const products = getStoredProducts();
  const baseSlug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const randHex = Math.floor(Math.random() * 0xffff)
    .toString(16)
    .padStart(4, '0');
  const maxPos = products.reduce((m, p) => Math.max(m, p.position), 0);
  const now = new Date().toISOString();

  const created: ProductRecord = {
    id: `custom-${crypto.randomUUID().slice(0, 8)}`,
    slug: `${baseSlug || 'item'}-${randHex}`,
    name,
    category: input.category,
    priceCents: input.priceCents,
    description:
      input.description.trim() ||
      'Architectural studio garment crafted in small quantities.',
    frontImage: input.frontImage.trim(),
    backImage: input.backImage.trim(),
    imageWidth: 560,
    imageHeight: input.category === 'Sneakers' ? 420 : 680,
    colors:
      input.colors.length > 0
        ? input.colors
        : [
            {
              name: 'Charcoal',
              hex: '#38342f',
              image: input.frontImage.trim(),
              backImage: input.backImage.trim(),
            },
          ],
    sizes: input.sizes.length > 0 ? input.sizes : ['S', 'M', 'L', 'XL'],
    badge: input.badge,
    position: maxPos + 1,
    isSeed: false,
    createdAt: now,
    updatedAt: now,
  };

  const next = [...products, created];
  saveStoredProducts(next);
  return created;
}

export function deleteLocalProduct(id: string): boolean {
  const products = getStoredProducts();
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) return false;
  saveStoredProducts(filtered);
  return true;
}

export function resetLocalCatalog(): ProductRecord[] {
  saveStoredProducts([...SEED_PRODUCTS]);
  return [...SEED_PRODUCTS];
}

export function createLocalOrder(
  customer: OrderCustomerInput,
  items: OrderItemInput[]
): LocalOrder {
  if (
    !customer.name.trim() ||
    !customer.email.trim() ||
    !customer.address.trim() ||
    !customer.city.trim() ||
    !customer.postalCode.trim()
  ) {
    throw new Error(
      'Please fill out name, email, address, city, and postal code.'
    );
  }
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Shopping bag cannot be empty.');
  }

  const products = getStoredProducts();
  const verifiedItems: LocalOrderItem[] = [];
  let subtotalCents = 0;

  for (const item of items) {
    const product = products.find(
      (p) => p.slug === item.slug || (item.productId && p.id === item.productId)
    );
    if (!product) {
      throw new Error(`Product not found: ${item.slug}`);
    }
    const qty = Number(item.quantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > 25) {
      throw new Error(`Invalid quantity for ${product.name}`);
    }
    if (!product.sizes.includes(item.size)) {
      throw new Error(`Invalid size ${item.size} for ${product.name}`);
    }

    const lineTotalCents = product.priceCents * qty;
    subtotalCents += lineTotalCents;
    verifiedItems.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      colorName: item.colorName || product.colors[0]?.name || 'Default',
      size: item.size,
      quantity: qty,
      unitPriceCents: product.priceCents,
      lineTotalCents,
    });
  }

  const shippingCents = subtotalCents >= 25000 ? 0 : 1500;
  const totalCents = subtotalCents + shippingCents;

  const rnd = new Uint32Array(1);
  crypto.getRandomValues(rnd);
  const sixDigits = 100000 + (rnd[0] % 900000);
  const orderNumber = `RL-${sixDigits}`;

  const order: LocalOrder = {
    id: crypto.randomUUID(),
    orderNumber,
    status: 'confirmed',
    customer: {
      name: customer.name.trim(),
      email: customer.email.trim(),
      address: customer.address.trim(),
      city: customer.city.trim(),
      postalCode: customer.postalCode.trim(),
    },
    items: verifiedItems,
    subtotalCents,
    shippingCents,
    totalCents,
    createdAt: new Date().toISOString(),
  };

  try {
    const existingRaw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    const existing = existingRaw ? (JSON.parse(existingRaw) as LocalOrder[]) : [];
    const updated = [order, ...(Array.isArray(existing) ? existing : [])].slice(
      0,
      100
    );
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }

  return order;
}

// === Client-Side Admin Passcode Helpers (Web Crypto SHA-256 + localStorage) ===
interface StoredAdminAuth {
  saltHex: string;
  hashHex: string;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function hashPasscode(saltHex: string, passcode: string): Promise<string> {
  const encoded = new TextEncoder().encode(`${saltHex}:${passcode}`);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return bytesToHex(new Uint8Array(digest));
}

function readStoredAdminAuth(): StoredAdminAuth | null {
  try {
    const raw = window.localStorage.getItem(ADMIN_AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredAdminAuth>;
    if (parsed.saltHex && parsed.hashHex) {
      return { saltHex: parsed.saltHex, hashHex: parsed.hashHex };
    }
    return null;
  } catch {
    return null;
  }
}

export function needsLocalAdminSetup(): boolean {
  return !readStoredAdminAuth();
}

export function isLocalAdminAuthenticated(): boolean {
  try {
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function logoutLocalAdmin(): void {
  try {
    window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch {
    // Ignore storage error
  }
}

export async function setupLocalAdminPasscode(passcode: string): Promise<void> {
  if (passcode.trim().length < 4) {
    throw new Error('Access code must be at least 4 characters.');
  }
  const saltBytes = new Uint8Array(16);
  crypto.getRandomValues(saltBytes);
  const saltHex = bytesToHex(saltBytes);
  const hashHex = await hashPasscode(saltHex, passcode.trim());
  window.localStorage.setItem(
    ADMIN_AUTH_STORAGE_KEY,
    JSON.stringify({ saltHex, hashHex })
  );
  window.sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
}

export async function verifyLocalAdminPasscode(code: string): Promise<boolean> {
  const auth = readStoredAdminAuth();
  if (!auth) return false;
  const candidate = await hashPasscode(auth.saltHex, code.trim());
  if (candidate.length !== auth.hashHex.length) return false;
  let diff = 0;
  for (let i = 0; i < candidate.length; i++) {
    diff |= candidate.charCodeAt(i) ^ auth.hashHex.charCodeAt(i);
  }
  if (diff === 0) {
    window.sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
    return true;
  }
  return false;
}
