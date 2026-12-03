import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Plus, Utensils } from 'lucide-react';
import {
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from '../data/bissaraData.ts';

gsap.registerPlugin(ScrollTrigger);

interface MenuSectionProps {
  cartQuantities: Record<string, number>;
  onAddToCart: (item: MenuItem) => void;
}

const CATEGORIES: MenuCategory[] = [
  'الكل',
  'البصارة',
  'الإضافات والمشروبات',
];

export function MenuSection({
  cartQuantities,
  onAddToCart,
}: MenuSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('الكل');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems = useMemo(() => {
    if (activeCategory === 'الكل') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.menu-card-anim', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1100);
  };

  return (
    <section
      id="menu"
      ref={sectionRef}
      aria-label="قائمة أطباق مطعم بصارة"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24"
    >
      {/* Header + Filter Controls */}
      <div className="flex flex-col gap-6 border-b border-[#DFCFAF] pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#C2592B]">
            المينيو المغربي الأصيل · الأسعار بالدرهم قابلة للتعديل
          </p>
          <h2
            className="mt-1.5 font-display-ar text-3xl font-bold text-[#2A1C11] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            اختار جبّانيتك السخونة
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#705843]">
            كل زلافة كتحضر طازجة من الفول البلدي وزيت الزيتون الحرة مع خبز الدار
            وأتاي بالنعناع.
          </p>
        </div>

        {/* Category Segmented Filter */}
        <div
          role="tablist"
          aria-label="تصنيف المينيو"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#DFCFAF] bg-[#F4EAD3] p-1"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                  active
                    ? 'bg-[#4B5D2A] text-[#FBF5E8] shadow-xs'
                    : 'text-[#4B3624] hover:text-[#2A1C11]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visibleItems.map((item) => {
          const qtyInCart = cartQuantities[item.id] || 0;
          const isJustAdded = justAddedId === item.id;
          const imageFailed = failedImages[item.id];

          return (
            <article
              key={item.id}
              className="menu-card-anim group flex flex-col overflow-hidden rounded-2xl border border-[#DFCFAF] bg-[#FAF3E3] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C2592B]/60 hover:shadow-[0_14px_34px_rgba(42,28,17,0.1)]"
            >
              {/* Food Photo Container (Uniform 4:3) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2A1C11]/10">
                {!imageFailed ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      item.imageCropClass || 'object-center'
                    }`}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#4B5D2A] to-[#2D3918] p-4 text-center text-[#FBF5E8]">
                    <Utensils className="h-7 w-7 text-[#E0A422]" />
                    <span className="font-display-ar text-lg font-bold">
                      {item.name}
                    </span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#705843]">
                    <span>{item.category}</span>
                    {qtyInCart > 0 && (
                      <span className="font-semibold text-[#4B5D2A]">
                        في السلة: {qtyInCart}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1.5 font-display-ar text-xl font-bold text-[#2A1C11]">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#4B3624]/90 sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#DFCFAF]/80 pt-4">
                  <p className="mb-3 text-[11px] text-[#705843]">
                    {item.servingNote}
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono-num text-xl font-bold text-[#2A1C11] tabular-nums">
                        {item.priceDh}
                      </span>
                      <span className="text-xs font-bold text-[#C2592B]">
                        DH
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A422] ${
                        isJustAdded
                          ? 'bg-[#4B5D2A] text-[#FBF5E8]'
                          : 'bg-[#C2592B] text-[#FBF5E8] hover:bg-[#9B421B]'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>تمت الإضافة</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          <span>أضف للسلة</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
