import React, { useState } from 'react';
import { Instagram, Mail } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COUNTRIES } from '../services/checkoutService';
import type { CurrencyCode, LanguageCode } from '../types/jewelry';

export const Footer: React.FC = () => {
  const {
    t,
    currency,
    setCurrency,
    language,
    setLanguage,
    countryCode,
    setCountryCode,
    setLegalDoc,
    scrollToSection,
    setRoute,
  } = useStore();

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <footer className="bg-[#080808] border-t border-[#C6A66A]/20 text-[#F5F0E8]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/10">
          {/* Maison Wordmark + Newsletter */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="font-editorial text-3xl tracking-[0.28em] font-light text-[#F5F0E8]">
                AUR
              </span>
              <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-[#C6A66A]">
                TIMELESS ELEGANCE. IN EVERY DETAIL.
              </p>
            </div>
            <div className="pt-2">
              <h3 className="font-editorial text-xl text-[#F5F0E8]">
                {t.footer.newsletterTitle}
              </h3>
              <p className="text-xs text-[#9E9689] mt-1 mb-4">
                {t.footer.newsletterSubtitle}
              </p>
              <form onSubmit={handleSubscribe} className="flex max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder={t.footer.newsletterPlaceholder}
                  className="flex-1 bg-[#151515] border border-[#C6A66A]/25 px-4 py-3 text-xs text-[#F5F0E8] placeholder:text-[#9E9689] focus:outline-none focus:border-[#D4AF70]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 text-[10px] uppercase tracking-[0.22em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors cursor-pointer"
                >
                  {t.footer.subscribe}
                </button>
              </form>
              {status === 'success' && (
                <p className="mt-2 text-xs text-[#D4AF70]">{t.footer.subscribed}</p>
              )}
              {status === 'error' && (
                <p className="mt-2 text-xs text-rose-400">{t.footer.invalidEmail}</p>
              )}
            </div>
          </div>

          {/* Maison Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#C6A66A] mb-4">
              {t.nav.collections}
            </h4>
            <ul className="space-y-2.5 text-xs text-[#F5F0E8]/75">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('collections-section')}
                  className="hover:text-[#D4AF70] transition-colors cursor-pointer"
                >
                  {t.nav.collections}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('jewelry-catalog')}
                  className="hover:text-[#D4AF70] transition-colors cursor-pointer"
                >
                  {t.nav.jewelry}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('our-story-section')}
                  className="hover:text-[#D4AF70] transition-colors cursor-pointer"
                >
                  {t.nav.ourStory}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setRoute('account')}
                  className="hover:text-[#D4AF70] transition-colors cursor-pointer"
                >
                  {t.nav.account}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setRoute('admin')}
                  className="text-[#C6A66A] hover:text-[#D4AF70] transition-colors cursor-pointer"
                >
                  Atelier Admin
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#C6A66A] mb-4">
              {t.footer.customerCare}
            </h4>
            <ul className="space-y-2.5 text-xs text-[#F5F0E8]/75">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C6A66A] shrink-0" />
                <span>{t.footer.contactInfo}</span>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('shipping')}
                  className="hover:text-[#D4AF70] transition-colors cursor-pointer"
                >
                  {t.footer.shippingReturns}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('privacy')}
                  className="hover:text-[#D4AF70] transition-colors cursor-pointer"
                >
                  {t.footer.privacyPolicy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('terms')}
                  className="hover:text-[#D4AF70] transition-colors cursor-pointer"
                >
                  {t.footer.termsConditions}
                </button>
              </li>
            </ul>
          </div>

          {/* Currency, Region & Social */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#C6A66A]">
              {t.footer.followMaison}
            </h4>
            <div className="flex items-center gap-4 text-xs text-[#F5F0E8]/80">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#D4AF70] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#D4AF70] transition-colors"
              >
                Pinterest
              </a>
            </div>

            <div className="pt-2 space-y-2.5">
              <div className="flex items-center justify-between gap-2 border border-[#C6A66A]/20 bg-[#151515] px-3 py-2">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#9E9689]">
                  Currency
                </span>
                <select
                  aria-label="Footer currency selector"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="bg-transparent text-xs font-mono-tabular text-[#D4AF70] focus:outline-none cursor-pointer"
                >
                  <option value="USD" className="bg-[#151515]">USD ($)</option>
                  <option value="EUR" className="bg-[#151515]">EUR (€)</option>
                  <option value="GBP" className="bg-[#151515]">GBP (£)</option>
                </select>
              </div>

              <div className="flex items-center justify-between gap-2 border border-[#C6A66A]/20 bg-[#151515] px-3 py-2">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#9E9689]">
                  Region
                </span>
                <select
                  aria-label="Footer country selector"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="bg-transparent text-xs text-[#F5F0E8] focus:outline-none cursor-pointer max-w-[125px] truncate"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code} className="bg-[#151515]">
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between gap-2 border border-[#C6A66A]/20 bg-[#151515] px-3 py-2">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#9E9689]">
                  Language
                </span>
                <select
                  aria-label="Footer language selector"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                  className="bg-transparent text-xs uppercase text-[#F5F0E8] focus:outline-none cursor-pointer"
                >
                  <option value="en" className="bg-[#151515]">English</option>
                  <option value="fr" className="bg-[#151515]">Français</option>
                  <option value="ar" className="bg-[#151515]">العربية</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#9E9689]">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <p className="tracking-[0.18em] uppercase text-[#C6A66A]/70">
            18K GOLD · PLATINUM 950 · FINE DIAMONDS
          </p>
        </div>
      </div>
    </footer>
  );
};
