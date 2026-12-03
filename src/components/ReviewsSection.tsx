import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../data/bissaraData.ts';

export function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    // In RTL layout, scrolling visually right/left maps naturally to negative/positive offset
    const step = Math.min(el.clientWidth * 0.8, 380);
    el.scrollBy({
      left: direction === 'next' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="reviews"
      aria-label="آراء الزبناء"
      className="border-y border-[#DFCFAF] bg-[#2A1C11] py-16 text-[#FBF5E8] md:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#F3CA62]">
              آراء الزبناء · أمثلة تجريبية قابلة للتعديل في ملف البيانات
            </p>
            <h2
              className="mt-1.5 font-display-ar text-3xl font-bold text-[#FBF5E8] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              أشنو قالو عشاق البصارة
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="التعليق السابق"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-white/5 text-[#FBF5E8] transition-colors hover:border-[#E0A422] hover:text-[#F3CA62]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="التعليق التالي"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-white/5 text-[#FBF5E8] transition-colors hover:border-[#E0A422] hover:text-[#F3CA62]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Smooth Horizontal Scroll Strip */}
        <div
          ref={trackRef}
          className="reviews-scroll flex snap-x snap-mandatory gap-5 pb-4"
        >
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex w-[85vw] max-w-sm shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#F4EAD3]/15 bg-[#362417] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#F3CA62]">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} من 5 نجوم`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#E0A422] text-[#E0A422]"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#F4EAD3]/75">
                    نموذج عرض تجريبي
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#FBF5E8]/95">
                  «{review.comment}»
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 text-xs">
                <p className="font-bold text-[#FBF5E8]">{review.author}</p>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-[#F4EAD3]/70">
                  <span>{review.city}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#E0A422]">{review.dishOrdered}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
