import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COUNTRIES, formatPrice } from '../services/checkoutService';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    currency,
    language,
    countryCode,
    setCountryCode,
    promoCode,
    totals,
    t,
    updateCartQuantity,
    removeCartItem,
    applyPromoCode,
    removePromoCode,
    setRoute,
    scrollToSection,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<'valid' | 'invalid' | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const ok = applyPromoCode(promoInput);
    setPromoFeedback(ok ? 'valid' : 'invalid');
    if (ok) setPromoInput('');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[80] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/75"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            aria-label={t.cart.title}
            className="relative z-10 w-full max-w-md bg-[#0D0C0B] border-l border-[#C6A66A]/25 h-full flex flex-col text-[#F5F0E8]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#C6A66A]/15 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-[#D4AF70]" />
                <h2 className="font-editorial text-2xl tracking-[0.06em]">
                  {t.cart.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping bag"
                className="p-2 text-[#F5F0E8]/70 hover:text-[#D4AF70] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-14 h-14 border border-[#C6A66A]/25 flex items-center justify-center mb-6">
                    <ShoppingBag className="w-6 h-6 text-[#C6A66A]" />
                  </div>
                  <p className="font-editorial text-2xl text-[#F5F0E8] mb-2">
                    {t.cart.emptyTitle}
                  </p>
                  <p className="text-sm text-[#9E9689] max-w-xs mb-8">
                    {t.cart.emptySubtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      scrollToSection('jewelry-catalog');
                    }}
                    className="px-7 py-3.5 text-[11px] tracking-[0.22em] uppercase bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors cursor-pointer"
                  >
                    {t.cart.continueExploring}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 pb-6 border-b border-white/10"
                    >
                      <div className="w-20 h-24 bg-[#151515] border border-[#C6A66A]/15 overflow-hidden shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-editorial text-lg text-[#F5F0E8] leading-tight">
                              {item.name}
                            </p>
                            <p className="text-[10px] font-mono-tabular tracking-[0.18em] text-[#9E9689] mt-0.5">
                              {item.reference}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeCartItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#9E9689] hover:text-[#D4AF70] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center gap-2 text-xs text-[#F5F0E8]/75">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-white/20"
                            style={{ backgroundColor: item.finishHex }}
                          />
                          <span>{item.finishLabel}</span>
                          <span className="text-white/25">·</span>
                          <span>{item.size}</span>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#C6A66A]/25 bg-[#151515]">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#F5F0E8]/80 hover:text-[#D4AF70] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-xs font-mono-tabular">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#F5F0E8]/80 hover:text-[#D4AF70] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <p className="text-sm font-mono-tabular text-[#D4AF70]">
                            {formatPrice(item.priceUSD * item.quantity, currency, language)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Totals */}
            {cart.length > 0 && (
              <div className="px-6 py-5 bg-[#151515] border-t border-[#C6A66A]/20 space-y-4">
                {/* Destination selector for live tax & shipping */}
                <div className="flex items-center justify-between gap-3 text-xs">
                  <label htmlFor="cart-country" className="text-[#9E9689] uppercase tracking-[0.14em] text-[10px]">
                    {t.checkout.country}
                  </label>
                  <select
                    id="cart-country"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="bg-[#080808] border border-[#C6A66A]/25 px-2.5 py-1.5 text-xs text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Promo code */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#C6A66A] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        setPromoFeedback(null);
                      }}
                      placeholder={t.cart.promoPlaceholder}
                      className="w-full bg-[#080808] border border-white/15 pl-9 pr-3 py-2 text-xs text-[#F5F0E8] placeholder:text-[#9E9689] focus:outline-none focus:border-[#C6A66A]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 text-[10px] tracking-[0.18em] uppercase border border-[#C6A66A]/40 text-[#D4AF70] hover:bg-[#C6A66A] hover:text-[#080808] transition-colors cursor-pointer"
                  >
                    {t.cart.applyPromo}
                  </button>
                </form>

                {promoCode && (
                  <div className="flex items-center justify-between text-xs text-[#D4AF70]">
                    <span>
                      {t.cart.promoApplied}: <strong>{promoCode}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={removePromoCode}
                      className="underline text-[#9E9689] hover:text-[#F5F0E8]"
                    >
                      Remove
                    </button>
                  </div>
                )}
                {promoFeedback === 'invalid' && (
                  <p className="text-xs text-rose-400">{t.cart.promoInvalid}</p>
                )}

                <div className="space-y-1.5 text-xs pt-2 border-t border-white/10">
                  <div className="flex justify-between text-[#F5F0E8]/75">
                    <span>{t.cart.subtotal}</span>
                    <span className="font-mono-tabular">
                      {formatPrice(totals.subtotalUSD, currency, language)}
                    </span>
                  </div>
                  {totals.discountUSD > 0 && (
                    <div className="flex justify-between text-[#D4AF70]">
                      <span>{t.cart.discount}</span>
                      <span className="font-mono-tabular">
                        -{formatPrice(totals.discountUSD, currency, language)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#F5F0E8]/75">
                    <span>{t.cart.shipping}</span>
                    <span className="font-mono-tabular">
                      {totals.shippingUSD === 0
                        ? t.cart.complimentary
                        : formatPrice(totals.shippingUSD, currency, language)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#F5F0E8]/75">
                    <span>{t.cart.estimatedTax}</span>
                    <span className="font-mono-tabular">
                      {formatPrice(totals.taxUSD, currency, language)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-white/10 text-base font-editorial text-[#F5F0E8]">
                    <span>{t.cart.total}</span>
                    <span className="font-mono-tabular text-[#D4AF70]">
                      {formatPrice(totals.totalUSD, currency, language)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    setRoute('checkout');
                  }}
                  className="w-full py-3.5 text-[11px] tracking-[0.24em] uppercase bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors cursor-pointer"
                >
                  {t.cart.proceedCheckout}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
