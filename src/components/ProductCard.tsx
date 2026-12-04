import React, { useRef, useState } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../services/checkoutService';
import type { JewelryProduct } from '../types/jewelry';

interface ProductCardProps {
  product: JewelryProduct;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    currency,
    language,
    t,
    navigateToProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const wishlisted = isWishlisted(product.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 7; // ±3.5 deg horizontal 3D tilt
    const rx = -(py - 0.5) * 7; // ±3.5 deg vertical 3D tilt
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.active
          ? `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(6px)`
          : 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        transition: tilt.active
          ? 'transform 0.08s ease-out, border-color 0.4s ease'
          : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.4s ease',
      }}
      className="group relative flex flex-col bg-[#151515] border border-[#C6A66A]/15 hover:border-[#C6A66A]/55 will-change-transform"
    >
      {/* Dynamic Champagne Specular Highlight Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(212,175,112,0.14), transparent 70%)`,
        }}
      />

      {/* Editorial Frame */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0A09]">
        <button
          type="button"
          onClick={() => navigateToProduct(product.id)}
          aria-label={`Inspect ${product.name}`}
          className="w-full h-full block cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-105 ${product.cardImageClass}`}
          />
        </button>

        {/* Subtle Top Vignette & Action */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#080808]/65 to-transparent" />

        <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between">
          {product.isNew ? (
            <span className="px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] bg-[#080808]/85 border border-[#C6A66A]/40 text-[#D4AF70]">
              {t.catalog.newBadge}
            </span>
          ) : (
            <span className="text-[10px] font-mono-tabular tracking-[0.18em] text-[#9E9689] bg-[#080808]/75 px-2 py-0.5">
              {product.reference}
            </span>
          )}

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            className={`p-2 bg-[#080808]/80 border transition-colors cursor-pointer ${
              wishlisted
                ? 'border-[#D4AF70] text-[#D4AF70]'
                : 'border-white/10 text-[#F5F0E8]/75 hover:text-[#D4AF70] hover:border-[#C6A66A]/50'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-[#D4AF70]' : ''}`} />
          </button>
        </div>

        {/* Hover Add to Bag Strip */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-[#080808] via-[#080808]/85 to-transparent flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigateToProduct(product.id)}
            className="flex-1 py-2.5 text-[10px] uppercase tracking-[0.2em] border border-[#C6A66A]/40 bg-[#080808]/80 text-[#F5F0E8] hover:border-[#D4AF70] transition-colors cursor-pointer"
          >
            {t.catalog.quickInspect}
          </button>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="px-3.5 py-2.5 text-[10px] uppercase tracking-[0.2em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.catalog.addToBag}</span>
          </button>
        </div>
      </div>

      {/* Product Copy */}
      <div className="p-6 flex-1 flex flex-col justify-between relative z-10">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.22em] text-[#C6A66A]">
            <span>{product.categoryLabel}</span>
            <div className="flex items-center gap-1.5" title="Available finishes">
              {product.finishes.map((f) => (
                <span
                  key={f.id}
                  className="w-2.5 h-2.5 rounded-full border border-white/25"
                  style={{ backgroundColor: f.hex }}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigateToProduct(product.id)}
            className="mt-2 block text-left cursor-pointer"
          >
            <h3 className="font-editorial text-2xl tracking-[0.02em] text-[#F5F0E8] group-hover:text-[#D4AF70] transition-colors">
              {product.name}
            </h3>
          </button>

          <p className="mt-2 text-xs text-[#9E9689] leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="font-mono-tabular text-sm text-[#F5F0E8]">
            {formatPrice(product.priceUSD, currency, language)}
          </span>
          <span className="text-[10px] tracking-[0.16em] uppercase text-[#9E9689]">
            {product.stockCount <= 3 ? t.catalog.limitedStock : 'Ready to Ship'}
          </span>
        </div>
      </div>
    </article>
  );
};
