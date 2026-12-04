import React, { useState } from 'react';
import { ArrowRight, Box, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { STANDARD_FINISHES } from '../../data/products';
import { formatPrice } from '../../services/checkoutService';
import { Product360Viewer } from './Product360Viewer';
import type { FinishOption } from '../../types/jewelry';

const FEATURED_SHOWCASE_IDS = [
  'aurelia-diamond-ring',
  'imperial-gold-necklace',
  'eternity-gold-bracelet',
  'celeste-diamond-earrings',
];

export const Atelier3DShowcase: React.FC = () => {
  const { products, currency, language, navigateToProduct, addToCart, t } = useStore();

  const showcasePieces = FEATURED_SHOWCASE_IDS.map(
    (id) => products.find((p) => p.id === id)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const fallbackPieces = showcasePieces.length > 0 ? showcasePieces : products.slice(0, 4);

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState<FinishOption>(STANDARD_FINISHES[0]);

  const activePiece = fallbackPieces[selectedIdx] ?? fallbackPieces[0];
  if (!activePiece) return null;

  return (
    <section className="py-24 sm:py-32 border-t border-[#C6A66A]/20 bg-[#080808] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 28% 50%, rgba(198,166,106,0.1) 0%, rgba(8,8,8,0) 60%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#C6A66A]">
              <Box className="w-3.5 h-3.5" />
              <span>3D HAUTE JOAILLERIE STUDIO</span>
            </div>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-light text-[#F5F0E8]">
              Sculptural Form in 360°
            </h2>
          </div>
          <p className="text-sm text-[#9E9689] max-w-md leading-relaxed">
            Rotate our signature silhouettes in real-time 3D and preview each creation across solid 18K gold and platinum finishes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Interactive 3D Stage */}
          <div className="lg:col-span-6">
            <Product360Viewer
              modelKind={activePiece.modelKind}
              finishId={selectedFinish.id}
            />
          </div>

          {/* Interactive Selector & Controls */}
          <div className="lg:col-span-6 space-y-8">
            {/* Creation Switcher Pills -> Clean Architectural List */}
            <div className="grid grid-cols-2 gap-3">
              {fallbackPieces.map((piece, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={piece.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`p-4 text-left border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#D4AF70] bg-[#151515]'
                        : 'border-white/10 bg-[#0D0C0B] hover:border-[#C6A66A]/45'
                    }`}
                  >
                    <span className="text-[10px] font-mono-tabular tracking-[0.18em] text-[#C6A66A]">
                      0{idx + 1} · {piece.categoryLabel}
                    </span>
                    <p className="mt-1 font-editorial text-xl text-[#F5F0E8] truncate">
                      {piece.name}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Piece Details */}
            <div className="p-7 bg-[#151515] border border-[#C6A66A]/20 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#C6A66A]">
                    <Sparkles className="w-3 h-3" />
                    {activePiece.reference}
                  </span>
                  <h3 className="mt-1 font-editorial text-3xl text-[#F5F0E8]">
                    {activePiece.name}
                  </h3>
                </div>
                <p className="font-mono-tabular text-xl text-[#D4AF70]">
                  {formatPrice(activePiece.priceUSD, currency, language)}
                </p>
              </div>

              <p className="text-sm text-[#9E9689] leading-relaxed">
                {activePiece.fullDescription}
              </p>

              {/* Precious Metal Finish Switcher */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="uppercase tracking-[0.2em] text-[#9E9689]">
                    {t.pdp.selectMetal}
                  </span>
                  <span className="text-[#D4AF70]">{selectedFinish.label}</span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {STANDARD_FINISHES.map((finish) => {
                    const active = finish.id === selectedFinish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setSelectedFinish(finish)}
                        className={`p-3 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#D4AF70] bg-[#080808]'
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

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(activePiece, { finish: selectedFinish })}
                  className="flex-1 py-3.5 px-6 text-[11px] uppercase tracking-[0.22em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors cursor-pointer"
                >
                  {t.catalog.addToBag}
                </button>
                <button
                  type="button"
                  onClick={() => navigateToProduct(activePiece.id)}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-6 text-[11px] uppercase tracking-[0.22em] border border-[#C6A66A]/45 text-[#F5F0E8] hover:border-[#D4AF70] hover:text-[#D4AF70] transition-colors cursor-pointer"
                >
                  <span>Full Specifications</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
