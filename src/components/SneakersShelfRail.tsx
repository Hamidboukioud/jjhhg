import { useMemo } from 'react';
import type { ProductRecord } from '../lib/seed-catalog.ts';
import { InfiniteRailTrack } from './InfiniteRailTrack.tsx';

interface SneakersShelfRailProps {
  products: ProductRecord[];
  onQuickView: (product: ProductRecord) => void;
}

export function SneakersShelfRail({
  products,
  onQuickView,
}: SneakersShelfRailProps) {
  const sneakerProducts = useMemo(
    () => products.filter((p) => p.category === 'Sneakers'),
    [products]
  );

  return (
    <InfiniteRailTrack
      id="sneakers-rail"
      ariaLabel="Sneakers Footwear Display Ledge"
      eyebrow="03 · Lower Ledge — Nike, Air Max Plus TN, Jordan & Adidas"
      title="Footwear on the ledge."
      subtitle={`Nike Dunk, Air Max Plus TN, Air Jordan 4 & Adidas Samba silhouettes gliding right-to-left (${sneakerProducts.length} pairs).`}
      products={sneakerProducts}
      onQuickView={onQuickView}
      speedPxPerSec={38}
      displayMode="ledge"
    />
  );
}
