import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { COLLECTIONS, EDITORIAL_STORY_IMAGE } from '../data/products';
import { useStore } from '../context/StoreContext';
import { useHomeScrollAnimations } from '../hooks/useGsapAnimations';
import { HeroNecklaceCanvas } from '../components/three/HeroNecklaceCanvas';
import { Atelier3DShowcase } from '../components/three/Atelier3DShowcase';
import { MagneticButton } from '../components/MagneticButton';
import { ProductCard } from '../components/ProductCard';
import type { JewelryCollectionId, SortOption } from '../types/jewelry';

export const HomePage: React.FC = () => {
  const {
    t,
    products,
    selectedCollectionFilter,
    navigateToCollection,
    scrollToSection,
    sortBy,
    setSortBy,
  } = useStore();

  const pageRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);

  useHomeScrollAnimations(pageRef);

  // Staggered Hero Reveal on initial mount
  useEffect(() => {
    const el = heroTextRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.aur-hero-stagger',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.14,
          delay: 0.2,
          ease: 'power3.out',
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const filteredAndSortedProducts = useMemo(() => {
    const base =
      selectedCollectionFilter === 'all'
        ? products
        : products.filter(
            (p) =>
              p.collectionId === selectedCollectionFilter ||
              p.secondaryCollection === selectedCollectionFilter
          );

    const cloned = [...base];
    switch (sortBy) {
      case 'newest':
        return cloned.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || a.featuredRank - b.featuredRank);
      case 'price-asc':
        return cloned.sort((a, b) => a.priceUSD - b.priceUSD);
      case 'price-desc':
        return cloned.sort((a, b) => b.priceUSD - a.priceUSD);
      case 'bestseller':
        return cloned.sort((a, b) => Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller)) || a.featuredRank - b.featuredRank);
      case 'featured':
      default:
        return cloned.sort((a, b) => a.featuredRank - b.featuredRank);
    }
  }, [selectedCollectionFilter, sortBy]);

  return (
    <div ref={pageRef} className="bg-[#080808] text-[#F5F0E8]">
      {/* 1. CINEMATIC FULL-SCREEN 3D HERO */}
      <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#080808] pt-24 pb-10">
        {/* Atmospheric Radial Backlight Depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(198,166,106,0.16) 0%, rgba(21,21,21,0.5) 38%, rgba(8,8,8,0.98) 76%)',
          }}
        />

        {/* Real-time Three.js 18K Gold Necklace with Diamonds & Dust */}
        <HeroNecklaceCanvas />

        {/* Subtle vignette at bottom so typography reads effortlessly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent"
        />

        {/* Top Spacer */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-8 lg:px-12 pt-4 flex justify-between items-center text-[10px] uppercase tracking-[0.28em] text-[#C6A66A]/75">
          <span>HAUTE JOAILLERIE</span>
          <span className="hidden sm:inline font-mono-tabular">18K GOLD · DIAMONDS · PLATINUM</span>
        </div>

        {/* Central / Lower Campaign Typography */}
        <div
          ref={heroTextRef}
          className="relative z-10 max-w-4xl mx-auto px-6 text-center mt-auto mb-8 sm:mb-12"
        >
          <div className="aur-hero-stagger">
            <h1 className="font-editorial text-6xl sm:text-8xl lg:text-[108px] font-light tracking-[0.28em] leading-none text-[#F5F0E8]">
              AUR
            </h1>
          </div>

          <p className="aur-hero-stagger mt-4 text-xs sm:text-sm uppercase tracking-[0.34em] text-[#D4AF70]">
            {t.hero.tagline}
          </p>

          <p className="aur-hero-stagger mt-4 text-sm sm:text-base text-[#F5F0E8]/75 font-light max-w-xl mx-auto leading-relaxed">
            {t.hero.subtitle}
          </p>

          <div className="aur-hero-stagger mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton
              type="button"
              onClick={() => scrollToSection('jewelry-catalog')}
              className="w-full sm:w-auto px-9 py-4 text-[11px] uppercase tracking-[0.24em] bg-[#C6A66A] text-[#080808] font-medium hover:bg-[#D4AF70] transition-colors cursor-pointer"
            >
              {t.hero.exploreCollection}
            </MagneticButton>

            <MagneticButton
              type="button"
              onClick={() => scrollToSection('our-story-section')}
              className="w-full sm:w-auto px-9 py-4 text-[11px] uppercase tracking-[0.24em] border border-[#C6A66A]/45 bg-[#080808]/60 text-[#F5F0E8] hover:border-[#D4AF70] hover:text-[#D4AF70] transition-colors cursor-pointer"
            >
              {t.hero.discoverAur}
            </MagneticButton>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 flex flex-col items-center gap-2 text-[#9E9689]">
          <span className="text-[9px] uppercase tracking-[0.32em]">
            {t.hero.scrollIndicator}
          </span>
          <button
            type="button"
            onClick={() => scrollToSection('collections-section')}
            aria-label="Scroll to collections"
            className="p-1 text-[#C6A66A] animate-bounce cursor-pointer"
          >
            <ArrowDown className="w-4 h-4 stroke-[1.25]" />
          </button>
        </div>
      </section>

      {/* 2. EDITORIAL COLLECTIONS SECTION (01 — 06) */}
      <section
        id="collections-section"
        className="py-24 sm:py-32 border-t border-[#C6A66A]/15 bg-[#080808]"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66A]">
                {t.collections.eyebrow}
              </p>
              <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-light tracking-[0.03em] text-[#F5F0E8]">
                {t.collections.heading}
              </h2>
            </div>
            <p className="text-sm text-[#9E9689] max-w-md leading-relaxed">
              {t.collections.subheading}
            </p>
          </div>

          <div className="aur-collections-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {COLLECTIONS.map((col) => {
              const count = products.filter(
                (p) => p.collectionId === col.id || p.secondaryCollection === col.id
              ).length;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => navigateToCollection(col.id)}
                  className="aur-collection-card group relative text-left bg-[#151515] border border-[#C6A66A]/15 hover:border-[#D4AF70]/55 transition-colors duration-500 overflow-hidden cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#0D0C0B] relative">
                    <img
                      src={col.image}
                      alt={col.title}
                      loading="lazy"
                      className={`w-full h-full transition-transform duration-1000 ease-out group-hover:scale-105 ${col.imageClass}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/35 to-transparent" />
                    <span className="absolute top-5 left-5 font-mono-tabular text-xs tracking-[0.22em] text-[#D4AF70]">
                      {col.number}
                    </span>
                  </div>

                  <div className="p-7">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#C6A66A]">
                      {col.number} — {col.title}
                    </p>
                    <h3 className="mt-2 font-editorial text-3xl text-[#F5F0E8] group-hover:text-[#D4AF70] transition-colors">
                      {col.subtitle}
                    </h3>
                    <p className="mt-2.5 text-xs text-[#9E9689] leading-relaxed">
                      {col.description}
                    </p>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] uppercase tracking-[0.2em]">
                      <span className="text-[#F5F0E8]/75">
                        {count} {t.collections.viewPieceCount}
                      </span>
                      <span className="inline-flex items-center gap-2 text-[#D4AF70] group-hover:translate-x-1 transition-transform">
                        {t.collections.exploreLine}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. JEWELRY SHOWCASE CATALOG (12 PIECES + ADMIN CREATIONS) */}
      <section
        id="jewelry-catalog"
        className="py-24 sm:py-32 border-t border-[#C6A66A]/15 bg-[#0A0908]"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66A]">
                {t.catalog.eyebrow}
              </p>
              <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-light tracking-[0.03em] text-[#F5F0E8]">
                {t.catalog.heading}
              </h2>
            </div>

            {/* Sort Control */}
            <div className="flex items-center gap-3 self-start lg:self-end">
              <label
                htmlFor="catalog-sort"
                className="text-[10px] uppercase tracking-[0.22em] text-[#9E9689]"
              >
                {t.catalog.sortLabel}
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-[#151515] border border-[#C6A66A]/30 px-4 py-2.5 text-xs text-[#F5F0E8] focus:outline-none focus:border-[#D4AF70] cursor-pointer"
              >
                <option value="featured">{t.catalog.sortFeatured}</option>
                <option value="newest">{t.catalog.sortNewest}</option>
                <option value="price-asc">{t.catalog.sortPriceAsc}</option>
                <option value="price-desc">{t.catalog.sortPriceDesc}</option>
                <option value="bestseller">{t.catalog.sortBestseller}</option>
              </select>
            </div>
          </div>

          {/* Collection Filter Bar */}
          <div className="flex flex-wrap items-center gap-2.5 pb-10 mb-10 border-b border-white/10">
            <button
              type="button"
              onClick={() => navigateToCollection('all')}
              className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                selectedCollectionFilter === 'all'
                  ? 'border-[#D4AF70] bg-[#C6A66A]/15 text-[#D4AF70]'
                  : 'border-white/10 text-[#F5F0E8]/70 hover:border-[#C6A66A]/40 hover:text-[#F5F0E8]'
              }`}
            >
              {t.catalog.allPieces}
            </button>
            {COLLECTIONS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => navigateToCollection(c.id as JewelryCollectionId)}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                  selectedCollectionFilter === c.id
                    ? 'border-[#D4AF70] bg-[#C6A66A]/15 text-[#D4AF70]'
                    : 'border-white/10 text-[#F5F0E8]/70 hover:border-[#C6A66A]/40 hover:text-[#F5F0E8]'
                }`}
              >
                {c.number} · {c.title}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAndSortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 3D ATELIER SHOWCASE */}
      <Atelier3DShowcase />

      {/* 5. EDITORIAL BRAND STORY SECTION */}
      <section
        id="our-story-section"
        className="aur-story-section relative min-h-[78vh] flex items-center overflow-hidden border-t border-[#C6A66A]/20 bg-[#080808]"
      >
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={EDITORIAL_STORY_IMAGE}
            alt="AUR architectural fine jewelry campaign"
            className="aur-story-parallax w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/80 to-[#080808]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/75" />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-8 lg:px-12 py-24">
          <div className="max-w-2xl">
            <div className="aur-story-reveal inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#C6A66A]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.story.eyebrow}</span>
            </div>

            <h2 className="aur-story-reveal mt-5 font-editorial text-4xl sm:text-6xl lg:text-7xl font-light tracking-[0.04em] leading-[1.06] text-[#F5F0E8]">
              {t.story.heading}
            </h2>

            <div className="aur-story-reveal mt-6 w-20 h-[1px] bg-[#C6A66A]" />

            <p className="aur-story-reveal mt-7 text-base sm:text-lg text-[#F5F0E8]/80 font-light leading-relaxed">
              {t.story.body}
            </p>

            <div className="aur-story-reveal mt-10">
              <MagneticButton
                type="button"
                onClick={() => navigateToCollection('signature-pieces')}
                className="px-8 py-4 text-[11px] uppercase tracking-[0.24em] border border-[#D4AF70] bg-[#080808]/70 text-[#D4AF70] hover:bg-[#C6A66A] hover:text-[#080808] transition-colors cursor-pointer"
              >
                {t.story.cta}
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
