import {
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/bissaraData.ts';

export function ContactSection() {
  const whatsappDirectUrl = `https://wa.me/${RESTAURANT_CONFIG.whatsappPhonePlaceholder}?text=${encodeURIComponent(
    'السلام عليكم مطعم BISSARA، بغيت نسولكم على الطلب والتوصيل.'
  )}`;

  return (
    <section
      id="contact"
      aria-label="الموقع والتواصل"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#C2592B]">
            تواصل معنا أو زرنا للمذاق السخون
          </p>
          <h2
            className="mt-1.5 font-display-ar text-3xl font-bold text-[#2A1C11] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            الموقع وساعات العمل
          </h2>
        </div>

        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#4B5D2A] px-5 py-2.5 text-sm font-bold text-[#FBF5E8] transition-colors hover:bg-[#2D3918] whitespace-nowrap shrink-0"
        >
          <MessageCircle className="h-4 w-4" />
          <span>تواصل مباشرة عبر واتساب</span>
        </a>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Info Column */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#DFCFAF] bg-[#FAF3E3] p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-6">
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C2592B]" />
              <div>
                <h3 className="text-sm font-bold text-[#2A1C11]">
                  عنوان المطعم (قابل للتعديل)
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#705843]">
                  {RESTAURANT_CONFIG.addressPlaceholder}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-[#C2592B]" />
              <div>
                <h3 className="text-sm font-bold text-[#2A1C11]">
                  الهاتف والطلب الهاتفي
                </h3>
                <p
                  dir="ltr"
                  className="mt-1 text-right font-mono-num text-sm text-[#705843]"
                >
                  {RESTAURANT_CONFIG.phoneDisplayPlaceholder}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-[#C2592B]" />
              <div>
                <h3 className="text-sm font-bold text-[#2A1C11]">أوقات العمل</h3>
                <p className="mt-1 text-sm text-[#705843]">
                  {RESTAURANT_CONFIG.openingHours}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-[#DFCFAF] pt-5">
            <p className="mb-3 text-xs font-semibold text-[#705843]">
              تابع يوميات الطنجرة والجبانية:
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#contact"
                aria-label="Instagram"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#DFCFAF] bg-[#FBF5E8] px-3.5 py-2 text-xs font-semibold text-[#2A1C11] transition-colors hover:border-[#C2592B] hover:text-[#C2592B]"
              >
                <Instagram className="h-4 w-4" />
                <span>Instagram</span>
              </a>
              <a
                href="#contact"
                aria-label="Facebook & TikTok"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#DFCFAF] bg-[#FBF5E8] px-3.5 py-2 text-xs font-semibold text-[#2A1C11] transition-colors hover:border-[#C2592B] hover:text-[#C2592B]"
              >
                <Share2 className="h-4 w-4" />
                <span>TikTok / Facebook</span>
              </a>
            </div>
          </div>
        </div>

        {/* Google Maps Placeholder Frame */}
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-[#DFCFAF] bg-gradient-to-br from-[#F4EAD3] via-[#FAF3E3] to-[#EFE2C5] p-8 text-center lg:col-span-7">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C2592B]/30 bg-[#FBF5E8] text-[#C2592B] shadow-xs">
            <MapPin className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-display-ar text-2xl font-bold text-[#2A1C11]">
            موقع خريطة Google Maps
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#705843]">
            {RESTAURANT_CONFIG.mapsPlaceholderLabel}
          </p>
          <p className="mt-3 text-xs text-[#4B5D2A]">
            أضف رابط خريطة Google Maps أو إحداثيات المطعم الحقيقية لتفعيل التوجيه المباشر للزبناء.
          </p>
        </div>
      </div>
    </section>
  );
}
