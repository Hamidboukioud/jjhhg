import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, CreditCard, Info, Lock, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  COUNTRIES,
  formatPrice,
  getPaymentProviderConfig,
} from '../services/checkoutService';
import type { OrderRecord } from '../types/jewelry';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    totals,
    currency,
    language,
    countryCode,
    setCountryCode,
    profile,
    t,
    setRoute,
    submitDemoOrder,
    scrollToSection,
  } = useStore();

  const paymentConfig = getPaymentProviderConfig();

  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [city, setCity] = useState(profile.city);
  const [address, setAddress] = useState(profile.address);
  const [postalCode, setPostalCode] = useState(profile.postalCode);
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal'>('stripe');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !city.trim() || !address.trim()) {
      setFormError('Please complete all required contact and shipping fields.');
      return;
    }
    setFormError(null);
    const created = submitDemoOrder(paymentMethod, {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      country: totals.country.name,
      city: city.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
    });
    setConfirmedOrder(created);
  };

  if (confirmedOrder) {
    return (
      <div className="pt-32 pb-24 min-h-[82vh] bg-[#080808] text-[#F5F0E8]">
        <div className="max-w-2xl mx-auto px-6">
          <div className="bg-[#151515] border border-[#C6A66A]/35 p-10 text-center space-y-6">
            <CheckCircle2 className="w-12 h-12 text-[#D4AF70] mx-auto stroke-[1.25]" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#C6A66A]">
                {confirmedOrder.orderNumber}
              </p>
              <h1 className="mt-2 font-editorial text-4xl text-[#F5F0E8]">
                {t.checkout.orderConfirmedTitle}
              </h1>
              <p className="mt-3 text-sm text-[#9E9689] leading-relaxed">
                {t.checkout.orderConfirmedBody}
              </p>
            </div>

            <div className="p-5 bg-[#080808] border border-white/10 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[#9E9689]">Client</span>
                <span>{confirmedOrder.customer.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9E9689]">Destination</span>
                <span>
                  {confirmedOrder.customer.city}, {confirmedOrder.customer.country}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/10">
                <span className="text-[#9E9689]">Recorded Total</span>
                <span className="font-mono-tabular text-[#D4AF70]">
                  {formatPrice(confirmedOrder.totalUSD, confirmedOrder.currency, language)}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => setRoute('account')}
                className="flex-1 py-3.5 text-[11px] uppercase tracking-[0.2em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors cursor-pointer"
              >
                {t.checkout.viewAccountOrders}
              </button>
              <button
                type="button"
                onClick={() => setRoute('home')}
                className="flex-1 py-3.5 text-[11px] uppercase tracking-[0.2em] border border-[#C6A66A]/40 text-[#F5F0E8] hover:border-[#D4AF70] transition-colors cursor-pointer"
              >
                {t.checkout.returnStore}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-[82vh] bg-[#080808] text-[#F5F0E8]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => setRoute('home')}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#C6A66A] hover:text-[#D4AF70] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.pdp.backToCatalog}</span>
        </button>

        <div className="border-b border-[#C6A66A]/20 pb-8 mb-10">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66A]">
            {t.checkout.eyebrow}
          </p>
          <h1 className="mt-2 font-editorial text-4xl sm:text-5xl font-light text-[#F5F0E8]">
            {t.checkout.heading}
          </h1>
        </div>

        {/* Honest Demo Checkout Disclosure */}
        <div className="mb-10 p-5 bg-[#151515] border border-[#C6A66A]/40 flex items-start gap-4">
          <Info className="w-5 h-5 text-[#D4AF70] shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed space-y-1">
            <p className="uppercase tracking-[0.2em] text-[#D4AF70] font-medium">
              {t.checkout.demoBannerTitle}
            </p>
            <p className="text-[#F5F0E8]/80">{t.checkout.demoBannerBody}</p>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="py-20 text-center border border-white/10 bg-[#151515]/50">
            <p className="font-editorial text-3xl mb-3">{t.cart.emptyTitle}</p>
            <button
              type="button"
              onClick={() => scrollToSection('jewelry-catalog')}
              className="mt-4 px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors cursor-pointer"
            >
              {t.cart.continueExploring}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Checkout Form */}
            <form
              onSubmit={handlePlaceOrder}
              className="lg:col-span-7 bg-[#151515] border border-[#C6A66A]/20 p-7 sm:p-9 space-y-8"
            >
              <div>
                <h2 className="font-editorial text-2xl text-[#F5F0E8] pb-4 border-b border-white/10 mb-6">
                  {t.checkout.contactDelivery}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      {t.checkout.fullName} *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      {t.checkout.email} *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      {t.checkout.phone} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      {t.checkout.country} *
                    </label>
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.name} ({c.estimatedDays})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      {t.checkout.city} *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      {t.checkout.address} *
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                      {t.checkout.postalCode}
                    </label>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Selection */}
              <div>
                <h2 className="font-editorial text-2xl text-[#F5F0E8] pb-4 border-b border-white/10 mb-5">
                  {t.checkout.paymentMethod}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('stripe')}
                    className={`p-4 text-left border transition-colors cursor-pointer ${
                      paymentMethod === 'stripe'
                        ? 'border-[#D4AF70] bg-[#080808]'
                        : 'border-white/15 bg-[#0D0C0B]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <CreditCard className="w-4 h-4 text-[#D4AF70]" />
                      <span className="text-[10px] font-mono-tabular text-[#9E9689]">
                        {paymentConfig.hasStripeKey ? 'Key Configured' : 'Demo Mode'}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs text-[#F5F0E8] font-medium">
                      {t.checkout.stripeLabel}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('paypal')}
                    className={`p-4 text-left border transition-colors cursor-pointer ${
                      paymentMethod === 'paypal'
                        ? 'border-[#D4AF70] bg-[#080808]'
                        : 'border-white/15 bg-[#0D0C0B]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <ShieldCheck className="w-4 h-4 text-[#D4AF70]" />
                      <span className="text-[10px] font-mono-tabular text-[#9E9689]">
                        {paymentConfig.hasPayPalKey ? 'ID Configured' : 'Demo Mode'}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs text-[#F5F0E8] font-medium">
                      {t.checkout.paypalLabel}
                    </p>
                  </button>
                </div>
              </div>

              {formError && <p className="text-xs text-rose-400">{formError}</p>}

              <button
                type="submit"
                className="w-full py-4 text-[11px] uppercase tracking-[0.24em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{t.checkout.confirmDemoOrder}</span>
              </button>
            </form>

            {/* Live Order Summary */}
            <aside className="lg:col-span-5 bg-[#151515] border border-[#C6A66A]/20 p-7 sm:p-8 space-y-6 lg:sticky lg:top-28">
              <h2 className="font-editorial text-2xl text-[#F5F0E8] pb-4 border-b border-white/10">
                {t.checkout.orderSummary}
              </h2>

              <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-3.5 text-xs">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover border border-white/10 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-editorial text-base text-[#F5F0E8] truncate">
                        {item.name}
                      </p>
                      <p className="text-[#9E9689]">
                        {item.finishLabel} · {item.size} × {item.quantity}
                      </p>
                    </div>
                    <p className="font-mono-tabular text-[#D4AF70] shrink-0">
                      {formatPrice(item.priceUSD * item.quantity, currency, language)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-5 border-t border-white/10 space-y-2.5 text-xs">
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
                  <span>
                    {t.cart.shipping} ({totals.country.estimatedDays})
                  </span>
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
                <div className="flex justify-between pt-3 border-t border-white/10 text-lg font-editorial text-[#F5F0E8]">
                  <span>{t.cart.total}</span>
                  <span className="font-mono-tabular text-[#D4AF70]">
                    {formatPrice(totals.totalUSD, currency, language)}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
