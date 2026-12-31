import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatChapterLabel, stepCircularIndex } from '../utils/heritageLogic';
import { KandyanLotusCrest, ResilientHeritageImage } from './HeritageMotifs';
import type { TranslationContent } from '../data/translations';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  t: TranslationContent;
}

export function Hero({ t }: HeroProps) {
  const slides = t.hero.slides;
  const [slideIndex, setSlideIndex] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);
  const foregroundStackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => stepCircularIndex(prev, 1, slides.length));
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const section = heroRef.current;
    const bg = bgParallaxRef.current;
    const stack = foregroundStackRef.current;
    if (!section || !bg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(bg, {
        yPercent: 14,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      if (stack) {
        gsap.to(stack, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const currentSlide = slides[slideIndex] ?? slides[0];
  const secondarySlide = slides[stepCircularIndex(slideIndex, 1, slides.length)] ?? slides[0];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-[#101014] flex flex-col justify-between pt-24 pb-10 px-5 sm:px-10"
    >
      {/* Background Slideshow Photographs with Slow Camera Zoom & Scroll Parallax */}
      <div ref={bgParallaxRef} className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {slides.map((slide, idx) => {
          const isActive = idx === slideIndex;
          return (
            <div
              key={slide.plate}
              className={`absolute inset-0 transition-opacity duration-[1500ms] ease-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <ResilientHeritageImage
                src={slide.image}
                alt={slide.caption}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className={`h-full w-full object-cover transition-transform duration-[7000ms] ease-out ${
                  isActive ? 'scale-108' : 'scale-100'
                }`}
              />
            </div>
          );
        })}

        {/* Measured depth scrim + directional warm radial rim light */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#101014]/82 via-[#101014]/58 to-[#101014]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101014]/85 via-[#101014]/45 to-[#101014]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_44%,rgba(212,175,55,0.22),transparent_52%)]" />
      </div>

      {/* Subtle architectural golden border frame */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-6 rounded-2xl border border-[#D4AF37]/20"
        aria-hidden="true"
      />

      {/* Top Hero Meta Row */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pt-2">
        <p className="text-xs tracking-[0.22em] uppercase text-[#D8C3A0]">
          {t.hero.eyebrow}
        </p>
        <span
          className="font-mono text-xs sm:text-sm tracking-widest text-[#D4AF37] tabular-nums whitespace-nowrap shrink-0"
          aria-label="Chapter 01 of 09"
        >
          {formatChapterLabel(1, 9)}
        </span>
      </div>

      {/* Dimensional Split Hero Stage: Editorial Monument Typography + Layered Photographic Deck */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Title Composition */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <KandyanLotusCrest className="w-12 h-12 sm:w-14 sm:h-14 mb-5 opacity-95" />

          <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-semibold tracking-[0.11em] text-[#FFF8E7] leading-[1.08] drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]">
            {t.hero.title}
          </h1>

          <p className="font-editorial text-xl sm:text-3xl text-[#D4AF37] mt-3 italic tracking-wide">
            {t.hero.subtitle}
          </p>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-[#FFF8E7]/88 leading-relaxed font-normal">
            {t.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <a
              href="#sacred-relic"
              className="inline-flex items-center justify-center rounded-full border border-[#D4AF37] bg-[#D4AF37] px-7 py-3 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#101014] shadow-[0_12px_34px_rgba(212,175,55,0.28)] transition-all duration-200 hover:bg-[#FFF8E7] hover:border-[#FFF8E7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap"
            >
              {t.hero.primaryCta}
            </a>
            <a
              href="#history"
              className="inline-flex items-center justify-center rounded-full border border-[#D4AF37]/55 bg-[#420D19]/75 backdrop-blur-md px-7 py-3 text-xs sm:text-sm font-medium tracking-wider uppercase text-[#FFF8E7] transition-all duration-200 hover:border-[#D4AF37] hover:bg-[#650F23]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Right: Layered Archival Photographic Composition with Depth & Gold Rim */}
        <div ref={foregroundStackRef} className="lg:col-span-5 relative mx-auto w-full max-w-md lg:max-w-none">
          {/* Warm ambient rim glow behind layered frames */}
          <div
            className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.18)_0%,rgba(101,15,35,0.14)_45%,transparent_75%)] blur-2xl"
            aria-hidden="true"
          />

          <div className="relative pb-6 pr-4 sm:pr-6">
            {/* Back Recessed Secondary Plate */}
            <div
              className="hidden sm:block absolute right-0 top-6 bottom-0 left-8 rounded-2xl border border-[#D4AF37]/25 bg-[#1B0B10]/90 overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.6)]"
              aria-hidden="true"
            >
              <ResilientHeritageImage
                src={secondarySlide.image}
                alt=""
                className="h-full w-full object-cover opacity-50 scale-105 transition-opacity duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/85 via-[#420D19]/35 to-transparent" />
            </div>

            {/* Foreground Featured Archival Plate */}
            <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#140C10] shadow-[0_32px_70px_rgba(0,0,0,0.78)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ResilientHeritageImage
                  src={currentSlide.image}
                  alt={currentSlide.caption}
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/92 via-[#101014]/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#D4AF37]">
                  {currentSlide.plate}
                </p>
                <p className="text-xs text-[#FFF8E7]/90 mt-1 line-clamp-2">
                  {currentSlide.caption}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Plate Thumbnails Rail */}
          <div className="mt-2 grid grid-cols-4 gap-2.5">
            {slides.map((slide, idx) => {
              const isActive = idx === slideIndex;
              return (
                <button
                  key={slide.plate}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={slide.plate}
                  aria-pressed={isActive}
                  className={`group relative overflow-hidden rounded-xl border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                    isActive
                      ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/30 shadow-[0_8px_20px_rgba(212,175,55,0.25)]'
                      : 'border-[#D4AF37]/25 opacity-70 hover:opacity-100 hover:border-[#D4AF37]/60'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <ResilientHeritageImage
                      src={slide.image}
                      alt={slide.plate}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Slide Controls & Scroll Indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#D4AF37]/20 pt-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSlideIndex((p) => stepCircularIndex(p, -1, slides.length))}
              aria-label="Previous hero plate"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#101014]/65 text-[#D8C3A0] hover:border-[#D4AF37] hover:text-[#FFF8E7] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIndex((p) => stepCircularIndex(p, 1, slides.length))}
              aria-label="Next hero plate"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#101014]/65 text-[#D8C3A0] hover:border-[#D4AF37] hover:text-[#FFF8E7] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="text-left">
            <p className="text-xs font-medium tracking-wider uppercase text-[#D4AF37]">
              {currentSlide.plate}
            </p>
            <p className="text-xs text-[#D8C3A0]/85 line-clamp-1">{currentSlide.caption}</p>
          </div>
        </div>

        <a
          href="#sacred-relic"
          className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-[#D8C3A0] hover:text-[#D4AF37] transition-colors whitespace-nowrap"
        >
          <span>{t.hero.scrollPrompt}</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#D4AF37]" />
        </a>
      </div>
    </section>
  );
}
