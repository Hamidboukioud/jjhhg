import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Box,
  Check,
  Heart,
  Image as ImageIcon,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ZoomIn,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../services/checkoutService';
import { Product360Viewer } from '../components/three/Product360Viewer';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailsPage: React.FC = () => {
  const {
    products,
    activeProduct,
    currency,
    language,
    t,
    setRoute,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [viewMode, setViewMode] = useState<'photo' | '3d'>('photo');
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState(activeProduct.finishes[0]);
  const [selectedSize, setSelectedSize] = useState(activeProduct.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  useEffect(() => {
    setSelectedGalleryIdx(0);
    setSelectedFinish(activeProduct.finishes[0]);
    setSelectedSize(activeProduct.sizes[0]);
    setQuantity(1);
    setViewMode('photo');
    setIsZoomed(false);
  }, [activeProduct]);

  const activePhoto =
    activeProduct.gallery[selectedGalleryIdx] ?? activeProduct.gallery[0];
  const wishlisted = isWishlisted(activeProduct.id);

  const relatedProducts = products.filter(
    (p) => p.id !== activeProduct.id && p.collectionId === activeProduct.collectionId
  ).slice(0, 3);

  const handleMouseMoveZoom = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  return (
    <div className="pt-28 pb-24 bg-[#080808] text-[#F5F0E8]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Back Breadcrumb */}
        <button
          type="button"
          onClick={() => setRoute('home')}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#C6A66A] hover:text-[#D4AF70] transition-colors mb-10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.pdp.backToCatalog}</span>
        </button>

        {/* Main 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Interactive Media Stage */}
          <div className="lg:col-span-7 space-y-4">
            {/* Mode Switcher */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-[11px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                    viewMode === 'photo'
                      ? 'border-[#D4AF70] bg-[#C6A66A]/15 text-[#D4AF70]'
                      : 'border-white/10 text-[#F5F0E8]/70 hover:border-[#C6A66A]/40'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>{t.pdp.viewStudioPhoto}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-[11px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                    viewMode === '3d'
                      ? 'border-[#D4AF70] bg-[#C6A66A]/15 text-[#D4AF70]'
                      : 'border-white/10 text-[#F5F0E8]/70 hover:border-[#C6A66A]/40'
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>{t.pdp.view3DInspector}</span>
                </button>
              </div>

              {viewMode === 'photo' && (
                <button
                  type="button"
                  onClick={() => setIsZoomed((z) => !z)}
                  className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] px-3 py-1.5 border transition-colors cursor-pointer ${
                    isZoomed
                      ? 'border-[#D4AF70] text-[#D4AF70]'
                      : 'border-white/15 text-[#9E9689] hover:text-[#F5F0E8]'
                  }`}
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>{isZoomed ? 'Reset Zoom' : 'Inspect Zoom'}</span>
                </button>
              )}
            </div>

            {/* Stage Canvas */}
            {viewMode === 'photo' ? (
              <>
                <div
                  onClick={() => setIsZoomed((z) => !z)}
                  onMouseMove={handleMouseMoveZoom}
                  onMouseLeave={() => setIsZoomed(false)}
                  className={`relative aspect-square bg-[#0D0C0B] border border-[#C6A66A]/20 overflow-hidden ${
                    isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                >
                  <img
                    src={activePhoto.image}
                    alt={`${activeProduct.name} — ${activePhoto.label}`}
                    style={
                      isZoomed
                        ? {
                            transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                            transform: 'scale(2.15)',
                          }
                        : undefined
                    }
                    className={`w-full h-full transition-transform duration-300 ease-out ${activePhoto.imageClass}`}
                  />
                  <div className="pointer-events-none absolute bottom-4 left-4 bg-[#080808]/80 border border-[#C6A66A]/25 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#C6A66A]">
                    {activePhoto.label}
                  </div>
                </div>

                {/* Multi-Angle Thumbnails */}
                <div className="grid grid-cols-3 gap-4">
                  {activeProduct.gallery.map((view, idx) => (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => {
                        setSelectedGalleryIdx(idx);
                        setIsZoomed(false);
                      }}
                      className={`group text-left bg-[#151515] border transition-colors overflow-hidden cursor-pointer ${
                        idx === selectedGalleryIdx
                          ? 'border-[#D4AF70]'
                          : 'border-white/10 hover:border-[#C6A66A]/45'
                      }`}
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={view.image}
                          alt={view.label}
                          className={`w-full h-full ${view.imageClass}`}
                        />
                      </div>
                      <p className="px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-[#9E9689] group-hover:text-[#F5F0E8] truncate">
                        {view.label}
                      </p>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <Product360Viewer
                modelKind={activeProduct.modelKind}
                finishId={selectedFinish.id}
              />
            )}
          </div>

          {/* Right: Editorial Specifications & Purchase Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7">
            <div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-[#C6A66A]">
                <span>{activeProduct.categoryLabel}</span>
                <span className="font-mono-tabular text-[#9E9689]">
                  {t.pdp.reference}: {activeProduct.reference}
                </span>
              </div>

              <h1 className="mt-3 font-editorial text-4xl sm:text-5xl font-light tracking-[0.03em] text-[#F5F0E8]">
                {activeProduct.name}
              </h1>

              <div className="mt-4 flex items-baseline justify-between gap-4 pb-6 border-b border-white/10">
                <p className="font-mono-tabular text-2xl text-[#D4AF70]">
                  {formatPrice(activeProduct.priceUSD, currency, language)}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400/90">
                  <Check className="w-3.5 h-3.5" />
                  {activeProduct.stockCount <= 3 ? t.catalog.limitedStock : t.catalog.inStock}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#F5F0E8]/80 leading-relaxed">
              {activeProduct.fullDescription}
            </p>

            {/* Metal Finish Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.2em] text-[#9E9689]">
                  {t.pdp.selectMetal}
                </span>
                <span className="text-[#D4AF70]">{selectedFinish.label}</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {activeProduct.finishes.map((finish) => {
                  const active = finish.id === selectedFinish.id;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => setSelectedFinish(finish)}
                      className={`p-3 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#D4AF70] bg-[#151515]'
                          : 'border-white/10 bg-[#0D0C0B] hover:border-[#C6A66A]/45'
                      }`}
                    >
                      <span
                        className="block w-4 h-4 rounded-full border border-white/25 mb-2"
                        style={{ backgroundColor: finish.hex }}
                      />
                      <span className="block text-[11px] text-[#F5F0E8] leading-tight">
                        {finish.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.2em] text-[#9E9689]">
                  {t.pdp.selectSize}
                </span>
                <span className="font-mono-tabular text-[#F5F0E8]/80">{selectedSize}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeProduct.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[54px] px-3.5 py-2 text-xs font-mono-tabular border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'border-[#D4AF70] bg-[#C6A66A]/15 text-[#D4AF70]'
                        : 'border-white/15 text-[#F5F0E8]/75 hover:border-[#C6A66A]/45'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="pt-2 space-y-3">
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center border border-[#C6A66A]/30 bg-[#151515]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-3.5 text-[#F5F0E8]/80 hover:text-[#D4AF70] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-xs font-mono-tabular">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="p-3.5 text-[#F5F0E8]/80 hover:text-[#D4AF70] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addToCart(activeProduct, {
                      size: selectedSize,
                      finish: selectedFinish,
                      quantity,
                    })
                  }
                  className="flex-1 py-4 px-6 text-[11px] uppercase tracking-[0.24em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{t.pdp.addToBag}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(activeProduct.id)}
                className={`w-full py-3.5 text-[11px] uppercase tracking-[0.22em] border transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
                  wishlisted
                    ? 'border-[#D4AF70] text-[#D4AF70] bg-[#C6A66A]/10'
                    : 'border-white/15 text-[#F5F0E8]/85 hover:border-[#C6A66A]/50'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#D4AF70]' : ''}`} />
                <span>{wishlisted ? t.pdp.savedWishlist : t.pdp.saveWishlist}</span>
              </button>
            </div>

            {/* Materials & Details */}
            <div className="pt-6 border-t border-white/10 space-y-5 text-xs">
              <div>
                <h3 className="uppercase tracking-[0.2em] text-[#C6A66A] mb-2">
                  {t.pdp.craftsmanshipTitle}
                </h3>
                <p className="text-[#9E9689] leading-relaxed">
                  {activeProduct.craftsmanshipNotes}
                </p>
                <p className="mt-1.5 font-mono-tabular text-[#F5F0E8]/75">
                  {activeProduct.dimensions}
                </p>
              </div>

              <div>
                <h3 className="uppercase tracking-[0.2em] text-[#C6A66A] mb-2">
                  {t.pdp.materialsTitle}
                </h3>
                <ul className="space-y-1 text-[#F5F0E8]/80">
                  <li>· {selectedFinish.spec}</li>
                  {activeProduct.materials.map((m) => (
                    <li key={m}>· {m}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-[#151515] border border-[#C6A66A]/20 flex gap-3">
                <ShieldCheck className="w-4 h-4 text-[#D4AF70] shrink-0 mt-0.5" />
                <div>
                  <h4 className="uppercase tracking-[0.18em] text-[#F5F0E8] mb-1">
                    {t.pdp.shippingTitle}
                  </h4>
                  <p className="text-[#9E9689] leading-relaxed">{t.pdp.shippingBody}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Pieces */}
        {relatedProducts.length > 0 && (
          <section className="mt-24 pt-16 border-t border-[#C6A66A]/15">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#C6A66A]">
              COMPANION CREATIONS
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#F5F0E8] mb-10">
              From the {activeProduct.categoryLabel} Collection
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
