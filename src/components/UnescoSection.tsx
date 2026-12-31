import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { ChapterSection } from './ChapterSection';
import { ResilientHeritageImage } from './HeritageMotifs';
import { useParallaxImage } from '../hooks/useScrollAnimation';
import type { TranslationContent } from '../data/translations';

interface UnescoSectionProps {
  t: TranslationContent;
}

export function UnescoSection({ t }: UnescoSectionProps) {
  const panoramaRef = useRef<HTMLDivElement | null>(null);
  useParallaxImage(panoramaRef, { yDistance: 4, initialScale: 1.07 });

  return (
    <ChapterSection
      id="unesco"
      chapterNumber={9}
      theme="dark"
      eyebrow={t.ch09.chapter}
      title={t.ch09.title}
      subtitle={t.ch09.subtitle}
      lead={t.ch09.lead}
    >
      {/* Wide Panoramic Kandy Landscape with Layered Museum Matte Frame */}
      <div
        className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#161014] p-2 sm:p-3 shadow-[0_30px_70px_rgba(0,0,0,0.68)] mb-10"
        data-gsap-photo-reveal
      >
        <div className="relative overflow-hidden rounded-xl aspect-[16/9] w-full">
          <div ref={panoramaRef} className="h-full w-full">
            <ResilientHeritageImage
              src="/src/assets/images/kandy_lake_unesco_panorama.webp"
              alt="Sacred City of Kandy overlooking Kandy Lake and Sri Dalada Maligawa · Photo by Niranjan Ramamurthy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/90 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#D8C3A0] flex flex-wrap items-center gap-2">
              <span className="text-[#D4AF37] font-semibold">{t.ch09.inscriptionYear}</span>
              <span aria-hidden="true">·</span>
              <span>{t.ch09.criteriaLabel}</span>
            </div>
            <a
              href="https://whc.unesco.org/en/list/450/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-[#D4AF37] bg-[#101014]/85 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FFF8E7] hover:bg-[#D4AF37] hover:text-[#101014] transition-colors whitespace-nowrap"
            >
              <span>{t.ch09.unescoCta}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Heritage Conservation Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-gsap-reveal>
        {t.ch09.pillars.map((pillar, idx) => (
          <article
            key={pillar.title}
            className="rounded-2xl border border-[#D4AF37]/25 bg-[#171216] p-6 shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
          >
            <span className="font-mono text-xs text-[#D4AF37] tabular-nums">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <h3 className="font-display text-lg font-semibold text-[#FFF8E7] mt-1 mb-2">
              {pillar.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#D8C3A0]/88">{pillar.detail}</p>
          </article>
        ))}
      </div>
    </ChapterSection>
  );
}
