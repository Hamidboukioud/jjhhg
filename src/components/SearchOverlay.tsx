import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  FALLBACK_PRODUCT_IMAGE,
  formatUsd,
  GARMENT_CATEGORIES,
  handleProductImageError,
  type GarmentCategory,
  type ProductRecord,
} from '../lib/seed-catalog.ts';

interface SearchOverlayProps {
  isOpen: boolean;
  products: ProductRecord[];
  onClose: () => void;
  onQuickView: (product: ProductRecord) => void;
  onSelectCategoryShortcut: (category: GarmentCategory) => void;
}

export function SearchOverlay({
  isOpen,
  products,
  onClose,
  onQuickView,
  onSelectCategoryShortcut,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 12);
    return products.filter((p) => {
      const hay = [
        p.name,
        p.category,
        p.description,
        ...p.colors.map((c) => c.name),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [products, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#332d25]/40 px-4 pt-16 pb-10 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Search garments"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[80vh] w-full max-w-2xl flex-col border border-[#ded5c4] bg-[#f4efe5] shadow-2xl">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[#ded5c4] px-5 py-4">
          <Search className="h-4 w-4 shrink-0 text-[#7d7263]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by garment, category, description, or color..."
            className="w-full bg-transparent text-sm text-[#332d25] placeholder:text-[#7d7263] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="cursor-pointer p-1 text-[#332d25] hover:bg-[#ebe3d3]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Category Shortcuts */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#ded5c4] bg-[#faf6ee] px-5 py-3 text-xs">
          <span className="text-[#7d7263]">Categories:</span>
          {GARMENT_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                onSelectCategoryShortcut(cat as GarmentCategory);
                onClose();
              }}
              className="cursor-pointer border border-[#ded5c4] bg-[#f4efe5] px-2.5 py-1 text-[#332d25] hover:border-[#8a7350]"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="mb-3 text-xs text-[#7d7263] tabular-nums">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </p>

          {results.length === 0 ? (
            <div className="border border-[#ded5c4] bg-[#faf6ee] p-8 text-center text-sm text-[#7d7263]">
              No garments matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="divide-y divide-[#ded5c4]">
              {results.map((product) => (
                <li key={product.id} className="py-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onQuickView(product);
                    }}
                    className="group flex w-full cursor-pointer items-center gap-4 text-left"
                  >
                    <div className="flex h-16 w-14 shrink-0 items-center justify-center">
                      <img
                        src={product.frontImage || FALLBACK_PRODUCT_IMAGE}
                        alt={product.name}
                        onError={handleProductImageError}
                        className="h-full w-auto object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-[#7d7263] uppercase">
                        {product.category}
                      </p>
                      <p className="truncate font-serif-display text-base text-[#332d25] group-hover:underline underline-offset-4">
                        {product.name}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#332d25] tabular-nums">
                      {formatUsd(product.priceCents)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
