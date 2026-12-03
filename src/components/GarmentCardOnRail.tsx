import {
  FALLBACK_PRODUCT_IMAGE,
  formatUsd,
  handleProductImageError,
  type ProductRecord,
} from '../lib/seed-catalog.ts';
import { SvgHanger } from './SvgHanger.tsx';

interface GarmentCardOnRailProps {
  product: ProductRecord;
  onQuickView: (product: ProductRecord) => void;
  wasDragged?: () => boolean;
}

export function GarmentCardOnRail({
  product,
  onQuickView,
  wasDragged,
}: GarmentCardOnRailProps) {
  const isTrouser = product.category === 'Pants';
  const displaySize = product.sizes.includes('M')
    ? 'M'
    : product.sizes.includes('32')
    ? '32'
    : product.sizes[Math.floor(product.sizes.length / 2)] || 'M';

  const handleClick = () => {
    if (wasDragged && wasDragged()) return;
    onQuickView(product);
  };

  return (
    <article className="garment-stage group relative z-0 flex flex-col items-center hover:z-30 focus-within:z-30">
      {/* Detailed SVG Hanger resting directly on the overhead brass rail */}
      <div className="relative z-10 -mt-[14px] w-full">
        <SvgHanger
          sizeLabel={displaySize}
          variant={isTrouser ? 'trouser' : 'garment'}
        />
      </div>

      {/* Interactive Garment Cutout — lifts 16px, zooms in scale(1.08) & flips 180° on hover */}
      <button
        type="button"
        onClick={handleClick}
        aria-label={`${product.name}, ${formatUsd(product.priceCents)}. Open Quick View`}
        className={`garment-hover-target relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a7350] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4efe5] ${
          isTrouser ? '-mt-2' : '-mt-7'
        }`}
      >
        <div className="garment-flipper aspect-[560/680] w-full">
          {/* FRONT FACE */}
          <div className="garment-face absolute inset-0 flex flex-col items-center justify-start">
            <img
              src={product.frontImage || FALLBACK_PRODUCT_IMAGE}
              alt={`${product.name} front view`}
              width={product.imageWidth}
              height={product.imageHeight}
              draggable={false}
              onError={handleProductImageError}
              className="h-full w-full object-contain drop-shadow-[0_12px_16px_rgba(51,45,37,0.16)] select-none"
            />
          </div>

          {/* BACK FACE (revealed on 180° 3D rotation) */}
          <div className="garment-face garment-face-back absolute inset-0 flex flex-col items-center justify-start">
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
              className="h-full w-full object-contain drop-shadow-[0_14px_18px_rgba(51,45,37,0.2)] select-none"
            />

            {/* Vintage label card revealed cleanly at lower edge of back view */}
            <div className="pointer-events-none absolute inset-x-3 bottom-3 border border-[#ded5c4] bg-[#f4efe5]/95 px-3 py-2.5 shadow-[0_6px_16px_rgba(51,45,37,0.12)]">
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

        {/* Quiet Caption Underneath */}
        <div className="mt-3 px-2 text-center">
          <p className="truncate font-serif-display text-[15px] font-medium text-[#332d25]">
            {product.name}
          </p>
          <p className="mt-0.5 text-xs text-[#7d7263] tabular-nums">
            <span>{product.category}</span>
            <span aria-hidden="true"> · </span>
            <span className="font-mono text-[#332d25]">
              {formatUsd(product.priceCents)}
            </span>
          </p>
        </div>
      </button>
    </article>
  );
}
