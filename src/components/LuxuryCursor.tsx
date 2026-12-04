import React, { useEffect, useRef, useState } from 'react';

export const LuxuryCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reducedMotion) return;

    let rafId = 0;
    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, select, input, [role="button"]');
      setHoveringInteractive(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      curX += (mouseX - curX) * 0.22;
      curY += (mouseY - curY) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%) scale(${
          hoveringInteractive ? 1.55 : 1
        })`;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [hoveringInteractive]);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[90] w-7 h-7 rounded-full border border-[#D4AF70]/60 transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
};
