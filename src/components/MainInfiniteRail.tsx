import { useMemo } from 'react';
import type { ProductRecord } from '../lib/seed-catalog.ts';
import { InfiniteRailTrack } from './InfiniteRailTrack.tsx';

interface MainInfiniteRailProps {
  products: ProductRecord[];
  onQuickView: (product: ProductRecord) => void;
}

const TOP_CATEGORIES = new Set(['Hoodies', 'T-Shirts', 'Sweatshirts', 'Jackets']);

export function MainInfiniteRail({
  products,
  onQuickView,
}: MainInfiniteRailProps) {
  const railProducts = useMemo(() => {
    const tops = products.filter((p) => TOP_CATEGORIES.has(p.category));
    return tops.length > 0 ? tops.slice(0, 14) : products.slice(0, 12);
  }, [products]);

  return (
    <InfiniteRailTrack
      id="main-rail"
      ariaLabel="Main Upperwear Hanging Rail"
      eyebrow="01 · Upper Rail — Hoodies, Tees, Knits & Jackets"
      title={`Upperwear on the brass bar · ${railProducts.length} Pieces`}
      products={railProducts}
      onQuickView={onQuickView}
      speedPxPerSec={38}
      displayMode="hanging"
    />
  );
}
