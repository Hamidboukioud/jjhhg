import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../services/checkoutService';

const QUICK_TERMS = ['Diamond Ring', 'Imperial', 'Pearl', 'Tennis Bracelet', 'Drop Earrings', 'Cuff'];

export const SearchOverlay: React.FC = () => {
  const { products, isSearchOpen, setSearchOpen, navigateToProduct, currency, language } = useStore();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.reference.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.materials.some((m) => m.toLowerCase().includes(q))
    );
  }, [products, query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] bg-[#080808]/95 overflow-y-auto"
        >
          <div className="max-w-5xl mx-auto px-6 py-10 sm:py-16">
            <div className="flex items-center justify-between pb-6 border-b border-[#C6A66A]/25">
              <div className="flex items-center gap-4 flex-1">
                <Search className="w-5 h-5 text-[#C6A66A]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search creations, references, materials..."
                  className="w-full bg-transparent text-xl sm:text-3xl font-editorial text-[#F5F0E8] placeholder:text-[#9E9689]/60 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-2 text-[#F5F0E8]/70 hover:text-[#D4AF70] transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Suggestions */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#9E9689] mr-2">
                Suggested:
              </span>
              {QUICK_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-3 py-1.5 text-xs border border-[#C6A66A]/25 text-[#F5F0E8]/85 hover:border-[#D4AF70] hover:text-[#D4AF70] transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>

            {/* Results */}
            <div className="mt-10">
              {results.length === 0 ? (
                <div className="py-16 text-center border border-white/10 bg-[#151515]/50">
                  <p className="font-editorial text-2xl text-[#F5F0E8] mb-2">
                    No matching creations found
                  </p>
                  <p className="text-sm text-[#9E9689]">
                    Try searching by piece name, gold alloy, or AUR reference number.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {results.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => navigateToProduct(product.id)}
                      className="group text-left bg-[#151515] border border-[#C6A66A]/15 hover:border-[#D4AF70]/50 transition-colors overflow-hidden cursor-pointer"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-[#0D0C0B]">
                        <img
                          src={product.image}
                          alt={product.name}
                          className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${product.cardImageClass}`}
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-[10px] font-mono-tabular tracking-[0.18em] text-[#C6A66A]">
                          {product.categoryLabel}
                        </p>
                        <h3 className="font-editorial text-lg text-[#F5F0E8] mt-1 group-hover:text-[#D4AF70] transition-colors">
                          {product.name}
                        </h3>
                        <div className="mt-3 flex items-center justify-between text-xs">
                          <span className="font-mono-tabular text-[#F5F0E8]/85">
                            {formatPrice(product.priceUSD, currency, language)}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C6A66A] group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
