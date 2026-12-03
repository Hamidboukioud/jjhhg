import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { ProductRecord } from '../lib/seed-catalog.ts';
import { GarmentCardOnRail } from './GarmentCardOnRail.tsx';
import { SneakerCardOnLedge } from './SneakerCardOnLedge.tsx';

interface InfiniteRailTrackProps {
  id: string;
  ariaLabel: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  products: ProductRecord[];
  onQuickView: (product: ProductRecord) => void;
  /** Scroll speed in px/s moving seamlessly right-to-left */
  speedPxPerSec?: number;
  /** 'hanging' renders overhead brass rail + hangers; 'ledge' renders footwear bench */
  displayMode?: 'hanging' | 'ledge';
}

export function InfiniteRailTrack({
  id,
  ariaLabel,
  eyebrow,
  title,
  subtitle,
  products,
  onQuickView,
  speedPxPerSec = 38,
  displayMode = 'hanging',
}: InfiniteRailTrackProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstGroupRef = useRef<HTMLDivElement | null>(null);

  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const groupWidthRef = useRef(0);
  const isDraggingRef = useRef(false);
  const isHoveringRef = useRef(false);
  const lastClientXRef = useRef(0);
  const dragDistanceRef = useRef(0);

  const [isPaused, setIsPaused] = useState(false);
  const [isGrabbing, setIsGrabbing] = useState(false);

  useEffect(() => {
    const measure = () => {
      if (firstGroupRef.current) {
        groupWidthRef.current = firstGroupRef.current.getBoundingClientRect().width;
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [products.length]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setIsPaused(true);
    }
  }, []);

  // Seamless rAF loop moving right-to-left (negative X offset, modulo groupWidth)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const groupWidth = groupWidthRef.current;

      if (!isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 4) {
          offsetRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.05, dt);
        } else {
          velocityRef.current = 0;
          if (!isPaused && !isHoveringRef.current) {
            offsetRef.current -= speedPxPerSec * dt;
          }
        }
      }

      if (groupWidth > 0) {
        offsetRef.current =
          ((offsetRef.current % groupWidth) - groupWidth) % groupWidth;
      }

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, speedPxPerSec]);

  useEffect(() => {
    const handleWindowPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - lastClientXRef.current;
      lastClientXRef.current = e.clientX;
      dragDistanceRef.current += Math.abs(dx);
      offsetRef.current += dx;
      velocityRef.current = dx * 24;
    };

    const handleWindowPointerUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      setIsGrabbing(false);
    };

    window.addEventListener('pointermove', handleWindowPointerMove);
    window.addEventListener('pointerup', handleWindowPointerUp);
    window.addEventListener('pointercancel', handleWindowPointerUp);
    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerUp);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    setIsGrabbing(true);
    lastClientXRef.current = e.clientX;
    dragDistanceRef.current = 0;
    velocityRef.current = 0;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 1) {
      e.preventDefault();
      offsetRef.current -= e.deltaX;
    }
  };

  const stepRail = (direction: -1 | 1) => {
    velocityRef.current = direction * 760;
  };

  if (products.length === 0) return null;

  const renderGroup = (groupKey: string, isMeasureTarget: boolean) => (
    <div
      key={groupKey}
      ref={isMeasureTarget ? firstGroupRef : undefined}
      className="flex shrink-0 items-start gap-6 pr-6 sm:gap-8 sm:pr-8"
    >
      {products.map((product) => (
        <div
          key={`${groupKey}-${product.id}`}
          className="w-[230px] shrink-0 sm:w-[250px] lg:w-[270px]"
        >
          {displayMode === 'ledge' ? (
            <SneakerCardOnLedge
              product={product}
              onQuickView={onQuickView}
              wasDragged={() => dragDistanceRef.current > 8}
            />
          ) : (
            <GarmentCardOnRail
              product={product}
              onQuickView={onQuickView}
              wasDragged={() => dragDistanceRef.current > 8}
            />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 md:px-12"
    >
      {/* Header + Controls Bar */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-[#ded5c4] pb-4">
        <div>
          <p className="text-[11px] tracking-[0.18em] text-[#8a7350] uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-1 font-serif-display text-xl font-normal text-[#332d25] md:text-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-xs text-[#7d7263] sm:text-sm">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepRail(1)}
            aria-label={`Move ${ariaLabel} previous`}
            className="cursor-pointer border border-[#ded5c4] bg-[#faf6ee] p-2 text-[#332d25] transition-colors hover:border-[#8a7350] hover:bg-[#ebe3d3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a7350]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={
              isPaused
                ? `Play ${ariaLabel} autoplay`
                : `Pause ${ariaLabel} autoplay`
            }
            className="flex cursor-pointer items-center gap-1.5 border border-[#ded5c4] bg-[#faf6ee] px-3 py-2 text-xs font-medium text-[#332d25] transition-colors hover:border-[#8a7350] hover:bg-[#ebe3d3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a7350]"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => stepRail(-1)}
            aria-label={`Move ${ariaLabel} next`}
            className="cursor-pointer border border-[#ded5c4] bg-[#faf6ee] p-2 text-[#332d25] transition-colors hover:border-[#8a7350] hover:bg-[#ebe3d3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a7350]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Inset Clip Wrapper preventing horizontal edge cut-offs while preserving vertical room for hover zoom */}
      <div className="relative border border-[#ded5c4] bg-[#f4efe5] px-4 pt-6 pb-8 shadow-[0_12px_30px_rgba(51,45,37,0.06)] sm:px-6">
        {displayMode === 'hanging' && (
          <div className="relative z-20 mx-auto flex items-center">
            <span
              aria-hidden="true"
              className="h-4 w-2.5 rounded-xs border border-[#4e3e27] bg-[#8a7350] shadow-xs"
            />
            <div className="brass-rail-bar flex-1" />
            <span
              aria-hidden="true"
              className="h-4 w-2.5 rounded-xs border border-[#4e3e27] bg-[#8a7350] shadow-xs"
            />
          </div>
        )}

        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onWheel={handleWheel}
          onMouseEnter={() => {
            isHoveringRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveringRef.current = false;
          }}
          className={`relative overflow-hidden select-none touch-pan-y ${
            displayMode === 'ledge' ? 'pt-6 pb-4' : 'pt-7 pb-4'
          } ${isGrabbing ? 'cursor-grabbing' : 'cursor-grab'}`}
        >
          {/* 3 Duplicated Groups for Seamless Right-to-Left Infinite Loop */}
          <div
            ref={trackRef}
            className="flex will-change-transform"
            style={{ width: 'max-content' }}
          >
            {renderGroup('g1', true)}
            {renderGroup('g2', false)}
            {renderGroup('g3', false)}
          </div>
        </div>
      </div>
    </section>
  );
}
