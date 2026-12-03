import { useEffect, useState } from 'react';
import { ArrowLeft, LogOut, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  FALLBACK_PRODUCT_IMAGE,
  formatUsd,
  GARMENT_CATEGORIES,
  SOURCE_IMAGE_MAP,
  type GarmentBadge,
  type GarmentCategory,
  type ProductRecord,
} from '../lib/seed-catalog.ts';
import {
  addLocalProduct,
  deleteLocalProduct,
  getStoredProducts,
  isLocalAdminAuthenticated,
  logoutLocalAdmin,
  needsLocalAdminSetup,
  resetLocalCatalog,
  setupLocalAdminPasscode,
  verifyLocalAdminPasscode,
} from '../lib/local-store.ts';

interface AdminPageProps {
  onNavigateHome: () => void;
  onProductsChanged: () => void;
}

const SAMPLE_FRONT_DEFAULT = SOURCE_IMAGE_MAP.hoodie;
const SAMPLE_BACK_DEFAULT = SOURCE_IMAGE_MAP.hoodie;

export function AdminPage({
  onNavigateHome,
  onProductsChanged,
}: AdminPageProps) {
  const [authenticated, setAuthenticated] = useState<boolean>(() =>
    isLocalAdminAuthenticated()
  );
  const [needsSetup, setNeedsSetup] = useState<boolean>(() =>
    needsLocalAdminSetup()
  );
  const [accessCode, setAccessCode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [products, setProducts] = useState<ProductRecord[]>(() =>
    getStoredProducts()
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Hoodies' as GarmentCategory,
    price: '195',
    badge: 'New',
    description: '',
    frontImage: SAMPLE_FRONT_DEFAULT,
    backImage: SAMPLE_BACK_DEFAULT,
    sizes: 'S, M, L, XL',
    colors: 'Warm Chalk:#e3dacb, Charcoal:#38342f',
  });

  useEffect(() => {
    if (authenticated) {
      setProducts(getStoredProducts());
    }
  }, [authenticated]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      if (needsSetup) {
        await setupLocalAdminPasscode(accessCode);
      } else {
        const ok = await verifyLocalAdminPasscode(accessCode);
        if (!ok) {
          throw new Error('Invalid access code.');
        }
      }
      setAuthenticated(true);
      setNeedsSetup(false);
      setAccessCode('');
      setProducts(getStoredProducts());
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = () => {
    logoutLocalAdmin();
    setAuthenticated(false);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    try {
      const numericPrice = Number(newProduct.price);
      const badge: GarmentBadge =
        newProduct.badge === 'New' ||
        newProduct.badge === 'Core' ||
        newProduct.badge === 'Limited'
          ? newProduct.badge
          : null;

      const sizes = newProduct.sizes
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const colors = newProduct.colors
        .split(',')
        .map((entry) => {
          const [cName, cHex] = entry.split(':').map((s) => s.trim());
          const validHex = /^#[0-9a-fA-F]{6}$/.test(cHex || '')
            ? cHex
            : '#38342f';
          return {
            name: cName || 'Studio Tone',
            hex: validHex,
            image: newProduct.frontImage.trim(),
            backImage: newProduct.backImage.trim(),
          };
        })
        .filter((c) => c.name);

      const created = addLocalProduct({
        name: newProduct.name,
        category: newProduct.category,
        priceCents: Math.round(numericPrice * 100),
        badge,
        description: newProduct.description,
        frontImage: newProduct.frontImage,
        backImage: newProduct.backImage,
        sizes,
        colors,
      });

      setFormSuccess(`Added "${created.name}" to the storefront.`);
      setNewProduct((prev) => ({
        ...prev,
        name: '',
        description: '',
      }));
      setProducts(getStoredProducts());
      onProductsChanged();
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Unable to add product.'
      );
    }
  };

  const handleDeleteProduct = (id: string) => {
    if (deleteLocalProduct(id)) {
      setProducts(getStoredProducts());
      onProductsChanged();
    }
  };

  const handleResetCatalog = () => {
    const reset = resetLocalCatalog();
    setProducts(reset);
    onProductsChanged();
    setFormSuccess('Restored default RAIL archive catalog.');
  };

  const combinedPriceCents = products.reduce((sum, p) => sum + p.priceCents, 0);
  const categoryCount = new Set(products.map((p) => p.category)).size;

  return (
    <div className="min-h-screen bg-[#f4efe5] text-[#332d25]">
      <header className="border-b border-[#ded5c4] bg-[#faf6ee]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-8 md:px-12">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onNavigateHome}
              className="flex cursor-pointer items-center gap-1.5 text-xs text-[#7d7263] hover:text-[#332d25]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Storefront</span>
            </button>
            <span className="text-[#ded5c4]">|</span>
            <span className="font-serif-display text-lg font-bold tracking-[0.12em]">
              RAIL ADMIN
            </span>
          </div>

          {authenticated && (
            <button
              type="button"
              onClick={handleLogout}
              className="flex cursor-pointer items-center gap-1.5 border border-[#ded5c4] bg-[#f4efe5] px-3.5 py-2 text-xs font-medium text-[#332d25] hover:border-[#8a7350]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 md:px-12">
        {!authenticated ? (
          <div className="mx-auto mt-10 max-w-sm border border-[#ded5c4] bg-[#faf6ee] p-7 shadow-sm">
            <h1 className="font-serif-display text-2xl text-[#332d25]">
              {needsSetup ? 'Initialize Studio Admin' : 'Admin Sign In'}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#7d7263]">
              {needsSetup
                ? 'Set your browser studio access code (min. 4 characters) to manage the RAIL catalog.'
                : 'Enter your studio access code.'}
            </p>

            {authError && (
              <div
                role="alert"
                className="mt-4 border border-[#a83228]/40 bg-[#a83228]/10 px-3 py-2 text-xs text-[#7c221b]"
              >
                {authError}
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
              <label className="block text-xs font-medium text-[#332d25]">
                Access Code
                <input
                  type="password"
                  required
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  placeholder="Enter access code"
                  className="mt-1.5 w-full border border-[#ded5c4] bg-[#f4efe5] px-3.5 py-2.5 text-sm text-[#332d25] focus:border-[#8a7350] focus:outline-none"
                />
              </label>

              <button
                type="submit"
                disabled={authBusy}
                className="w-full cursor-pointer border border-[#332d25] bg-[#332d25] px-5 py-2.5 text-xs font-medium tracking-wider text-[#f4efe5] uppercase hover:bg-[#494035] disabled:opacity-60"
              >
                {authBusy
                  ? 'Verifying...'
                  : needsSetup
                  ? 'Save & Sign In'
                  : 'Sign In'}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Dashboard Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="border border-[#ded5c4] bg-[#faf6ee] p-5">
                <p className="text-xs tracking-wider text-[#7d7263] uppercase">
                  Products on Rack
                </p>
                <p className="mt-1 font-serif-display text-3xl text-[#332d25] tabular-nums">
                  {products.length}
                </p>
              </div>
              <div className="border border-[#ded5c4] bg-[#faf6ee] p-5">
                <p className="text-xs tracking-wider text-[#7d7263] uppercase">
                  Combined Catalog Value
                </p>
                <p className="mt-1 font-serif-display text-3xl text-[#332d25] tabular-nums">
                  {formatUsd(combinedPriceCents)}
                </p>
              </div>
              <div className="border border-[#ded5c4] bg-[#faf6ee] p-5">
                <p className="text-xs tracking-wider text-[#7d7263] uppercase">
                  Active Categories
                </p>
                <p className="mt-1 font-serif-display text-3xl text-[#332d25] tabular-nums">
                  {categoryCount}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Add Product Form */}
              <form
                onSubmit={handleCreateProduct}
                className="space-y-4 border border-[#ded5c4] bg-[#faf6ee] p-6 lg:col-span-5"
              >
                <div className="flex items-center gap-2 border-b border-[#ded5c4] pb-3">
                  <Plus className="h-4 w-4 text-[#8a7350]" />
                  <h2 className="font-serif-display text-xl text-[#332d25]">
                    Add Item to Catalog
                  </h2>
                </div>

                {formError && (
                  <div className="border border-[#a83228]/40 bg-[#a83228]/10 px-3 py-2 text-xs text-[#7c221b]">
                    {formError}
                  </div>
                )}
                {formSuccess && (
                  <div className="border border-[#545b4f]/40 bg-[#545b4f]/10 px-3 py-2 text-xs text-[#3b4a3e]">
                    {formSuccess}
                  </div>
                )}

                <label className="block text-xs font-medium text-[#332d25]">
                  Name
                  <input
                    type="text"
                    required
                    value={newProduct.name}
                    onChange={(e) =>
                      setNewProduct((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Heavyweight Studio Parka"
                    className="mt-1 w-full border border-[#ded5c4] bg-[#f4efe5] px-3 py-2 text-sm focus:border-[#8a7350] focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-3 gap-3">
                  <label className="block text-xs font-medium text-[#332d25]">
                    Category
                    <select
                      value={newProduct.category}
                      onChange={(e) =>
                        setNewProduct((p) => ({
                          ...p,
                          category: e.target.value as GarmentCategory,
                        }))
                      }
                      className="mt-1 w-full border border-[#ded5c4] bg-[#f4efe5] px-2.5 py-2 text-xs focus:border-[#8a7350] focus:outline-none"
                    >
                      {GARMENT_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-medium text-[#332d25]">
                    Price (USD)
                    <input
                      type="number"
                      min="1"
                      step="1"
                      required
                      value={newProduct.price}
                      onChange={(e) =>
                        setNewProduct((p) => ({ ...p, price: e.target.value }))
                      }
                      className="mt-1 w-full border border-[#ded5c4] bg-[#f4efe5] px-3 py-2 font-mono text-xs focus:border-[#8a7350] focus:outline-none"
                    />
                  </label>

                  <label className="block text-xs font-medium text-[#332d25]">
                    Badge
                    <select
                      value={newProduct.badge}
                      onChange={(e) =>
                        setNewProduct((p) => ({ ...p, badge: e.target.value }))
                      }
                      className="mt-1 w-full border border-[#ded5c4] bg-[#f4efe5] px-2.5 py-2 text-xs focus:border-[#8a7350] focus:outline-none"
                    >
                      <option value="">None</option>
                      <option value="New">New</option>
                      <option value="Core">Core</option>
                      <option value="Limited">Limited</option>
                    </select>
                  </label>
                </div>

                <label className="block text-xs font-medium text-[#332d25]">
                  Description
                  <textarea
                    rows={3}
                    required
                    value={newProduct.description}
                    onChange={(e) =>
                      setNewProduct((p) => ({
                        ...p,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Fabric weight, silhouette, and finish..."
                    className="mt-1 w-full border border-[#ded5c4] bg-[#f4efe5] px-3 py-2 text-sm focus:border-[#8a7350] focus:outline-none"
                  />
                </label>

                <label className="block text-xs font-medium text-[#332d25]">
                  Front Transparent Image Path / URL
                  <input
                    type="text"
                    required
                    value={newProduct.frontImage}
                    onChange={(e) =>
                      setNewProduct((p) => ({
                        ...p,
                        frontImage: e.target.value,
                      }))
                    }
                    className="mt-1 w-full border border-[#ded5c4] bg-[#f4efe5] px-3 py-2 font-mono text-xs focus:border-[#8a7350] focus:outline-none"
                  />
                </label>

                <label className="block text-xs font-medium text-[#332d25]">
                  Back Transparent Image Path / URL
                  <input
                    type="text"
                    required
                    value={newProduct.backImage}
                    onChange={(e) =>
                      setNewProduct((p) => ({
                        ...p,
                        backImage: e.target.value,
                      }))
                    }
                    className="mt-1 w-full border border-[#ded5c4] bg-[#f4efe5] px-3 py-2 font-mono text-xs focus:border-[#8a7350] focus:outline-none"
                  />
                </label>

                <label className="block text-xs font-medium text-[#332d25]">
                  Sizes (comma-separated)
                  <input
                    type="text"
                    value={newProduct.sizes}
                    onChange={(e) =>
                      setNewProduct((p) => ({ ...p, sizes: e.target.value }))
                    }
                    className="mt-1 w-full border border-[#ded5c4] bg-[#f4efe5] px-3 py-2 font-mono text-xs focus:border-[#8a7350] focus:outline-none"
                  />
                </label>

                <label className="block text-xs font-medium text-[#332d25]">
                  Colors (Name:#hex, comma-separated)
                  <input
                    type="text"
                    value={newProduct.colors}
                    onChange={(e) =>
                      setNewProduct((p) => ({ ...p, colors: e.target.value }))
                    }
                    className="mt-1 w-full border border-[#ded5c4] bg-[#f4efe5] px-3 py-2 font-mono text-xs focus:border-[#8a7350] focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full cursor-pointer border border-[#332d25] bg-[#332d25] px-5 py-3 text-xs font-medium tracking-wider text-[#f4efe5] uppercase hover:bg-[#494035]"
                >
                  Publish Item
                </button>
              </form>

              {/* Product List */}
              <div className="border border-[#ded5c4] bg-[#faf6ee] p-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ded5c4] pb-3">
                  <h2 className="font-serif-display text-xl text-[#332d25]">
                    Catalog Inventory ({products.length})
                  </h2>
                  <button
                    type="button"
                    onClick={handleResetCatalog}
                    className="flex cursor-pointer items-center gap-1.5 border border-[#ded5c4] bg-[#f4efe5] px-3 py-1.5 text-xs text-[#7d7263] hover:border-[#8a7350] hover:text-[#332d25]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Catalog</span>
                  </button>
                </div>

                <ul className="mt-4 max-h-[680px] divide-y divide-[#ded5c4] overflow-y-auto pr-1">
                  {products.map((product) => (
                    <li
                      key={product.id}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-14 w-12 shrink-0 items-center justify-center">
                          <img
                            src={product.frontImage || FALLBACK_PRODUCT_IMAGE}
                            alt={product.name}
                            onError={(e) => {
                              const img = e.currentTarget;
                              if (img.dataset.fallbackApplied) return;
                              img.dataset.fallbackApplied = '1';
                              img.src = FALLBACK_PRODUCT_IMAGE;
                            }}
                            className="h-full w-auto object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-serif-display text-sm font-medium text-[#332d25]">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#7d7263]">
                            {product.category}
                            {product.badge ? ` · ${product.badge}` : ''} ·{' '}
                            <span className="font-mono text-[#332d25] tabular-nums">
                              {formatUsd(product.priceCents)}
                            </span>
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="flex cursor-pointer items-center gap-1 border border-[#ded5c4] bg-[#f4efe5] px-2.5 py-1.5 text-xs text-[#7d7263] hover:border-[#a83228] hover:text-[#a83228]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
