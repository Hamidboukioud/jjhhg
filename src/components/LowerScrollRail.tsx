import { useMemo } from 'react';
import type { ProductRecord } from '../lib/seed-catalog.ts';
import { InfiniteRailTrack } from './InfiniteRailTrack.tsx';

interface LowerScrollRailProps {
  products: ProductRecord[];
  onQuickView: (product: ProductRecord) => void;
}

export function LowerScrollRail({
  products,
  onQuickView,
}: LowerScrollRailProps) {
  const pantsProducts = useMemo(
    () => products.filter((p) => p.category === 'Pants'),
    [products]
  );

  return (
    <InfiniteRailTrack
      id="pants-rail"
      ariaLabel="Trousers and Denim Hanging Rail"
      eyebrow="02 · Middle Rail — Trousers & Denim"
      title="Trousers clamped below."
      subtitle={`Wide fatigue twills, selvedge denim & pleated cavalry wool — all ${pantsProducts.length} pairs gliding right-to-left.`}
      products={pantsProducts}
      onQuickView={onQuickView}
      speedPxPerSec={36}
      displayMode="hanging"
    />
  );
}
