import { useRef } from 'react';
import { ChapterSection } from './ChapterSection';
import { GoldenDivider, ResilientHeritageImage } from './HeritageMotifs';
import { useParallaxImage } from '../hooks/useScrollAnimation';
import type { TranslationContent } from '../data/translations';

interface SacredRelicSectionProps {
  t: TranslationContent;
}

export function SacredRelicSection({ t }: SacredRelicSectionProps) {
  const primaryArtRef = useRef<HTMLDivElement | null>(null);
  const insetArtRef = useRef<HTMLDivElement | null>(null);

  useParallaxImage(primaryArtRef, { yDistance: 5, initialScale: 1.08 });
  useParallaxImage(insetArtRef, { yDistance: 6, initialScale: 1.06, reverse: true });

  return (
    <ChapterSection
      id="sacred-relic"
      chapterNumber={1}
      theme="ivory"
      eyebrow={t.ch01.chapter}
      title={t.ch01.title}
      subtitle={t.ch01.sinhalaTitle}
      lead={t.ch01.lead}
    >
      {/* Editorial Monograph 2-Column Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6" data-gsap-reveal>
          <div className="space-y-5 max-w-prose">
            {t.ch01.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`text-base sm:text-[17px] leading-[1.8] text-[#101014]/88 ${
                  idx === 0
                    ? 'first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:text-[#650F23] first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                    : ''
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Historical vs Tradition Curatorial Distinction */}
          <div className="rounded-xl border border-[#B89445]/35 bg-[#F5ECD7] p-5 text-sm leading-relaxed text-[#420D19]">
            {t.ch01.distinctionNote}
          </div>

          {/* Three Heritage Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#B89445]/30">
            {t.ch01.pillars.map((pillar) => (
              <div key={pillar.index} className="space-y-1.5">
                <span className="font-display text-xs tracking-widest uppercase text-[#650F23]">
                  {pillar.index}. {pillar.label}
                </span>
                <p className="text-sm text-[#101014]/75 leading-relaxed">{pillar.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Layered Archival Dual-Photo Composition with Opposing Depth Parallax */}
        <div className="lg:col-span-5 flex flex-col" data-gsap-photo-reveal>
          <div className="relative flex-1 pb-10 pl-3 sm:pl-6">
            {/* Soft warm architectural rim shadow */}
            <div
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-[radial-gradient(circle_at_70%_30%,rgba(184,148,69,0.22),transparent_70%)]"
              aria-hidden="true"
            />

            {/* Primary Layered Lotus & Temple Plate */}
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-[#B89445]/50 bg-[#101014] shadow-[0_28px_60px_rgba(66,13,25,0.24)]">
              <div ref={primaryArtRef} className="h-full w-full">
                <ResilientHeritageImage
                  src="/src/assets/images/paththirippuwa_lotus_foreground.webp"
                  alt="Lotus offerings overlooking Sri Dalada Maligawa moat and Paththirippuwa, Kandy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101014]/95 via-[#101014]/70 to-transparent p-5 pl-5 sm:pl-44">
                <p className="text-xs font-medium tracking-wider uppercase text-[#D4AF37]">
                  Sacred Offerings · Sri Dalada Maligawa
                </p>
                <p className="text-xs text-[#D8C3A0] mt-1">
                  Photo by Shenalit · Wikimedia Commons (CC BY-SA 4.0)
                </p>
              </div>
            </div>

            {/* Foreground Offset Architectural Detail Inset */}
            <div className="hidden sm:block absolute left-0 bottom-0 w-40 md:w-44 overflow-hidden rounded-xl border-2 border-[#FFF8E7] bg-[#101014] shadow-[0_22px_45px_rgba(16,16,20,0.45)] ring-1 ring-[#B89445]/60">
              <div ref={insetArtRef} className="aspect-[4/3] w-full overflow-hidden">
                <ResilientHeritageImage
                  src="/src/assets/images/paththirippuwa_closeup_shenalit.webp"
                  alt="Close architectural detail of Paththirippuwa and sanctuary roofline"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <GoldenDivider className="my-14" />

      {/* Golden Animated Lineage Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-gsap-reveal>
        {t.ch01.timelineMilestones.map((item, index) => (
          <article
            key={item.era}
            className="relative rounded-xl border border-[#B89445]/35 bg-[#FFFFFF]/75 p-6 transition-transform duration-200 hover:-translate-y-0.5 shadow-[0_12px_28px_rgba(66,13,25,0.06)]"
          >
            <div className="flex items-center justify-between text-xs text-[#650F23] font-medium mb-3">
              <span className="tabular-nums">{item.era}</span>
              <span className="font-mono text-[#B89445] tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="font-display text-lg font-semibold text-[#420D19] mb-2">
              {item.heading}
            </h3>
            <p className="text-sm text-[#101014]/80 leading-relaxed">{item.detail}</p>
          </article>
        ))}
      </div>
    </ChapterSection>
  );
}
