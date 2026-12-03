import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/bissaraData.ts';

interface NavbarProps {
  cartCount: number;
  onOrderClick: () => void;
}

const NAV_LINKS = [
  { href: '#hero', label: 'الرئيسية' },
  { href: '#menu', label: 'المينيو' },
  { href: '#story', label: 'قصتنا' },
  { href: '#reviews', label: 'آراء الزبناء' },
  { href: '#contact', label: 'تواصل معنا' },
] as const;

export function Navbar({ cartCount, onOrderClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:gap-8 sm:px-6 ${
          scrolled
            ? 'border-[#DFCFAF] bg-[#FBF5E8]/95 text-[#2A1C11] shadow-[0_10px_30px_rgba(42,28,17,0.14)] backdrop-blur-md'
            : 'border-white/15 bg-[#1D130A]/70 text-[#FBF5E8] backdrop-blur-md'
        }`}
      >
        {/* Zone 1: Brand Wordmark (Single clean element) */}
        <a
          href="#hero"
          className="font-brand-latin text-2xl font-bold tracking-[0.12em] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 sm:text-[1.65rem]"
        >
          {RESTAURANT_CONFIG.brandLatin}
        </a>

        {/* Zone 2: 5 Clean Single-Line Navigation Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-6 text-sm font-medium md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-center after:scale-x-0 after:bg-[#E0A422] after:transition-transform after:duration-200 hover:after:scale-x-100 ${
                scrolled
                  ? 'text-[#4B3624] hover:text-[#2A1C11]'
                  : 'text-[#FBF5E8]/90 hover:text-[#F3CA62]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOrderClick}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C2592B] px-4 py-2 text-xs font-bold text-[#FBF5E8] shadow-sm transition-colors duration-200 hover:bg-[#9B421B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A422] whitespace-nowrap shrink-0 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span>طلب دابا</span>
            {cartCount > 0 && (
              <span className="font-mono-num rounded-md bg-[#2A1C11]/85 px-1.5 py-0.5 text-[11px] font-semibold text-[#F3CA62] tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-colors md:hidden ${
              scrolled
                ? 'border-[#DFCFAF] bg-[#F4EAD3] text-[#2A1C11]'
                : 'border-white/20 bg-white/10 text-[#FBF5E8]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="قائمة الجوال"
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[#DFCFAF] bg-[#FBF5E8]/98 p-4 text-[#2A1C11] shadow-xl backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#DFCFAF]/70">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between px-2 py-2.5 text-sm font-semibold text-[#2A1C11] hover:text-[#C2592B]"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#705843]" aria-hidden="true">
                    ←
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
