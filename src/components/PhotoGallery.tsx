import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Maximize2, ExternalLink } from 'lucide-react';
import { ChapterSection } from './ChapterSection';
import { ResilientHeritageImage } from './HeritageMotifs';
import {
  GALLERY_CATEGORIES,
  GALLERY_PLATES,
  type GalleryCategory,
} from '../data/gallery';
import {
  filterItemsByCategory,
  stepCircularIndex,
  type Language,
} from '../utils/heritageLogic';
import type { TranslationContent } from '../data/translations';

gsap.registerPlugin(ScrollTrigger);

interface PhotoGalleryProps {
  t: TranslationContent;
  language: Language;
}

export function PhotoGallery({ t, language }: PhotoGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [ribbonShift, setRibbonShift] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const ribbonTouchX = useRef<number | null>(null);
  const ribbonsStageRef = useRef<HTMLDivElement | null>(null);
  const upperTrackRef = useRef<HTMLDivElement | null>(null);
  const lowerTrackRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const visiblePlates = filterItemsByCategory(GALLERY_PLATES, selectedCategory);
  const upperPlates = GALLERY_PLATES.slice(0, 8);
  const lowerPlates = GALLERY_PLATES.slice(8);

  // Bidirectional opposing horizontal scroll motion for the two museum ribbons
  useEffect(() => {
    const stage = ribbonsStageRef.current;
    const upper = upperTrackRef.current;
    const lower = lowerTrackRef.current;
    if (!stage || !upper || !lower) return;
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        upper,
        { xPercent: -14 },
        {
          xPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75,
          },
        }
      );

      gsap.fromTo(
        lower,
        { xPercent: 0 },
        {
          xPercent: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75,
          },
        }
      );
    }, stage);

    return () => ctx.revert();
  }, []);

  // Scroll-controlled image reveal & subtle zoom on curated exhibition grid cards
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const photos = grid.querySelectorAll<HTMLElement>('[data-gallery-zoom]');
      photos.forEach((photo) => {
        gsap.fromTo(
          photo,
          { scale: 1.09 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: photo,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      });
    }, grid);

    return () => ctx.revert();
  }, [selectedCategory]);

  // Keyboard navigation in fullscreen lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSlideDirection(1);
        setLightboxIndex((prev) =>
          prev === null ? null : stepCircularIndex(prev, 1, visiblePlates.length)
        );
      } else if (e.key === 'ArrowLeft') {
        setSlideDirection(-1);
        setLightboxIndex((prev) =>
          prev === null ? null : stepCircularIndex(prev, -1, visiblePlates.length)
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visiblePlates.length]);

  const shiftRibbons = (dir: -1 | 1) => {
    setRibbonShift((prev) => Math.max(-2, Math.min(2, prev + dir)));
  };

  const stepLightbox = (dir: -1 | 1) => {
    if (lightboxIndex === null) return;
    setSlideDirection(dir);
    setLightboxIndex(stepCircularIndex(lightboxIndex, dir, visiblePlates.length));
  };

  const openPlateInLightbox = (plateId: string) => {
    const idx = visiblePlates.findIndex((p) => p.id === plateId);
    if (idx !== -1) {
      setSlideDirection(1);
      setLightboxIndex(idx);
      return;
    }
    setSelectedCategory('all');
    const allIdx = GALLERY_PLATES.findIndex((p) => p.id === plateId);
    setSlideDirection(1);
    setLightboxIndex(allIdx >= 0 ? allIdx : 0);
  };

  const activePlate = lightboxIndex !== null ? visiblePlates[lightboxIndex] ?? null : null;

  return (
    <ChapterSection
      id="gallery"
      chapterNumber={7}
      theme="dark"
      eyebrow={t.ch07.chapter}
      title={t.ch07.title}
      subtitle={t.ch07.subtitle}
      lead={t.ch07.lead}
    >
      {/* Dual-Direction Digital Museum Exhibition Ribbons */}
      <div
        ref={ribbonsStageRef}
        onTouchStart={(e) => {
          ribbonTouchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const start = ribbonTouchX.current;
          const end = e.changedTouches[0]?.clientX;
          if (start !== null && end !== undefined) {
            if (end - start > 45) shiftRibbons(-1);
            else if (start - end > 45) shiftRibbons(1);
          }
          ribbonTouchX.current = null;
        }}
        className="relative mb-14 rounded-2xl border border-[#D4AF37]/25 bg-[#140F14] py-5 sm:py-6 shadow-[0_28px_70px_rgba(0,0,0,0.65)] overflow-hidden"
      >
        {/* Warm radial museum rim light */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.08),transparent_70%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between gap-4 px-5 sm:px-6 mb-5">
          <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] tabular-nums">
            {String(GALLERY_PLATES.length).padStart(2, '0')} · {t.ch07.allCategories}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => shiftRibbons(-1)}
              aria-label={t.ch07.slideLeft}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#420D19]/70 text-[#FFF8E7] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#101014] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => shiftRibbons(1)}
              aria-label={t.ch07.slideRight}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#420D19]/70 text-[#FFF8E7] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#101014] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Edge Gradient Vignettes */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#140F14] to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#140F14] to-transparent z-10"
          aria-hidden="true"
        />

        {/* Upper Track: Slides Left-to-Right */}
        <div className="overflow-hidden mb-4">
          <div
            style={{ transform: `translateX(${ribbonShift * 140}px)` }}
            className="transition-transform duration-500 ease-out"
          >
            <div ref={upperTrackRef} className="flex gap-4 w-max px-4">
              {upperPlates.map((plate) => (
                <button
                  key={`upper-${plate.id}`}
                  type="button"
                  onClick={() => openPlateInLightbox(plate.id)}
                  aria-label={`Open ${plate.title[language]} in lightbox`}
                  className="group relative shrink-0 w-[68vw] sm:w-[300px] lg:w-[340px] rounded-xl border border-[#D4AF37]/30 bg-[#1B1419] p-1.5 text-left cursor-pointer hover:border-[#D4AF37] transition-all duration-300 shadow-[0_14px_32px_rgba(0,0,0,0.5)]"
                >
                  <div className="relative h-44 w-full overflow-hidden rounded-lg">
                    <ResilientHeritageImage
                      src={plate.image}
                      alt={plate.title[language]}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={
                        plate.focalPosition ? { objectPosition: plate.focalPosition } : undefined
                      }
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/90 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 right-3 text-xs font-medium text-[#FFF8E7] line-clamp-1">
                      {plate.title[language]}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lower Track: Slides Right-to-Left (Opposing Direction) */}
        <div className="overflow-hidden">
          <div
            style={{ transform: `translateX(${ribbonShift * -140}px)` }}
            className="transition-transform duration-500 ease-out"
          >
            <div ref={lowerTrackRef} className="flex gap-4 w-max px-4">
              {lowerPlates.map((plate) => (
                <button
                  key={`lower-${plate.id}`}
                  type="button"
                  onClick={() => openPlateInLightbox(plate.id)}
                  aria-label={`Open ${plate.title[language]} in lightbox`}
                  className="group relative shrink-0 w-[68vw] sm:w-[300px] lg:w-[340px] rounded-xl border border-[#D4AF37]/30 bg-[#1B1419] p-1.5 text-left cursor-pointer hover:border-[#D4AF37] transition-all duration-300 shadow-[0_14px_32px_rgba(0,0,0,0.5)]"
                >
                  <div className="relative h-44 w-full overflow-hidden rounded-lg">
                    <ResilientHeritageImage
                      src={plate.image}
                      alt={plate.title[language]}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={
                        plate.focalPosition ? { objectPosition: plate.focalPosition } : undefined
                      }
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/90 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 right-3 text-xs font-medium text-[#FFF8E7] line-clamp-1">
                      {plate.title[language]}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-2 mb-8"
        role="tablist"
        aria-label="Gallery categories"
      >
        {GALLERY_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedCategory(cat.id);
                setLightboxIndex(null);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-[#D4AF37] text-[#101014] font-semibold'
                  : 'border border-[#D4AF37]/28 bg-[#181418] text-[#D8C3A0] hover:border-[#D4AF37] hover:text-[#FFF8E7]'
              }`}
            >
              {cat.label[language]}
            </button>
          );
        })}
      </div>

      {/* Digital Museum Exhibition Plates Grid */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visiblePlates.map((plate, index) => (
          <article
            key={plate.id}
            data-gsap-photo-reveal
            className={`group relative overflow-hidden rounded-2xl border border-[#D4AF37]/28 bg-[#151115] p-2.5 shadow-[0_24px_56px_rgba(0,0,0,0.58)] transition-all duration-300 hover:border-[#D4AF37] ${
              plate.aspect === 'wide' ? 'md:col-span-2 lg:col-span-2' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setSlideDirection(1);
                setLightboxIndex(index);
              }}
              aria-label={`Inspect ${plate.title[language]}`}
              className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <div className="relative h-64 sm:h-76 w-full overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#101014]">
                <div data-gallery-zoom className="h-full w-full">
                  <ResilientHeritageImage
                    src={plate.image}
                    alt={plate.title[language]}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={
                      plate.focalPosition ? { objectPosition: plate.focalPosition } : undefined
                    }
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/85 via-[#101014]/15 to-transparent" />
                <span className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#101014]/75 text-[#FFF8E7] opacity-85 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>

              <div className="px-2.5 pt-4 pb-2">
                <div className="flex items-center justify-between gap-2 text-xs text-[#D4AF37] mb-1.5">
                  <span className="truncate">
                    {plate.credit[language]} · {plate.license}
                  </span>
                  <span className="font-mono text-[11px] text-[#D8C3A0]/70 tabular-nums shrink-0">
                    PL-{String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#FFF8E7] mb-2">
                  {plate.title[language]}
                </h3>
                <p className="text-sm text-[#D8C3A0]/85 leading-relaxed line-clamp-2">
                  {plate.caption[language]}
                </p>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* Fullscreen Animated Lightbox Dialog */}
      {activePlate && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePlate.title[language]}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const start = touchStartX.current;
            const end = e.changedTouches[0]?.clientX;
            if (start !== null && end !== undefined) {
              if (end - start > 50) {
                stepLightbox(-1);
              } else if (start - end > 50) {
                stepLightbox(1);
              }
            }
            touchStartX.current = null;
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#101014]/96 backdrop-blur-xl p-4 sm:p-8"
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
            <span className="font-mono text-xs text-[#D4AF37] tabular-nums">
              {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
              {String(visiblePlates.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={t.ch07.close}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#420D19]/80 text-[#FFF8E7] hover:border-[#D4AF37] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden">
            <button
              type="button"
              onClick={() => stepLightbox(-1)}
              aria-label={t.ch07.previous}
              className="absolute left-2 sm:left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#101014]/80 text-[#FFF8E7] hover:border-[#D4AF37] cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="max-h-[65vh] w-full overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#181216]">
              <AnimatePresence mode="wait" custom={slideDirection}>
                <motion.div
                  key={activePlate.id}
                  custom={slideDirection}
                  initial={{ opacity: 0, x: slideDirection * 48 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: slideDirection * -48 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full"
                >
                  <ResilientHeritageImage
                    src={activePlate.image}
                    alt={activePlate.title[language]}
                    className="mx-auto max-h-[65vh] w-full object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => stepLightbox(1)}
              aria-label={t.ch07.next}
              className="absolute right-2 sm:right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#101014]/80 text-[#FFF8E7] hover:border-[#D4AF37] cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="mx-auto w-full max-w-4xl text-center">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FFF8E7]">
              {activePlate.title[language]}
            </h3>
            <p className="mt-1.5 text-sm text-[#D8C3A0]">{activePlate.caption[language]}</p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-xs text-[#D4AF37]/90">
              <span>
                {t.ch07.creditPrefix}: {activePlate.credit[language]} ({activePlate.license})
              </span>
              <a
                href={activePlate.commonsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-[#D4AF37]/50 hover:text-[#FFF8E7]"
              >
                <span>{t.ch07.viewOriginal}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </ChapterSection>
  );
}
