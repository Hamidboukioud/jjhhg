import { useMemo } from 'react';
import {
  FALLBACK_PRODUCT_IMAGE,
  formatUsd,
  GARMENT_CATEGORIES,
  handleProductImageError,
  type GarmentCategory,
  type ProductRecord,
} from '../lib/seed-catalog.ts';
import { SvgHanger } from './SvgHanger.tsx';

interface CollectionTilesAndGridProps {
  products: ProductRecord[];
  activeCategory: 'All' | GarmentCategory;
  onChangeCategory: (category: 'All' | GarmentCategory) => void;
  onQuickView: (product: ProductRecord) => void;
}

const COLLECTION_SUMMARIES: Record<GarmentCategory, string> = {
  Hoodies: '480–500 GSM loopback & thermal fleece',
  'T-Shirts': 'Dry-spun organic & slub cotton jersey',
  Sweatshirts: '7-gauge merino rib & architectural crewnecks',
  Jackets: 'Double-faced wool, field parka & Kurashiki canvas',
  Pants: 'Cavalry wool twill, fatigue sateen & Japanese selvedge',
  Sneakers: 'Full-grain calfskin court trainers & suede-mesh runners',
};

export function CollectionTilesAndGrid({
  products,
  activeCategory,
  onChangeCategory,
  onQuickView,
}: CollectionTilesAndGridProps) {
  const categoryItems = useMemo(() => {
    const categories: GarmentCategory[] = [
      'Hoodies',
      'T-Shirts',
      'Sweatshirts',
      'Jackets',
      'Pants',
      'Sneakers',
    ];
    return categories.map((cat) => {
      const list = products.filter((p) => p.category === cat);
      return {
        category: cat,
        count: list.length,
        leadProduct: list[0],
        subtitle: COLLECTION_SUMMARIES[cat],
      };
    });
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  const handleTileClick = (cat: GarmentCategory) => {
    onChangeCategory(cat);
    const shopEl = document.getElementById('shop');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Category Collection Tiles */}
      <section
        id="collections"
        aria-label="Category Collections"
        className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 md:px-12"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#ded5c4] pb-4">
          <div>
            <p className="text-xs tracking-wider text-[#7d7263] uppercase">
              Wardrobe Taxonomy
            </p>
            <h2 className="mt-1 font-serif-display text-2xl font-normal text-[#332d25] md:text-3xl">
              Collections by silhouette
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {categoryItems.map(({ category, count, leadProduct, subtitle }) => (
            <button
              key={category}
              type="button"
              onClick={() => handleTileClick(category)}
              className="group flex cursor-pointer flex-col justify-between border border-[#ded5c4] bg-[#faf6ee] p-5 text-left transition-colors duration-200 hover:border-[#8a7350] hover:bg-[#f4efe5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a7350]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-serif-display text-lg font-medium text-[#332d25] group-hover:underline underline-offset-4">
                  {category}
                </span>
                <span className="font-mono text-xs text-[#7d7263] tabular-nums">
                  {count}
                </span>
              </div>

              {leadProduct && (
                <div className="my-5 flex h-44 items-center justify-center">
                  <img
                    src={leadProduct.frontImage || FALLBACK_PRODUCT_IMAGE}
                    alt={`${category} representative piece`}
                    width={leadProduct.imageWidth}
                    height={leadProduct.imageHeight}
                    onError={handleProductImageError}
                    className="h-full w-auto object-contain drop-shadow-[0_8px_12px_rgba(51,45,37,0.14)] transition-transform duration-300 group-hover:scale-[1.08]"
                  />
                </div>
              )}

              <p className="text-xs leading-relaxed text-[#7d7263]">
                {subtitle}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid with Category Filters */}
      <section
        id="shop"
        aria-label="Shop All Pieces"
        className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 md:px-12"
      >
        <div className="flex flex-col gap-6 border-b border-[#ded5c4] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs tracking-wider text-[#7d7263] uppercase">
              Full Archive · {filteredProducts.length} Pieces
            </p>
            <h2 className="mt-1 font-serif-display text-2xl font-normal text-[#332d25] md:text-3xl">
              Shop the rack & bench
            </h2>
          </div>

          {/* Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter catalog by category"
            className="flex flex-wrap items-center gap-1.5 border border-[#ded5c4] bg-[#faf6ee] p-1"
          >
            {GARMENT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? products.length
                  : products.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onChangeCategory(category)}
                  className={`cursor-pointer px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a7350] ${
                    isActive
                      ? 'bg-[#332d25] text-[#f4efe5]'
                      : 'text-[#7d7263] hover:text-[#332d25]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const isSneaker = product.category === 'Sneakers';
            const isTrouser = product.category === 'Pants';
            const defaultSize = product.sizes.includes('M')
              ? 'M'
              : product.sizes[0] || 'M';

            return (
              <article
                key={product.id}
                className="garment-stage group relative z-0 flex flex-col border-b border-[#ded5c4] pb-6 hover:z-20 focus-within:z-20"
              >
                {!isSneaker ? (
                  <>
                    {/* Thin brass rail segment per hanging garment card */}
                    <div className="brass-rail-bar w-full" aria-hidden="true" />
                    <div className="relative z-10 -mt-[14px]">
                      <SvgHanger
                        sizeLabel={defaultSize}
                        variant={isTrouser ? 'trouser' : 'garment'}
                      />
                    </div>
                  </>
                ) : (
                  <div className="flex h-[54px] items-end justify-between border-b border-[#ded5c4] pb-2">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#8a7350] uppercase">
                      Studio Bench
                    </span>
                    <span className="font-mono text-[10px] text-[#7d7263]">
                      EU {product.sizes[0]}–{product.sizes[product.sizes.length - 1]}
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onQuickView(product)}
                  aria-label={`Quick view ${product.name}`}
                  className={`garment-hover-target relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a7350] ${
                    isSneaker
                      ? 'mt-4 flex flex-1 flex-col justify-end'
                      : isTrouser
                      ? '-mt-2'
                      : '-mt-7'
                  }`}
                >
                  <div
                    className={`garment-flipper w-full ${
                      isSneaker ? 'aspect-[560/680]' : 'aspect-[560/680]'
                    }`}
                  >
                    <div
                      className={`garment-face absolute inset-0 flex justify-center ${
                        isSneaker ? 'items-end pb-4' : 'items-center'
                      }`}
                    >
                      <img
                        src={product.frontImage || FALLBACK_PRODUCT_IMAGE}
                        alt={`${product.name} front`}
                        width={product.imageWidth}
                        height={product.imageHeight}
                        draggable={false}
                        onError={handleProductImageError}
                        className="h-full w-full object-contain drop-shadow-[0_10px_14px_rgba(51,45,37,0.16)]"
                      />
                    </div>
                    <div
                      className={`garment-face garment-face-back absolute inset-0 flex justify-center ${
                        isSneaker ? 'items-end pb-4' : 'items-center'
                      }`}
                    >
                      <img
                        src={
                          product.backImage ||
                          product.frontImage ||
                          FALLBACK_PRODUCT_IMAGE
                        }
                        alt={`${product.name} back`}
                        width={product.imageWidth}
                        height={product.imageHeight}
                        draggable={false}
                        onError={handleProductImageError}
                        className="h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(51,45,37,0.2)]"
                      />
                      <div className="pointer-events-none absolute inset-x-3 bottom-3 border border-[#ded5c4] bg-[#f4efe5]/95 px-3 py-2 shadow-sm">
                        <div className="flex items-center justify-between text-[10px] tracking-wider text-[#7d7263] uppercase">
                          <span>Back view</span>
                          <span className="font-medium text-[#8a7350]">
                            Quick view
                          </span>
                        </div>
                        <div className="mt-1 flex items-baseline justify-between gap-2">
                          <span className="truncate font-serif-display text-sm text-[#332d25]">
                            {product.name}
                          </span>
                          <span className="font-mono text-xs text-[#332d25] tabular-nums">
                            {formatUsd(product.priceCents)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>

                {isSneaker && (
                  <div
                    className="mb-1 w-full border-t-2 border-[#8a7350] bg-gradient-to-b from-[#d8ccb8] to-[#c4b49a] py-0.5 shadow-xs"
                    aria-hidden="true"
                  />
                )}

                {/* Metadata below cutout */}
                <div className="mt-3 flex flex-1 flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#7d7263]">
                      <span>
                        {product.category}
                        {product.badge ? ` · ${product.badge}` : ''}
                      </span>
                      <span className="font-mono text-xs font-medium text-[#332d25] tabular-nums">
                        {formatUsd(product.priceCents)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="mt-1 cursor-pointer text-left font-serif-display text-base font-medium text-[#332d25] hover:underline underline-offset-4"
                    >
                      {product.name}
                    </button>
                  </div>

                  {/* Color Swatches */}
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {product.colors.map((color) => (
                        <span
                          key={color.name}
                          title={color.name}
                          className="h-3.5 w-3.5 rounded-full border border-[#332d25]/25"
                          style={{ backgroundColor: color.hex }}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="cursor-pointer text-xs text-[#8a7350] hover:text-[#332d25] hover:underline underline-offset-4"
                    >
                      Quick view
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
