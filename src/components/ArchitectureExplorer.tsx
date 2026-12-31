import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, MapPin } from 'lucide-react';
import { ChapterSection } from './ChapterSection';
import { ResilientHeritageImage } from './HeritageMotifs';
import { ARCHITECTURE_HOTSPOTS, type ArchitectureHotspot } from '../data/architecture';
import type { TranslationContent } from '../data/translations';
import type { Language } from '../utils/heritageLogic';

interface ArchitectureExplorerProps {
  t: TranslationContent;
  language: Language;
}

export function ArchitectureExplorer({ t, language }: ArchitectureExplorerProps) {
  const [selectedHotspot, setSelectedHotspot] = useState<ArchitectureHotspot | null>(
    ARCHITECTURE_HOTSPOTS[0]
  );

  return (
    <ChapterSection
      id="architecture"
      chapterNumber={4}
      theme="burgundy"
      eyebrow={t.ch04.chapter}
      title={t.ch04.title}
      subtitle={t.ch04.sinhalaTitle}
      lead={t.ch04.lead}
    >
      <p className="text-xs sm:text-sm text-[#D8C3A0] mb-6 flex items-center gap-2">
        <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
        <span>{t.ch04.hotspotInstruction}</span>
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Digital Museum Specimen Elevation Stage */}
        <div className="lg:col-span-7 space-y-5" data-gsap-photo-reveal>
          <div className="relative rounded-2xl border border-[#D4AF37]/30 bg-[#12080C] p-3 sm:p-4 shadow-[0_32px_80px_rgba(0,0,0,0.68)]">
            {/* Warm Radial Museum Rim Light */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.14),transparent_68%)] -z-10"
              aria-hidden="true"
            />

            {/* Interactive Architectural Photograph with Locked 3:2 Hotspots (native 5472x3648) */}
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-[#D4AF37]/35 bg-[#1C0A10]">
              <ResilientHeritageImage
                src="/src/assets/images/paththirippuwa_architecture_main.webp"
                alt="Exterior architecture of Sri Dalada Maligawa showing Mahawahalkada, Ran Viyana golden roof, Paththirippuwa, and Walakulu Bamma"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/75 via-transparent to-transparent pointer-events-none" />
              <p className="pointer-events-none absolute bottom-3 left-4 text-[11px] text-[#D8C3A0]/90">
                Photo: Bergentroll · Wikimedia Commons (CC0 1.0)
              </p>

              {ARCHITECTURE_HOTSPOTS.map((spot) => {
                const isSelected = selectedHotspot?.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedHotspot(spot)}
                    aria-label={`${spot.number} ${spot.name[language]}`}
                    aria-pressed={isSelected}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border font-mono text-xs font-bold tabular-nums transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF8E7] ${
                      isSelected
                        ? 'h-10 w-10 border-[#FFF8E7] bg-[#D4AF37] text-[#101014] ring-4 ring-[#D4AF37]/30 shadow-[0_0_24px_rgba(212,175,55,0.8)] scale-110 z-20'
                        : 'h-8 w-8 border-[#D4AF37] bg-[#101014]/88 text-[#FFF8E7] hover:scale-110 hover:bg-[#420D19] z-10'
                    }`}
                  >
                    {spot.number}
                  </button>
                );
              })}
            </div>

            {/* Museum Specimen Visual Thumbnail Index */}
            <div className="mt-3.5 grid grid-cols-5 gap-2 sm:gap-3">
              {ARCHITECTURE_HOTSPOTS.map((spot) => {
                const isSelected = selectedHotspot?.id === spot.id;
                return (
                  <button
                    key={`thumb-${spot.id}`}
                    type="button"
                    onClick={() => setSelectedHotspot(spot)}
                    aria-label={`${spot.number} ${spot.name[language]}`}
                    aria-pressed={isSelected}
                    className={`group relative overflow-hidden rounded-lg border text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                      isSelected
                        ? 'border-[#D4AF37] bg-[#420D19]/75 shadow-[0_8px_20px_rgba(212,175,55,0.22)]'
                        : 'border-[#D4AF37]/20 bg-[#180C10]/80 opacity-75 hover:opacity-100 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <ResilientHeritageImage
                        src={spot.image}
                        alt={spot.name[language]}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-2 py-1.5 flex items-center justify-between gap-1">
                      <span className="font-mono text-[10px] text-[#D4AF37] tabular-nums">
                        {spot.number}
                      </span>
                      <span className="hidden sm:inline text-[10px] text-[#FFF8E7]/85 truncate">
                        {spot.name[language]}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Digital Museum Accession Card & Selector */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          {selectedHotspot ? (
            <article className="relative rounded-2xl border border-[#D4AF37]/40 bg-[#101014]/88 backdrop-blur-xl p-6 shadow-[0_28px_64px_rgba(0,0,0,0.65)] flex-1 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedHotspot.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="text-xs font-medium tracking-wider uppercase text-[#D4AF37] tabular-nums">
                        {selectedHotspot.number} · {selectedHotspot.category[language]}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FFF8E7] mt-1">
                        {selectedHotspot.name[language]}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedHotspot(null)}
                      aria-label={t.ch04.closePanel}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#420D19]/70 text-[#FFF8E7] hover:border-[#D4AF37] transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Layered Specimen Plate View */}
                  <div className="relative mb-5 overflow-hidden rounded-xl border border-[#D4AF37]/35 bg-[#1B0C12] shadow-lg">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <ResilientHeritageImage
                        src={selectedHotspot.image}
                        alt={selectedHotspot.name[language]}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/85 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute bottom-2.5 left-3 right-3 text-[11px] text-[#D8C3A0]">
                      {selectedHotspot.credit}
                    </span>
                  </div>

                  {/* Museum Accession Metadata Rows */}
                  <dl className="mb-4 divide-y divide-[#D4AF37]/15 border-y border-[#D4AF37]/20 text-xs">
                    <div className="flex items-center justify-between gap-4 py-2">
                      <dt className="uppercase tracking-widest text-[#D8C3A0]/70 shrink-0">
                        Plate
                      </dt>
                      <dd className="font-mono text-[#D4AF37] tabular-nums">
                        ARCH-{selectedHotspot.number}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-2">
                      <dt className="uppercase tracking-widest text-[#D8C3A0]/70 shrink-0">
                        {language === 'si' ? 'වර්ගීකරණය' : 'Archive Class'}
                      </dt>
                      <dd className="text-right text-[#FFF8E7]/90 truncate">
                        {selectedHotspot.category[language]}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-xs font-semibold tracking-wider uppercase text-[#D8C3A0] mb-1.5">
                    {t.ch04.significanceLabel}
                  </p>
                  <p className="text-sm text-[#FFF8E7]/92 leading-relaxed mb-3">
                    {selectedHotspot.significance[language]}
                  </p>
                  <p className="text-sm text-[#D8C3A0]/85 leading-relaxed">
                    {selectedHotspot.description[language]}
                  </p>
                </motion.div>
              </AnimatePresence>
            </article>
          ) : (
            <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#101014]/65 p-6 flex items-center justify-center text-center flex-1 min-h-[260px]">
              <p className="text-sm text-[#D8C3A0] max-w-xs">{t.ch04.hotspotInstruction}</p>
            </div>
          )}

          {/* Quick Architectural Feature Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {ARCHITECTURE_HOTSPOTS.map((spot) => {
              const isSelected = selectedHotspot?.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedHotspot(spot)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#D4AF37] bg-[#420D19]/85 text-[#FFF8E7] font-medium'
                      : 'border-[#D4AF37]/20 bg-[#101014]/60 text-[#D8C3A0] hover:border-[#D4AF37]/50 hover:text-[#FFF8E7]'
                  }`}
                >
                  <span className="truncate">{spot.name[language]}</span>
                  <span className="font-mono text-xs text-[#D4AF37] ml-2 shrink-0 tabular-nums">
                    {spot.number}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </ChapterSection>
  );
}
