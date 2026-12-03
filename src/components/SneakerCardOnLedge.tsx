import {
  FALLBACK_PRODUCT_IMAGE,
  formatUsd,
  handleProductImageError,
  type ProductRecord,
} from '../lib/seed-catalog.ts';

interface SneakerCardOnLedgeProps {
  product: ProductRecord;
  onQuickView: (product: ProductRecord) => void;
  wasDragged?: () => boolean;
}

export function SneakerCardOnLedge({
  product,
  onQuickView,
  wasDragged,
}: SneakerCardOnLedgeProps) {
  const sizeRange =
    product.sizes.length >= 2
      ? `EU ${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`
      : product.sizes[0] || 'EU 42';

  const handleClick = () => {
    if (wasDragged && wasDragged()) return;
    onQuickView(product);
  };

  return (
    <article className="garment-stage group relative z-0 flex flex-col items-center hover:z-30 focus-within:z-30">
      {/* Interactive Transparent Sneaker Cutout — lifts 16px, zooms scale(1.08) & flips 180° on hover */}
      <button
        type="button"
        onClick={handleClick}
        aria-label={`${product.name}, ${formatUsd(product.priceCents)}. Open Quick View`}
        className="garment-hover-target relative block w-full cursor-pointer pt-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a7350] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5]"
      >
        <div className="garment-flipper aspect-[560/420] w-full">
          {/* FRONT PROFILE */}
          <div className="garment-face absolute inset-0 flex items-end justify-center px-2 pb-1">
            <img
              src={product.frontImage || FALLBACK_PRODUCT_IMAGE}
              alt={`${product.name} side profile`}
              width={product.imageWidth}
              height={product.imageHeight}
              draggable={false}
              onError={handleProductImageError}
              className="h-full w-full object-contain object-bottom drop-shadow-[0_12px_16px_rgba(51,45,37,0.2)] select-none"
            />
          </div>

          {/* OPPOSITE PROFILE (revealed on 180° 3D rotation) */}
          <div className="garment-face garment-face-back absolute inset-0 flex items-end justify-center px-2 pb-1">
            <img
              src={
                product.backImage ||
                product.frontImage ||
                FALLBACK_PRODUCT_IMAGE
              }
              alt={`${product.name} back view`}
              width={product.imageWidth}
              height={product.imageHeight}
              draggable={false}
              onError={handleProductImageError}
              className="h-full w-full object-contain object-bottom drop-shadow-[0_14px_18px_rgba(51,45,37,0.22)] select-none"
            />

            <div className="pointer-events-none absolute inset-x-3 bottom-2 border border-[#ded5c4] bg-[#f4efe5]/95 px-3 py-2 shadow-[0_6px_16px_rgba(51,45,37,0.12)]">
              <div className="flex items-center justify-between gap-2 text-[10px] tracking-wider text-[#7d7263] uppercase">
                <span>Back view</span>
                <span className="font-medium text-[#8a7350]">Quick view</span>
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <span className="truncate font-serif-display text-sm font-medium text-[#332d25]">
                  {product.name}
                </span>
                <span className="font-mono text-xs font-medium text-[#332d25] tabular-nums shrink-0">
                  {formatUsd(product.priceCents)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </button>

      {/* Architectural Brushed-Brass Shoe Ledge directly under each pair */}
      <div
        className="relative z-10 w-[92%] border-t-2 border-[#8a7350] bg-gradient-to-b from-[#d8ccb8] to-[#c4b49a] py-0.5 shadow-[0_3px_8px_rgba(51,45,37,0.14)]"
        aria-hidden="true"
      />

      {/* Caption */}
      <div className="mt-3 w-full px-2 text-center">
        <p className="truncate font-serif-display text-[15px] font-medium text-[#332d25]">
          {product.name}
        </p>
        <p className="mt-0.5 text-xs text-[#7d7263] tabular-nums">
          <span>{sizeRange}</span>
          <span aria-hidden="true"> · </span>
          <span className="font-mono text-[#332d25]">
            {formatUsd(product.priceCents)}
          </span>
        </p>
      </div>
    </article>
  );
}
