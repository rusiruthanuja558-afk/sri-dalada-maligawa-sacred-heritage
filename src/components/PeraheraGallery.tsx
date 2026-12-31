import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChapterSection } from './ChapterSection';
import { ResilientHeritageImage } from './HeritageMotifs';
import { useParallaxImage } from '../hooks/useScrollAnimation';
import type { TranslationContent } from '../data/translations';

gsap.registerPlugin(ScrollTrigger);

interface PeraheraGalleryProps {
  t: TranslationContent;
}

export function PeraheraGallery({ t }: PeraheraGalleryProps) {
  const trackWrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const emberCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const featuredImageRef = useRef<HTMLDivElement | null>(null);

  useParallaxImage(featuredImageRef, { yDistance: 4, initialScale: 1.07 });

  // Subtle floating torch embers on nocturnal backdrop
  useEffect(() => {
    const canvas = emberCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth || 960;
      canvas.height = canvas.offsetHeight || 500;
    };
    resize();
    window.addEventListener('resize', resize);

    const embers = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 71) % 100) / 100,
      y: ((i * 43) % 100) / 100,
      r: 1 + (i % 3) * 0.55,
      vy: 0.00045 + (i % 4) * 0.00018,
      alpha: 0.25 + (i % 4) * 0.14,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const e of embers) {
        e.y -= e.vy;
        if (e.y < -0.02) e.y = 1.02;
        ctx.beginPath();
        ctx.arc(e.x * canvas.width, e.y * canvas.height, e.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${e.alpha})`;
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Scroll-controlled horizontal drift
  useEffect(() => {
    const wrapper = trackWrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        track,
        { xPercent: 0 },
        {
          xPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    }, wrapper);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative overflow-hidden bg-[#22060D]">
      <canvas
        ref={emberCanvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full z-0"
        aria-hidden="true"
      />

      <ChapterSection
        id="esala-perahera"
        chapterNumber={6}
        theme="burgundy"
        eyebrow={t.ch06.chapter}
        title={t.ch06.title}
        subtitle={t.ch06.sinhalaTitle}
        lead={t.ch06.lead}
      >
        {/* Featured Nocturnal Procession Plate with Depth Framing */}
        <div
          className="relative rounded-2xl border border-[#D4AF37]/40 bg-[#101014] p-2 sm:p-3 shadow-[0_32px_80px_rgba(0,0,0,0.75)] mb-10"
          data-gsap-photo-reveal
        >
          <div className="relative overflow-hidden rounded-xl aspect-[16/9] w-full">
            <div ref={featuredImageRef} className="h-full w-full">
              <ResilientHeritageImage
                src="/src/assets/images/perahera_elephants.webp"
                alt="Illuminated ceremonial tuskers carrying the sacred canopy at the Kandy Esala Perahera"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/92 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-end justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#D8C3A0] max-w-xl">
                Kandy Esala Perahera Ceremonial Procession · Photo by Daniel Liabeuf · Wikimedia Commons (CC BY-SA 3.0)
              </p>
            </div>
          </div>
        </div>

        {/* Scroll-Driven Horizontal Procession Panels */}
        <div ref={trackWrapperRef} className="overflow-x-auto pb-4">
          <div ref={trackRef} className="flex gap-6 min-w-max lg:min-w-0 lg:grid lg:grid-cols-3">
            {t.ch06.panels.map((panel) => (
              <article
                key={panel.index}
                className="w-[82vw] sm:w-[360px] lg:w-auto overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#14070B]/92 shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
              >
                <div className="h-52 w-full overflow-hidden">
                  <ResilientHeritageImage
                    src={panel.image}
                    alt={panel.title}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="font-mono text-xs tracking-widest text-[#D4AF37] tabular-nums">
                    {panel.index}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#FFF8E7] mt-1 mb-2">
                    {panel.title}
                  </h3>
                  <p className="text-sm text-[#D8C3A0]/88 leading-relaxed">{panel.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </ChapterSection>
    </div>
  );
}
