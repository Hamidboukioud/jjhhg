import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Package,
  Plus,
  RotateCcw,
  Sparkles,
  Tag,
  Trash2,
  Unlock,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS, EDITORIAL_STORY_IMAGE, STANDARD_FINISHES } from '../data/products';
import { formatOrderDate, formatPrice } from '../services/checkoutService';
import type {
  JewelryCollectionId,
  JewelryModelKind,
  JewelryProduct,
  OrderStatus,
} from '../types/jewelry';

const ADMIN_PASSCODE = 'somya33';
const ADMIN_SESSION_KEY = 'aur_admin_unlocked_v1';

const IMAGE_PRESETS = [
  { label: 'Diamond Solitaire Studio', image: COLLECTIONS[0].image },
  { label: 'Imperial Gold Collar', image: COLLECTIONS[1].image },
  { label: 'Tennis & Heritage Cuff', image: COLLECTIONS[2].image },
  { label: 'Drop Earrings Marble', image: COLLECTIONS[3].image },
  { label: 'South Sea Pearl & Pendant', image: COLLECTIONS[5].image },
  { label: 'Atelier Basalt Campaign', image: EDITORIAL_STORY_IMAGE },
];

export const AdminPage: React.FC = () => {
  const {
    products,
    orders,
    promoCodesMap,
    currency,
    language,
    setRoute,
    navigateToProduct,
    addCatalogProduct,
    updateCatalogProduct,
    deleteCatalogProduct,
    resetCatalogToDefaults,
    updateOrderStatus,
    upsertPromoCode,
    deletePromoCodeEntry,
  } = useStore();

  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [passInput, setPassInput] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState(false);

  const [activeTab, setActiveTab] = useState<'catalog' | 'orders' | 'promos'>('catalog');
  const [showAddForm, setShowAddForm] = useState(false);

  // Add Product Form State
  const [newName, setNewName] = useState('');
  const [newRef, setNewRef] = useState('AUR-EX-013');
  const [newCollection, setNewCollection] = useState<JewelryCollectionId>('rings');
  const [newModelKind, setNewModelKind] = useState<JewelryModelKind>('ring');
  const [newPrice, setNewPrice] = useState('5400');
  const [newStock, setNewStock] = useState('5');
  const [newShortDesc, setNewShortDesc] = useState('');
  const [newImagePresetIdx, setNewImagePresetIdx] = useState(0);
  const [newIsNew, setNewIsNew] = useState(true);

  // Promo Form State
  const [promoKeyInput, setPromoKeyInput] = useState('');
  const [promoPercentInput, setPromoPercentInput] = useState('10');

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2800);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passInput.trim() === ADMIN_PASSCODE) {
      setUnlocked(true);
      setAuthError(false);
      setPassInput('');
      try {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      } catch {
        // Ignore storage restrictions
      }
    } else {
      setAuthError(true);
    }
  };

  const handleLockVault = () => {
    setUnlocked(false);
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore
    }
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newName.trim();
    if (!cleanName) return;

    const chosenCol = COLLECTIONS.find((c) => c.id === newCollection) ?? COLLECTIONS[0];
    const chosenImg = IMAGE_PRESETS[newImagePresetIdx]?.image ?? chosenCol.image;
    const parsedPrice = Math.max(100, Number(newPrice) || 4500);
    const parsedStock = Math.max(0, Number(newStock) || 4);
    const slug = `${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;

    const created: JewelryProduct = {
      id: slug,
      slug,
      reference: newRef.trim().toUpperCase() || `AUR-${Date.now().toString().slice(-3)}`,
      name: cleanName,
      collectionId: newCollection,
      categoryLabel: chosenCol.title,
      modelKind: newModelKind,
      priceUSD: parsedPrice,
      shortDescription:
        newShortDesc.trim() ||
        'Sculpted in solid 18K gold with hand-selected brilliant-cut diamonds.',
      fullDescription:
        newShortDesc.trim() ||
        'Created in limited workshop proportions using solid precious alloys and luminous calibrated stones.',
      craftsmanshipNotes: 'Mirror-burnished interior contour with precision setting tolerances.',
      materials: ['18K Solid Gold / Platinum 950', 'Calibrated Natural Diamonds'],
      dimensions: 'Maison Standard Proportions',
      sizes:
        newModelKind === 'ring'
          ? ['48', '50', '52', '54', '56']
          : newModelKind === 'earring'
          ? ['One Size']
          : ['40 cm', '42 cm', '45 cm'],
      finishes: STANDARD_FINISHES,
      stockCount: parsedStock,
      isNew: newIsNew,
      isBestseller: false,
      featuredRank: products.length + 1,
      image: chosenImg,
      cardImageClass: 'object-cover object-center',
      gallery: [
        { id: 'main', label: 'Studio View', image: chosenImg, imageClass: 'object-cover object-center' },
        { id: 'detail', label: 'Close-Up Study', image: chosenImg, imageClass: 'object-cover object-center scale-[1.28]' },
        { id: 'atelier', label: 'Campaign Study', image: EDITORIAL_STORY_IMAGE, imageClass: 'object-cover object-center' },
      ],
    };

    addCatalogProduct(created);
    setNewName('');
    setNewShortDesc('');
    setShowAddForm(false);
    triggerToast(`"${created.name}" added to storefront catalog.`);
  };

  const handleAddPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoKeyInput.trim().toUpperCase();
    const pct = Number(promoPercentInput);
    if (!code || Number.isNaN(pct) || pct <= 0 || pct > 80) return;
    upsertPromoCode(code, pct / 100);
    setPromoKeyInput('');
    triggerToast(`Privilege code ${code} (${pct}%) active.`);
  };

  const stats = useMemo(() => {
    const totalStock = products.reduce((sum, p) => sum + p.stockCount, 0);
    const totalRevenueUSD = orders.reduce((sum, o) => sum + o.totalUSD, 0);
    return {
      productCount: products.length,
      totalStock,
      orderCount: orders.length,
      totalRevenueUSD,
      promoCount: Object.keys(promoCodesMap).length,
    };
  }, [products, orders, promoCodesMap]);

  if (!unlocked) {
    return (
      <div className="pt-32 pb-24 min-h-[85vh] bg-[#080808] flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-[#151515] border border-[#C6A66A]/35 p-8 sm:p-10 text-[#F5F0E8] shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
          <button
            type="button"
            onClick={() => setRoute('home')}
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#C6A66A] hover:text-[#D4AF70] mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Maison</span>
          </button>

          <div className="w-12 h-12 border border-[#C6A66A]/40 bg-[#080808] flex items-center justify-center mb-6">
            <KeyRound className="w-5 h-5 text-[#D4AF70]" />
          </div>

          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C6A66A]">
            PRIVATE VAULT ACCESS
          </p>
          <h1 className="mt-2 font-editorial text-3xl sm:text-4xl font-light text-[#F5F0E8]">
            AUR Atelier Admin
          </h1>
          <p className="mt-2 text-xs text-[#9E9689] leading-relaxed">
            Enter your authorized Maison access code to manage jewelry creations, stock, privilege codes, and orders.
          </p>

          <form onSubmit={handleUnlock} className="mt-7 space-y-4">
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={passInput}
                onChange={(e) => {
                  setPassInput(e.target.value);
                  if (authError) setAuthError(false);
                }}
                autoFocus
                placeholder="Access code..."
                className="w-full bg-[#080808] border border-[#C6A66A]/30 px-4 py-3.5 pr-11 text-sm font-mono-tabular text-[#F5F0E8] placeholder:text-[#9E9689]/60 focus:outline-none focus:border-[#D4AF70]"
              />
              <button
                type="button"
                onClick={() => setShowPass((s) => !s)}
                aria-label={showPass ? 'Hide passcode' : 'Show passcode'}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9E9689] hover:text-[#D4AF70] cursor-pointer"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {authError && (
              <p className="text-xs text-rose-400">
                Invalid access code. Please verify your Maison key.
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 text-[11px] uppercase tracking-[0.24em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Unlock className="w-3.5 h-3.5" />
              <span>Unlock Atelier Panel</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#080808] text-[#F5F0E8]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-[#C6A66A]/20">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C6A66A]">
              CLIENT-SIDE ATELIER CONTROL
            </p>
            <h1 className="mt-1 font-editorial text-4xl font-light text-[#F5F0E8]">
              AUR Management Suite
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setRoute('home')}
              className="px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] border border-white/15 text-[#F5F0E8]/85 hover:border-[#D4AF70] transition-colors cursor-pointer"
            >
              View Live Store
            </button>
            <button
              type="button"
              onClick={() => {
                resetCatalogToDefaults();
                triggerToast('Catalog & promo codes restored to defaults.');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] border border-white/15 text-[#9E9689] hover:text-[#F5F0E8] hover:border-[#C6A66A]/45 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>
            <button
              type="button"
              onClick={handleLockVault}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] border border-[#C6A66A]/40 text-[#D4AF70] hover:bg-[#C6A66A] hover:text-[#080808] transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Lock Vault</span>
            </button>
          </div>
        </div>

        {/* Toast */}
        {toastMsg && (
          <div className="mt-6 px-4 py-3 bg-[#151515] border border-[#D4AF70]/50 text-xs text-[#D4AF70] flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* KPI Cards */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-[#151515] border border-[#C6A66A]/20 p-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E9689]">
              Active Creations
            </p>
            <p className="mt-2 font-editorial text-3xl text-[#F5F0E8]">
              {stats.productCount}
            </p>
          </div>
          <div className="bg-[#151515] border border-[#C6A66A]/20 p-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E9689]">
              Atelier Stock Units
            </p>
            <p className="mt-2 font-mono-tabular text-3xl text-[#D4AF70]">
              {stats.totalStock}
            </p>
          </div>
          <div className="bg-[#151515] border border-[#C6A66A]/20 p-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E9689]">
              Recorded Orders
            </p>
            <p className="mt-2 font-mono-tabular text-3xl text-[#F5F0E8]">
              {stats.orderCount}
            </p>
          </div>
          <div className="bg-[#151515] border border-[#C6A66A]/20 p-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E9689]">
              Order Volume
            </p>
            <p className="mt-2 font-mono-tabular text-2xl sm:text-3xl text-[#D4AF70]">
              {formatPrice(stats.totalRevenueUSD, currency, language)}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('catalog')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                activeTab === 'catalog'
                  ? 'border-[#D4AF70] bg-[#C6A66A]/15 text-[#D4AF70]'
                  : 'border-white/10 text-[#F5F0E8]/70 hover:border-[#C6A66A]/40'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Catalog ({products.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                activeTab === 'orders'
                  ? 'border-[#D4AF70] bg-[#C6A66A]/15 text-[#D4AF70]'
                  : 'border-white/10 text-[#F5F0E8]/70 hover:border-[#C6A66A]/40'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Orders ({orders.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('promos')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                activeTab === 'promos'
                  ? 'border-[#D4AF70] bg-[#C6A66A]/15 text-[#D4AF70]'
                  : 'border-white/10 text-[#F5F0E8]/70 hover:border-[#C6A66A]/40'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Privilege Codes ({stats.promoCount})</span>
            </button>
          </div>

          {activeTab === 'catalog' && (
            <button
              type="button"
              onClick={() => setShowAddForm((s) => !s)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{showAddForm ? 'Close Form' : 'New Creation'}</span>
            </button>
          )}
        </div>

        {/* TAB 1: CATALOG MANAGEMENT */}
        {activeTab === 'catalog' && (
          <div className="mt-8 space-y-8">
            {showAddForm && (
              <form
                onSubmit={handleCreateProduct}
                className="bg-[#151515] border border-[#D4AF70]/40 p-6 sm:p-8 space-y-5"
              >
                <h2 className="font-editorial text-2xl text-[#D4AF70]">
                  Add New Jewelry Creation
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      Creation Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Soleil Diamond Ring"
                      className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      Reference Code
                    </label>
                    <input
                      type="text"
                      value={newRef}
                      onChange={(e) => setNewRef(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm font-mono-tabular text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      Price (USD)
                    </label>
                    <input
                      type="number"
                      min={100}
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm font-mono-tabular text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      Collection
                    </label>
                    <select
                      value={newCollection}
                      onChange={(e) => setNewCollection(e.target.value as JewelryCollectionId)}
                      className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    >
                      {COLLECTIONS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.number} · {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      3D Geometry Profile
                    </label>
                    <select
                      value={newModelKind}
                      onChange={(e) => setNewModelKind(e.target.value as JewelryModelKind)}
                      className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    >
                      <option value="ring">Ring (Solitaire)</option>
                      <option value="necklace">Necklace (Collar)</option>
                      <option value="bracelet">Bracelet (Line)</option>
                      <option value="cuff">Heritage Cuff</option>
                      <option value="earring">Drop Earrings</option>
                      <option value="pendant">Pear Pendant</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      Studio Photography
                    </label>
                    <select
                      value={newImagePresetIdx}
                      onChange={(e) => setNewImagePresetIdx(Number(e.target.value))}
                      className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    >
                      {IMAGE_PRESETS.map((preset, idx) => (
                        <option key={preset.label} value={idx}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      Stock Units
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={newStock}
                      onChange={(e) => setNewStock(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm font-mono-tabular text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      Editorial Description
                    </label>
                    <input
                      type="text"
                      value={newShortDesc}
                      onChange={(e) => setNewShortDesc(e.target.value)}
                      placeholder="Short architectural summary of materials and setting..."
                      className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    />
                  </div>
                  <div className="flex items-end pb-1">
                    <label className="inline-flex items-center gap-2.5 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newIsNew}
                        onChange={(e) => setNewIsNew(e.target.checked)}
                        className="accent-[#D4AF70] w-4 h-4"
                      />
                      <span>Mark as New Creation</span>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="submit"
                    className="px-8 py-3 text-[11px] uppercase tracking-[0.22em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors cursor-pointer"
                  >
                    Publish Creation
                  </button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto border border-[#C6A66A]/20 bg-[#151515]">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-white/10 bg-[#0D0C0B] text-[10px] uppercase tracking-[0.2em] text-[#C6A66A]">
                  <tr>
                    <th className="py-4 px-5">Creation</th>
                    <th className="py-4 px-4">Collection</th>
                    <th className="py-4 px-4">Price (USD)</th>
                    <th className="py-4 px-4">Stock</th>
                    <th className="py-4 px-4">Flags</th>
                    <th className="py-4 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-white/[0.02]">
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 object-cover border border-white/10 shrink-0"
                          />
                          <div>
                            <button
                              type="button"
                              onClick={() => navigateToProduct(product.id)}
                              className="font-editorial text-lg text-[#F5F0E8] hover:text-[#D4AF70] transition-colors cursor-pointer"
                            >
                              {product.name}
                            </button>
                            <p className="font-mono-tabular text-[10px] text-[#9E9689]">
                              {product.reference}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-[#F5F0E8]/80">
                        {product.categoryLabel}
                      </td>
                      <td className="py-4 px-4">
                        <input
                          type="number"
                          min={50}
                          value={product.priceUSD}
                          onChange={(e) =>
                            updateCatalogProduct(product.id, {
                              priceUSD: Math.max(50, Number(e.target.value) || 0),
                            })
                          }
                          className="w-28 bg-[#080808] border border-white/15 px-2.5 py-1.5 font-mono-tabular text-xs text-[#D4AF70] focus:outline-none focus:border-[#D4AF70]"
                        />
                      </td>
                      <td className="py-4 px-4">
                        <input
                          type="number"
                          min={0}
                          value={product.stockCount}
                          onChange={(e) =>
                            updateCatalogProduct(product.id, {
                              stockCount: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="w-20 bg-[#080808] border border-white/15 px-2.5 py-1.5 font-mono-tabular text-xs text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                        />
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateCatalogProduct(product.id, { isNew: !product.isNew })
                            }
                            className={`px-2 py-1 text-[10px] uppercase border cursor-pointer ${
                              product.isNew
                                ? 'border-[#D4AF70] text-[#D4AF70] bg-[#C6A66A]/15'
                                : 'border-white/15 text-[#9E9689]'
                            }`}
                          >
                            New
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateCatalogProduct(product.id, {
                                isBestseller: !product.isBestseller,
                              })
                            }
                            className={`px-2 py-1 text-[10px] uppercase border cursor-pointer ${
                              product.isBestseller
                                ? 'border-[#D4AF70] text-[#D4AF70] bg-[#C6A66A]/15'
                                : 'border-white/15 text-[#9E9689]'
                            }`}
                          >
                            Best
                          </button>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            deleteCatalogProduct(product.id);
                            triggerToast(`Removed ${product.name}`);
                          }}
                          aria-label={`Delete ${product.name}`}
                          className="p-2 text-[#9E9689] hover:text-rose-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: ORDERS */}
        {activeTab === 'orders' && (
          <div className="mt-8">
            {orders.length === 0 ? (
              <div className="p-14 text-center border border-[#C6A66A]/15 bg-[#151515]/50">
                <Package className="w-8 h-8 text-[#C6A66A] mx-auto mb-4" />
                <p className="font-editorial text-2xl">No recorded orders yet</p>
                <p className="text-xs text-[#9E9689] mt-1">
                  Orders placed via the Checkout experience appear here for status management.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.orderNumber}
                    className="bg-[#151515] border border-[#C6A66A]/20 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tabular text-sm text-[#D4AF70]">
                          {order.orderNumber}
                        </span>
                        <span className="text-xs text-[#9E9689]">
                          {formatOrderDate(order.createdAt, language)}
                        </span>
                      </div>
                      <p className="text-sm text-[#F5F0E8]">
                        {order.customer.fullName} · {order.customer.email}
                      </p>
                      <p className="text-xs text-[#9E9689]">
                        {order.customer.address}, {order.customer.city}, {order.customer.country}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <div className="text-right">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[#9E9689]">
                          Total ({order.items.length} items)
                        </p>
                        <p className="font-mono-tabular text-lg text-[#F5F0E8]">
                          {formatPrice(order.totalUSD, order.currency, language)}
                        </p>
                      </div>

                      <select
                        value={order.status}
                        onChange={(e) => {
                          updateOrderStatus(
                            order.orderNumber,
                            e.target.value as OrderStatus
                          );
                          triggerToast(`Order ${order.orderNumber} status updated.`);
                        }}
                        className="bg-[#080808] border border-[#C6A66A]/35 px-3.5 py-2 text-xs text-[#D4AF70] focus:outline-none"
                      >
                        <option value="Confirmed (Demo)">Confirmed (Demo)</option>
                        <option value="Atelier Review (Demo)">Atelier Review (Demo)</option>
                        <option value="Prepared for Dispatch">Prepared for Dispatch</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PRIVILEGE CODES */}
        {activeTab === 'promos' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddPromo}
              className="lg:col-span-5 bg-[#151515] border border-[#C6A66A]/20 p-6 space-y-4 h-fit"
            >
              <h2 className="font-editorial text-2xl text-[#D4AF70]">
                Create Privilege Code
              </h2>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                  Code (e.g. MAISON20)
                </label>
                <input
                  type="text"
                  required
                  value={promoKeyInput}
                  onChange={(e) => setPromoKeyInput(e.target.value)}
                  className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm font-mono-tabular uppercase text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                  Discount Percentage (%)
                </label>
                <input
                  type="number"
                  min={1}
                  max={80}
                  required
                  value={promoPercentInput}
                  onChange={(e) => setPromoPercentInput(e.target.value)}
                  className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm font-mono-tabular text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 text-[11px] uppercase tracking-[0.2em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors cursor-pointer"
              >
                Save Privilege Code
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {Object.entries(promoCodesMap).map(([code, rate]) => (
                <div
                  key={code}
                  className="bg-[#151515] border border-[#C6A66A]/20 px-6 py-4 flex items-center justify-between"
                >
                  <div>
                    <p className="font-mono-tabular text-base text-[#D4AF70]">{code}</p>
                    <p className="text-xs text-[#9E9689]">
                      {Math.round(rate * 100)}% reduction on eligible orders
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      deletePromoCodeEntry(code);
                      triggerToast(`Privilege code ${code} removed.`);
                    }}
                    className="p-2 text-[#9E9689] hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
