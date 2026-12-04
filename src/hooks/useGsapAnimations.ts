import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useHomeScrollAnimations(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Collection cards stagger reveal
      const collectionCards = gsap.utils.toArray<HTMLElement>('.aur-collection-card');
      if (collectionCards.length > 0) {
        gsap.fromTo(
          collectionCards,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.aur-collections-grid',
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      // Editorial story parallax & text reveal
      const storyImage = container.querySelector<HTMLElement>('.aur-story-parallax');
      if (storyImage) {
        gsap.fromTo(
          storyImage,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: '.aur-story-section',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.1,
            },
          }
        );
      }

      const storyReveals = gsap.utils.toArray<HTMLElement>('.aur-story-reveal');
      if (storyReveals.length > 0) {
        gsap.fromTo(
          storyReveals,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.aur-story-section',
              start: 'top 72%',
              once: true,
            },
          }
        );
      }
    }, container);

    return () => ctx.revert();
  }, [containerRef]);
}
