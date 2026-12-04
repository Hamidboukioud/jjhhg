import React, { useState } from 'react';
import { ArrowLeft, Check, KeyRound, Package, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COUNTRIES, formatOrderDate, formatPrice } from '../services/checkoutService';

export const AccountPage: React.FC = () => {
  const {
    profile,
    updateProfile,
    orders,
    language,
    setRoute,
    scrollToSection,
    t,
  } = useStore();

  const [form, setForm] = useState(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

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
              PRIVATE CLIENT PORTAL
            </p>
            <h1 className="mt-2 font-editorial text-4xl sm:text-5xl font-light text-[#F5F0E8]">
              {t.nav.account}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setRoute('admin')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[10px] uppercase tracking-[0.22em] border border-[#C6A66A]/35 text-[#D4AF70] hover:bg-[#C6A66A] hover:text-[#080808] transition-colors self-start sm:self-end cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>Atelier Admin Vault</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Client Details Form */}
          <div className="lg:col-span-5 bg-[#151515] border border-[#C6A66A]/20 p-7 sm:p-8">
            <div className="flex items-center gap-3 pb-5 border-b border-white/10 mb-6">
              <User className="w-4 h-4 text-[#D4AF70]" />
              <h2 className="font-editorial text-2xl">Client Preferences</h2>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                  {t.checkout.fullName}
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Elena Moreau"
                  className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                    {t.checkout.email}
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="client@example.com"
                    className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                    {t.checkout.phone}
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+33 1 42 00 00 00"
                    className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                    {t.checkout.country}
                  </label>
                  <select
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                    Preferred Ring Size
                  </label>
                  <input
                    type="text"
                    value={form.preferredSize}
                    onChange={(e) => setForm({ ...form, preferredSize: e.target.value })}
                    className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm font-mono-tabular text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#9E9689] mb-1.5">
                  {t.checkout.address}
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Street, Suite"
                  className="w-full bg-[#080808] border border-white/15 px-3.5 py-2.5 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70]"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3.5 text-[11px] uppercase tracking-[0.22em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors cursor-pointer"
              >
                Save Preferences Locally
              </button>

              {savedNotice && (
                <p className="inline-flex items-center gap-1.5 text-xs text-[#D4AF70]">
                  <Check className="w-3.5 h-3.5" />
                  <span>Client preferences updated in this browser.</span>
                </p>
              )}
            </form>
          </div>

          {/* Order History */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Package className="w-4 h-4 text-[#D4AF70]" />
                <h2 className="font-editorial text-2xl">Order Archive</h2>
              </div>
              <span className="font-mono-tabular text-xs text-[#9E9689]">
                {orders.length} {orders.length === 1 ? 'Record' : 'Records'}
              </span>
            </div>

            {orders.length === 0 ? (
              <div className="p-12 text-center border border-[#C6A66A]/15 bg-[#151515]/50">
                <p className="font-editorial text-2xl text-[#F5F0E8] mb-2">
                  No demonstration orders recorded yet
                </p>
                <p className="text-sm text-[#9E9689] mb-6">
                  Orders placed through the checkout flow will appear here with itemized details.
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('jewelry-catalog')}
                  className="px-7 py-3 text-[11px] uppercase tracking-[0.2em] border border-[#C6A66A]/45 text-[#D4AF70] hover:bg-[#C6A66A] hover:text-[#080808] transition-colors cursor-pointer"
                >
                  Browse Creations
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {orders.map((order) => (
                  <div
                    key={order.orderNumber}
                    className="bg-[#151515] border border-[#C6A66A]/20 p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                      <div>
                        <p className="font-mono-tabular text-sm text-[#D4AF70]">
                          {order.orderNumber}
                        </p>
                        <p className="text-xs text-[#9E9689] mt-0.5">
                          {formatOrderDate(order.createdAt, language)} · {order.customer.city},{' '}
                          {order.customer.country}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block px-3 py-1 text-[10px] uppercase tracking-[0.18em] border border-[#C6A66A]/35 text-[#D4AF70]">
                          {order.status}
                        </span>
                        <p className="mt-1.5 font-mono-tabular text-sm text-[#F5F0E8]">
                          {formatPrice(order.totalUSD, order.currency, language)}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-10 h-10 object-cover border border-white/10"
                            />
                            <div>
                              <p className="text-[#F5F0E8]">{item.name}</p>
                              <p className="text-[#9E9689]">
                                {item.finishLabel} · {item.size} · Qty {item.quantity}
                              </p>
                            </div>
                          </div>
                          <span className="font-mono-tabular text-[#F5F0E8]/80">
                            {formatPrice(item.priceUSD * item.quantity, order.currency, language)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
