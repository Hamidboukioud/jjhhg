import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Flame, Leaf, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_ITEMS, type WhyFeature } from '../data/bissaraData.ts';

gsap.registerPlugin(ScrollTrigger);

function FeatureIcon({ name }: { name: WhyFeature['iconName'] }) {
  switch (name) {
    case 'flame':
      return <Flame className="h-6 w-6 text-[#C2592B]" />;
    case 'leaf':
      return <Leaf className="h-6 w-6 text-[#4B5D2A]" />;
    case 'clock':
      return <Clock className="h-6 w-6 text-[#E0A422]" />;
    case 'shield':
      return <ShieldCheck className="h-6 w-6 text-[#4B5D2A]" />;
  }
}

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.why-card-anim', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="علاش تختار مطعم بصارة"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-22"
    >
      <div className="mb-10 flex flex-col gap-3 text-center">
        <p className="text-xs font-semibold text-[#C2592B]">
          وعد الجودة والأصالة
        </p>
        <h2
          className="font-display-ar text-3xl font-bold text-[#2A1C11] sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          علاش بصارة ديالنا غير؟
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_CHOOSE_ITEMS.map((item) => (
          <div
            key={item.id}
            className="why-card-anim flex flex-col justify-between rounded-2xl border border-[#DFCFAF] bg-[#FAF3E3] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#C2592B]/60 hover:shadow-[0_10px_28px_rgba(42,28,17,0.08)]"
          >
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#DFCFAF] bg-[#FBF5E8]">
                <FeatureIcon name={item.iconName} />
              </div>
              <h3 className="mt-4 font-display-ar text-xl font-bold text-[#2A1C11]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#705843]">
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
