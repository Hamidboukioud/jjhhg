import { Instagram, MessageCircle, Share2 } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/bissaraData.ts';

export function Footer() {
  const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.whatsappPhonePlaceholder}`;

  return (
    <footer className="border-t border-[#DFCFAF] bg-[#21150C] text-[#F4EAD3]">
      <div className="zellige-hairline opacity-70" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="font-brand-latin text-3xl font-bold tracking-[0.14em] text-[#E0A422]">
              {RESTAURANT_CONFIG.brandLatin}
            </span>
            <p className="mt-2 font-display-ar text-xl font-bold text-[#FBF5E8]">
              {RESTAURANT_CONFIG.footerSlogan}
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#F4EAD3]/75 sm:text-sm">
              بصارة مغربية بلدية محضّرة يومياً بالفول البلدي وزيت الزيتون البكر
              والكمون، تُقدم سخونة فجبانية تقليدية وبنّة زمان.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#FBF5E8]">روابط سريعة</h3>
            <ul className="mt-3 space-y-2 text-xs text-[#F4EAD3]/80 sm:text-sm">
              <li>
                <a href="#hero" className="hover:text-[#F3CA62]">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#F3CA62]">
                  المينيو
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#F3CA62]">
                  قصتنا
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#F3CA62]">
                  آراء الزبناء
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F3CA62]">
                  تواصل معنا
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-[#FBF5E8]">معلومات الاتصال</h3>
            <p className="mt-3 text-xs leading-relaxed text-[#F4EAD3]/80 sm:text-sm">
              {RESTAURANT_CONFIG.addressPlaceholder}
            </p>
            <p
              dir="ltr"
              className="mt-2 text-right font-mono-num text-xs text-[#E0A422] sm:text-sm"
            >
              {RESTAURANT_CONFIG.phoneDisplayPlaceholder}
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#FBF5E8] hover:border-[#E0A422] hover:text-[#F3CA62]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#FBF5E8] hover:border-[#E0A422] hover:text-[#F3CA62]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                aria-label="Social Share"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#FBF5E8] hover:border-[#E0A422] hover:text-[#F3CA62]"
              >
                <Share2 className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#F4EAD3]/65 sm:flex-row">
          <p>© {new Date().getFullYear()} BISSARA — جميع الحقوق محفوظة.</p>
          <p>{RESTAURANT_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
