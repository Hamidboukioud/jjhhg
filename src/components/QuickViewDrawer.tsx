import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  FALLBACK_PRODUCT_IMAGE,
  formatUsd,
  handleProductImageError,
  type ProductRecord,
} from '../lib/seed-catalog.ts';

interface QuickViewDrawerProps {
  product: ProductRecord | null;
  onClose: () => void;
  onAddToCart: (product: ProductRecord, colorName: string, colorHex: string, image: string, size: string) => void;
  onOpenBag: () => void;
  onInquireProduct?: (product: ProductRecord) => void;
}

export function QuickViewDrawer({
  product,
  onClose,
  onAddToCart,
  onOpenBag,
  onInquireProduct,
}: QuickViewDrawerProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [viewSide, setViewSide] = useState<'front' | 'back'>('front');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedColorIdx(0);
    setSelectedSize(
      product.sizes.includes('M') ? 'M' : product.sizes[0] || 'M'
    );
    setViewSide('front');
    setJustAdded(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const activeFront =
    activeColor?.image || product.frontImage || FALLBACK_PRODUCT_IMAGE;
  const activeBack =
    activeColor?.backImage || product.backImage || activeFront;
  const displayedImage = viewSide === 'front' ? activeFront : activeBack;

  const handleAdd = () => {
    onAddToCart(
      product,
      activeColor?.name || 'Default',
      activeColor?.hex || '#38342f',
      activeFront,
      selectedSize
    );
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#332d25]/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} quick view`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-[#ded5c4] bg-[#f4efe5] shadow-2xl">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#ded5c4] bg-[#f4efe5]/95 px-6 py-4 backdrop-blur-sm">
          <span className="text-xs tracking-wider text-[#7d7263] uppercase">
            {product.category}
            {product.badge ? ` · ${product.badge}` : ''}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="cursor-pointer p-1.5 text-[#332d25] hover:bg-[#ebe3d3]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Larger Transparent Image Stage (No White Rectangle) */}
        <div className="relative flex flex-col items-center border-b border-[#ded5c4] px-6 pt-6 pb-5">
          <div className="flex h-80 w-full items-center justify-center">
            <img
              src={displayedImage}
              alt={`${product.name} ${viewSide} view in ${activeColor?.name || ''}`}
              width={product.imageWidth}
              height={product.imageHeight}
              onError={handleProductImageError}
              className="h-full w-auto object-contain drop-shadow-[0_14px_20px_rgba(51,45,37,0.18)]"
            />
          </div>

          {/* Front / Back View Toggle */}
          <div className="mt-4 flex items-center gap-1 border border-[#ded5c4] bg-[#faf6ee] p-1">
            <button
              type="button"
              onClick={() => setViewSide('front')}
              className={`cursor-pointer px-3.5 py-1.5 text-xs font-medium transition-colors ${
                viewSide === 'front'
                  ? 'bg-[#332d25] text-[#f4efe5]'
                  : 'text-[#7d7263] hover:text-[#332d25]'
              }`}
            >
              Front View
            </button>
            <button
              type="button"
              onClick={() => setViewSide('back')}
              className={`cursor-pointer px-3.5 py-1.5 text-xs font-medium transition-colors ${
                viewSide === 'back'
                  ? 'bg-[#332d25] text-[#f4efe5]'
                  : 'text-[#7d7263] hover:text-[#332d25]'
              }`}
            >
              Back View
            </button>
          </div>
        </div>

        {/* Product Info & Purchase Controls */}
        <div className="flex flex-1 flex-col gap-5 p-6">
          <div className="flex items-baseline justify-between gap-4 border-b border-[#ded5c4] pb-4">
            <h2 className="font-serif-display text-2xl font-normal text-[#332d25]">
              {product.name}
            </h2>
            <span className="font-mono text-lg font-medium text-[#332d25] tabular-nums shrink-0">
              {formatUsd(product.priceCents)}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[#5c5347]">
            {product.description}
          </p>

          {/* Color Swatches */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="tracking-wider text-[#7d7263] uppercase">
                Color
              </span>
              <span className="font-medium text-[#332d25]">
                {activeColor?.name}
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-3">
              {product.colors.map((color, idx) => {
                const active = idx === selectedColorIdx;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={`Select color ${color.name}`}
                    aria-pressed={active}
                    className={`h-8 w-8 cursor-pointer rounded-full border transition-transform ${
                      active
                        ? 'scale-105 border-[#332d25] ring-2 ring-[#8a7350] ring-offset-2 ring-offset-[#f4efe5]'
                        : 'border-[#332d25]/25 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Size Buttons */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="tracking-wider text-[#7d7263] uppercase">
                Size
              </span>
              <span className="text-[#7d7263]">
                {product.category === 'Sneakers'
                  ? 'EU whole sizes · True to fit'
                  : 'True to studio block'}
              </span>
            </div>
            <div
              className={`mt-2.5 grid gap-2 ${
                product.sizes.length >= 6 ? 'grid-cols-6' : 'grid-cols-5'
              }`}
            >
              {product.sizes.map((size) => {
                const active = size === selectedSize;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`cursor-pointer border py-2 font-mono text-xs transition-colors ${
                      active
                        ? 'border-[#332d25] bg-[#332d25] text-[#f4efe5]'
                        : 'border-[#ded5c4] bg-[#faf6ee] text-[#332d25] hover:border-[#8a7350]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add to Cart Button */}
          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={handleAdd}
              className="flex w-full cursor-pointer items-center justify-center gap-2 border border-[#332d25] bg-[#332d25] px-6 py-3.5 text-xs font-medium tracking-wider text-[#f4efe5] uppercase transition-colors hover:bg-[#4a4136]"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Added to Bag · {selectedSize}</span>
                </>
              ) : (
                <span>Add to Cart — {formatUsd(product.priceCents)}</span>
              )}
            </button>

            {justAdded && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBag();
                }}
                className="w-full cursor-pointer border border-[#8a7350] bg-[#faf6ee] px-6 py-2.5 text-xs font-medium text-[#332d25] hover:bg-[#ebe3d3]"
              >
                View Shopping Bag
              </button>
            )}

            {onInquireProduct && (
              <button
                type="button"
                onClick={() => onInquireProduct(product)}
                className="w-full cursor-pointer border border-[#ded5c4] bg-transparent px-6 py-2.5 text-xs text-[#7d7263] transition-colors hover:border-[#8a7350] hover:text-[#332d25]"
              >
                Ask Studio About This Product
              </button>
            )}
          </div>

          {/* Shipping / Returns / Care Notes */}
          <div className="space-y-2 border-t border-[#ded5c4] pt-4 text-xs leading-relaxed text-[#7d7263]">
            <p>
              <strong className="font-medium text-[#332d25]">Shipping:</strong>{' '}
              Complimentary studio dispatch on orders over $250; otherwise $15 flat courier.
            </p>
            <p>
              <strong className="font-medium text-[#332d25]">Returns:</strong>{' '}
              {product.category === 'Sneakers'
                ? 'Unworn footwear in original dust bags & box accepted within 30 days.'
                : 'Unworn garments with woven RAIL hanger tags accepted within 30 days.'}
            </p>
            <p>
              <strong className="font-medium text-[#332d25]">Care:</strong>{' '}
              {product.category === 'Sneakers'
                ? 'Brush suede dry with a crepe brush; store with unvarnished cedar shoe trees.'
                : 'Hang on broad-shouldered wooden or matte hangers between wears; cold wash or specialist wool clean.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
