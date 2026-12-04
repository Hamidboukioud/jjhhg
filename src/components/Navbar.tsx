import React, { useEffect, useState } from 'react';
import { Heart, KeyRound, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import type { CurrencyCode, LanguageCode } from '../types/jewelry';

export const Navbar: React.FC = () => {
  const {
    route,
    t,
    currency,
    language,
    wishlistIds,
    cartItemCount,
    setRoute,
    scrollToSection,
    setCartOpen,
    setSearchOpen,
    setCurrency,
    setLanguage,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isSolid = scrolled || route !== 'home';

  const handleNavClick = (target: 'top' | 'collections-section' | 'jewelry-catalog' | 'our-story-section') => {
    setMobileOpen(false);
    scrollToSection(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          isSolid
            ? 'bg-[#080808]/95 border-b border-[#C6A66A]/20 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.65)]'
            : 'bg-gradient-to-b from-[#080808]/80 via-[#080808]/35 to-transparent py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Left: AUR Maison Logo */}
          <div className="flex items-center gap-4 min-w-[120px]">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-1.5 text-[#F5F0E8] hover:text-[#D4AF70] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('top')}
              className="group inline-flex flex-col items-start text-left cursor-pointer"
            >
              <span className="font-editorial text-[26px] sm:text-[30px] tracking-[0.28em] font-light text-[#F5F0E8] leading-none group-hover:text-[#D4AF70] transition-colors">
                AUR
              </span>
              <span className="h-[1px] w-0 group-hover:w-full bg-[#C6A66A] transition-all duration-500 mt-1" />
            </button>
          </div>

          {/* Center: Desktop Primary Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-10"
          >
            <button
              type="button"
              onClick={() => handleNavClick('top')}
              className="text-[11px] uppercase tracking-[0.24em] text-[#F5F0E8]/90 hover:text-[#D4AF70] transition-colors cursor-pointer"
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('collections-section')}
              className="text-[11px] uppercase tracking-[0.24em] text-[#F5F0E8]/90 hover:text-[#D4AF70] transition-colors cursor-pointer"
            >
              {t.nav.collections}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('jewelry-catalog')}
              className="text-[11px] uppercase tracking-[0.24em] text-[#F5F0E8]/90 hover:text-[#D4AF70] transition-colors cursor-pointer"
            >
              {t.nav.jewelry}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('our-story-section')}
              className="text-[11px] uppercase tracking-[0.24em] text-[#F5F0E8]/90 hover:text-[#D4AF70] transition-colors cursor-pointer"
            >
              {t.nav.ourStory}
            </button>
          </nav>

          {/* Right: Utility Actions + Compact Currency/Locale */}
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden xl:flex items-center gap-2 pr-3 border-r border-[#C6A66A]/20">
              <select
                aria-label="Currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="bg-transparent text-[11px] font-mono-tabular tracking-[0.14em] text-[#C6A66A] hover:text-[#F5F0E8] focus:outline-none cursor-pointer"
              >
                <option value="USD" className="bg-[#151515] text-[#F5F0E8]">USD</option>
                <option value="EUR" className="bg-[#151515] text-[#F5F0E8]">EUR</option>
                <option value="GBP" className="bg-[#151515] text-[#F5F0E8]">GBP</option>
              </select>
              <span className="text-[#C6A66A]/30 text-xs">/</span>
              <select
                aria-label="Language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-[11px] tracking-[0.14em] uppercase text-[#F5F0E8]/80 hover:text-[#D4AF70] focus:outline-none cursor-pointer"
              >
                <option value="en" className="bg-[#151515] text-[#F5F0E8]">EN</option>
                <option value="fr" className="bg-[#151515] text-[#F5F0E8]">FR</option>
                <option value="ar" className="bg-[#151515] text-[#F5F0E8]">AR</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t.nav.search}
              className="p-1.5 text-[#F5F0E8]/90 hover:text-[#D4AF70] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.5]" />
            </button>

            <button
              type="button"
              onClick={() => setRoute('account')}
              aria-label={t.nav.account}
              className={`p-1.5 transition-colors cursor-pointer ${
                route === 'account' ? 'text-[#D4AF70]' : 'text-[#F5F0E8]/90 hover:text-[#D4AF70]'
              }`}
            >
              <User className="w-[18px] h-[18px] stroke-[1.5]" />
            </button>

            <button
              type="button"
              onClick={() => setRoute('wishlist')}
              aria-label={t.nav.wishlist}
              className={`relative p-1.5 transition-colors cursor-pointer ${
                route === 'wishlist' ? 'text-[#D4AF70]' : 'text-[#F5F0E8]/90 hover:text-[#D4AF70]'
              }`}
            >
              <Heart className="w-[18px] h-[18px] stroke-[1.5]" />
              {wishlistIds.length > 0 && (
                <span className="absolute -top-0.5 -right-1 min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full bg-[#C6A66A] text-[#080808] text-[9px] font-mono-tabular font-medium">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setRoute('admin')}
              aria-label="Atelier Admin"
              title="Atelier Admin"
              className={`p-1.5 transition-colors cursor-pointer ${
                route === 'admin' ? 'text-[#D4AF70]' : 'text-[#F5F0E8]/70 hover:text-[#D4AF70]'
              }`}
            >
              <KeyRound className="w-[17px] h-[17px] stroke-[1.5]" />
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={t.nav.bag}
              className="relative p-1.5 text-[#F5F0E8]/90 hover:text-[#D4AF70] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.5]" />
              {cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-1 min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full bg-[#D4AF70] text-[#080808] text-[9px] font-mono-tabular font-medium">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#080808]/95 flex flex-col justify-between p-8"
          >
            <div className="flex items-center justify-between border-b border-[#C6A66A]/20 pb-5">
              <span className="font-editorial text-2xl tracking-[0.28em] text-[#F5F0E8]">
                AUR
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 text-[#F5F0E8] hover:text-[#D4AF70]"
              >
                <X className="w-6 h-6 stroke-[1.5]" />
              </button>
            </div>

            <nav className="flex flex-col gap-7 my-auto">
              <button
                type="button"
                onClick={() => handleNavClick('top')}
                className="text-left font-editorial text-3xl tracking-[0.08em] text-[#F5F0E8] hover:text-[#D4AF70]"
              >
                {t.nav.home}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('collections-section')}
                className="text-left font-editorial text-3xl tracking-[0.08em] text-[#F5F0E8] hover:text-[#D4AF70]"
              >
                {t.nav.collections}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('jewelry-catalog')}
                className="text-left font-editorial text-3xl tracking-[0.08em] text-[#F5F0E8] hover:text-[#D4AF70]"
              >
                {t.nav.jewelry}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('our-story-section')}
                className="text-left font-editorial text-3xl tracking-[0.08em] text-[#F5F0E8] hover:text-[#D4AF70]"
              >
                {t.nav.ourStory}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setRoute('wishlist');
                }}
                className="text-left font-editorial text-2xl tracking-[0.08em] text-[#C6A66A]"
              >
                {t.nav.wishlist} ({wishlistIds.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setRoute('account');
                }}
                className="text-left font-editorial text-2xl tracking-[0.08em] text-[#C6A66A]"
              >
                {t.nav.account}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setRoute('admin');
                }}
                className="text-left font-editorial text-2xl tracking-[0.08em] text-[#C6A66A]/80"
              >
                Atelier Admin
              </button>
            </nav>

            <div className="pt-6 border-t border-[#C6A66A]/20 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {(['USD', 'EUR', 'GBP'] as CurrencyCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`px-2.5 py-1 text-xs font-mono-tabular border transition-colors ${
                      currency === code
                        ? 'border-[#D4AF70] text-[#D4AF70]'
                        : 'border-white/15 text-[#F5F0E8]/60'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                {(['en', 'fr', 'ar'] as LanguageCode[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    className={`px-2.5 py-1 text-xs uppercase border transition-colors ${
                      language === lang
                        ? 'border-[#D4AF70] text-[#D4AF70]'
                        : 'border-white/15 text-[#F5F0E8]/60'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
