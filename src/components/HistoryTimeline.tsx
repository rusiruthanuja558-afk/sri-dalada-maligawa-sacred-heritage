import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ChapterSection } from './ChapterSection';
import { ResilientHeritageImage } from './HeritageMotifs';
import { ROYAL_ERAS } from '../data/history';
import { stepCircularIndex, type Language } from '../utils/heritageLogic';
import type { TranslationContent } from '../data/translations';

interface HistoryTimelineProps {
  t: TranslationContent;
  language: Language;
}

export function HistoryTimeline({ t, language }: HistoryTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const selectEra = (idx: number) => {
    setActiveIndex(idx);
    const container = trackRef.current;
    if (!container) return;
    const card = container.children[idx] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  return (
    <ChapterSection
      id="history"
      chapterNumber={3}
      theme="dark"
      eyebrow={t.ch03.chapter}
      title={t.ch03.title}
      subtitle={t.ch03.sinhalaTitle}
      lead={t.ch03.lead}
    >
      {/* Era Step Controls & Horizontal Index */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Royal eras">
          {ROYAL_ERAS.map((era, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={era.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectEra(idx)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#101014] font-semibold'
                    : 'border border-[#D4AF37]/30 bg-[#1A1417] text-[#D8C3A0] hover:border-[#D4AF37] hover:text-[#FFF8E7]'
                }`}
              >
                {era.period}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-[#D8C3A0]/80 mr-2 hidden md:inline">
            {t.ch03.scrollHint}
          </span>
          <button
            type="button"
            onClick={() => selectEra(stepCircularIndex(activeIndex, -1, ROYAL_ERAS.length))}
            aria-label="Previous royal era"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#420D19]/70 text-[#FFF8E7] hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => selectEra(stepCircularIndex(activeIndex, 1, ROYAL_ERAS.length))}
            aria-label="Next royal era"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#420D19]/70 text-[#FFF8E7] hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Cinematic Timeline Track */}
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 scroll-smooth"
      >
        {ROYAL_ERAS.map((era, idx) => {
          const isActive = idx === activeIndex;
          return (
            <article
              key={era.id}
              onClick={() => setActiveIndex(idx)}
              className={`snap-center shrink-0 w-[88vw] sm:w-[540px] lg:w-[680px] rounded-2xl border overflow-hidden transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'border-[#D4AF37] bg-[#1D0B10] shadow-[0_20px_50px_rgba(0,0,0,0.65)]'
                  : 'border-[#D4AF37]/25 bg-[#151216] opacity-85 hover:opacity-100'
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch h-full">
                <div className="md:col-span-5 relative min-h-[220px] md:min-h-full overflow-hidden">
                  <ResilientHeritageImage
                    src={era.image}
                    alt={era.title[language]}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#1D0B10]/85 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 font-mono text-xs tracking-widest text-[#D4AF37] bg-[#101014]/80 px-2.5 py-1 rounded">
                    {era.period}
                  </span>
                </div>

                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium tracking-widest uppercase text-[#D4AF37] mb-2">
                      {era.monarchOrEra[language]}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FFF8E7] mb-3">
                      {era.title[language]}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#FFF8E7]/85">
                      {era.summary[language]}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D4AF37]/20">
                    <p className="text-xs text-[#D8C3A0] leading-relaxed">
                      {era.architecturalLegacy[language]}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </ChapterSection>
  );
}
