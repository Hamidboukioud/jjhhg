import React from 'react';
import { ArrowLeft, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../services/checkoutService';

export const WishlistPage: React.FC = () => {
  const {
    products,
    wishlistIds,
    currency,
    language,
    t,
    setRoute,
    navigateToProduct,
    toggleWishlist,
    addToCart,
    scrollToSection,
  } = useStore();

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="pt-32 pb-24 min-h-[80vh] bg-[#080808] text-[#F5F0E8]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => setRoute('home')}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#C6A66A] hover:text-[#D4AF70] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.pdp.backToCatalog}</span>
        </button>

        <div className="border-b border-[#C6A66A]/20 pb-8 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66A]">
              PRIVATE SELECTION
            </p>
            <h1 className="mt-2 font-editorial text-4xl sm:text-5xl font-light text-[#F5F0E8]">
              {t.nav.wishlist}
            </h1>
          </div>
          <p className="font-mono-tabular text-xs text-[#9E9689]">
            {savedProducts.length} {savedProducts.length === 1 ? 'Creation' : 'Creations'}
          </p>
        </div>

        {savedProducts.length === 0 ? (
          <div className="py-24 text-center border border-[#C6A66A]/15 bg-[#151515]/60">
            <Heart className="w-8 h-8 text-[#C6A66A] mx-auto mb-5 stroke-[1.5]" />
            <h2 className="font-editorial text-3xl text-[#F5F0E8] mb-3">
              Your private wishlist is empty
            </h2>
            <p className="text-sm text-[#9E9689] max-w-md mx-auto mb-8">
              Select the heart icon on any creation to curate your personal AUR jewelry selection.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('jewelry-catalog')}
              className="px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors cursor-pointer"
            >
              Explore Creations
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {savedProducts.map((product) => (
              <div
                key={product.id}
                className="bg-[#151515] border border-[#C6A66A]/20 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => navigateToProduct(product.id)}
                  className="aspect-[4/3] overflow-hidden bg-[#0D0C0B] cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`w-full h-full hover:scale-105 transition-transform duration-700 ${product.cardImageClass}`}
                  />
                </button>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#C6A66A]">
                      {product.categoryLabel}
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl text-[#F5F0E8]">
                      {product.name}
                    </h3>
                    <p className="mt-2 font-mono-tabular text-sm text-[#D4AF70]">
                      {formatPrice(product.priceUSD, currency, language)}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="flex-1 py-3 text-[10px] uppercase tracking-[0.2em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{t.catalog.addToBag}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Remove from wishlist"
                      className="p-3 border border-white/15 text-[#9E9689] hover:text-[#D4AF70] hover:border-[#C6A66A]/50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
