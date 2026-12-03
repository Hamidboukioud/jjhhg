import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Soup } from 'lucide-react';
import { BISSARA_ASSETS, STORY_HIGHLIGHTS } from '../data/bissaraData.ts';
import { Jabaniya3DStage } from './Jabaniya3DStage.tsx';

gsap.registerPlugin(ScrollTrigger);

export function StorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const photoRef = useRef<HTMLImageElement | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { scale: 1.08, y: -14 },
          {
            scale: 1,
            y: 14,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      gsap.from('.story-reveal-item', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      aria-label="الحكاية ديال البصارة"
      className="border-y border-[#DFCFAF] bg-[#F4EAD3]/65 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Editorial Storytelling Copy & Steps */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="story-reveal-item text-xs font-semibold text-[#C2592B]">
                تراث المطبخ المغربي
              </p>
              <h2
                className="story-reveal-item mt-2 font-display-ar text-3xl font-bold text-[#2A1C11] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                الحكاية ديال البصارة
              </h2>
              <p className="story-reveal-item mt-4 text-sm leading-loose text-[#4B3624] sm:text-base">
                من قرون والأسر المغربية كتجتمع حول زلافة البصارة الدافية فصباحات
                البرد والشتا. عندنا فـ BISSARA، القصة ماشي غير وصفة — هي احترام
                للجبانية الترابية، الفول البلدي، وزيت العود الحرة اللي كتصب حتى
                تفيض المحبة والضحكة.
              </p>
            </div>

            <ol className="mt-8 space-y-5 border-t border-[#DFCFAF] pt-6">
              {STORY_HIGHLIGHTS.map((item) => (
                <li key={item.step} className="story-reveal-item flex gap-4">
                  <span className="font-mono-num flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DFCFAF] bg-[#FBF5E8] text-xs font-bold text-[#C2592B]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display-ar text-lg font-bold text-[#2A1C11]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#705843] sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Visual Showcase: Traditional Kitchen Photo + Interactive 3D Inverted Jabaniya */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#DFCFAF] bg-[#2A1C11] shadow-md">
              {!imgError ? (
                <img
                  ref={photoRef}
                  src={BISSARA_ASSETS.storyKitchen}
                  alt="طنجرة البصارة الفخارية تغلي بالبخار بجانب زيت الزيتون البكر والكمون والخبز المغربي التقليدي"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#4B5D2A] to-[#2A1C11] p-6 text-[#FBF5E8]">
                  <Soup className="h-10 w-10 text-[#E0A422]" />
                  <p className="font-display-ar text-xl font-bold">
                    طنجرة الطين وزيت العود
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A1008]/90 via-[#1A1008]/35 to-transparent p-4 text-xs text-[#FBF5E8]">
                فخار تقليدي · زيت زيتون عصر أول · فول بلدي · كمون مهراز النحاس
              </div>
            </div>

            {/* Interactive Three.js 3D Inverted Jabaniya Stage */}
            <Jabaniya3DStage />
          </div>
        </div>
      </div>
    </section>
  );
}
