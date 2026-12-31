import { useState } from 'react';
import { Compass } from 'lucide-react';
import { ChapterSection } from './ChapterSection';
import type { TranslationContent } from '../data/translations';

interface JourneyMapSectionProps {
  t: TranslationContent;
}

export function JourneyMapSection({ t }: JourneyMapSectionProps) {
  const stops = t.ch02.stops;
  const [selectedId, setSelectedId] = useState(stops[0]?.id ?? 'dantapura');
  const activeStop = stops.find((s) => s.id === selectedId) ?? stops[0];

  // Build SVG path string joining stops across the illustrated map
  const pathPoints = stops.map((s) => `${s.x} ${s.y}`).join(' L ');

  return (
    <ChapterSection
      id="journey"
      chapterNumber={2}
      theme="burgundy"
      eyebrow={t.ch02.chapter}
      title={t.ch02.title}
      subtitle={t.ch02.subtitle}
      lead={t.ch02.lead}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Interactive Historical Cartography Map (Vector SVG Parchment — No AI Artwork) */}
        <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#1B0D12] shadow-2xl min-h-[380px]">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label="Historical cartographic route from Eastern India across the Bay of Bengal to Sri Lanka"
          >
            <defs>
              <radialGradient id="parchmentGlow" cx="35%" cy="55%" r="70%">
                <stop offset="0%" stopColor="#3B121D" />
                <stop offset="65%" stopColor="#1D0A10" />
                <stop offset="100%" stopColor="#101014" />
              </radialGradient>
              <pattern id="rhumbGrid" width="12.5" height="12.5" patternUnits="userSpaceOnUse">
                <path
                  d="M 12.5 0 L 0 0 0 12.5"
                  fill="none"
                  stroke="#D4AF37"
                  strokeOpacity="0.1"
                  strokeWidth="0.2"
                />
              </pattern>
            </defs>

            <rect width="100" height="100" fill="url(#parchmentGlow)" />
            <rect width="100" height="100" fill="url(#rhumbGrid)" />

            {/* Stylized Eastern India / Kalinga Coastline */}
            <path
              d="M 0 0 L 42 0 C 39 10, 41 18, 37 26 C 34 33, 29 40, 24 47 C 21 51, 20 55, 19 59 L 0 59 Z"
              fill="#420D19"
              fillOpacity="0.68"
              stroke="#D4AF37"
              strokeOpacity="0.45"
              strokeWidth="0.35"
            />

            {/* Stylized Sri Lanka Island Coastline */}
            <path
              d="M 24 61 C 27 62, 30 66, 32 71 C 34 77, 32 84, 28 89 C 24 91, 21 88, 20 82 C 19 76, 20 68, 24 61 Z"
              fill="#420D19"
              fillOpacity="0.82"
              stroke="#D4AF37"
              strokeOpacity="0.6"
              strokeWidth="0.4"
            />

            {/* Decorative Compass Rose (East Bay of Bengal) */}
            <g transform="translate(74 44)" opacity="0.32" stroke="#D4AF37" fill="none">
              <circle cx="0" cy="0" r="11" strokeWidth="0.25" strokeDasharray="0.8 0.8" />
              <circle cx="0" cy="0" r="6" strokeWidth="0.25" />
              <path d="M 0 -13 L 0 13 M -13 0 L 13 0 M -8 -8 L 8 8 M -8 8 L 8 -8" strokeWidth="0.22" />
            </g>

            {/* Region Labels */}
            <text x="10" y="20" fill="#D8C3A0" fillOpacity="0.55" fontSize="2.6" letterSpacing="0.4">
              KALINGA
            </text>
            <text x="52" y="60" fill="#D4AF37" fillOpacity="0.38" fontSize="2.4" letterSpacing="0.6">
              BAY OF BENGAL
            </text>
            <text x="36" y="84" fill="#D8C3A0" fillOpacity="0.58" fontSize="2.5" letterSpacing="0.4">
              SRI LANKA
            </text>

            {/* Maritime Golden Route Line */}
            <path
              d={`M ${pathPoints}`}
              fill="none"
              stroke="#D4AF37"
              strokeWidth="0.65"
              strokeDasharray="1.6 1.2"
              strokeOpacity="0.92"
            />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/70 via-transparent to-[#101014]/25 pointer-events-none" />

          {/* Clickable Golden Location Markers */}
          {stops.map((stop, idx) => {
            const isSelected = stop.id === activeStop.id;
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => setSelectedId(stop.id)}
                aria-label={`${idx + 1}. ${stop.name}`}
                aria-pressed={isSelected}
                style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF8E7] ${
                  isSelected
                    ? 'h-9 w-9 border-[#FFF8E7] bg-[#D4AF37] text-[#101014] shadow-[0_0_24px_rgba(212,175,55,0.75)] scale-110 z-20'
                    : 'h-7 w-7 border-[#D4AF37] bg-[#420D19]/90 text-[#FFF8E7] hover:scale-110 hover:bg-[#650F23] z-10'
                }`}
              >
                <span className="font-mono text-[11px] font-bold">{idx + 1}</span>
              </button>
            );
          })}

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs text-[#D8C3A0] pointer-events-none">
            <span className="inline-flex items-center gap-1.5 bg-[#101014]/75 px-3 py-1.5 rounded-lg border border-[#D4AF37]/25">
              <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{activeStop.name}</span>
            </span>
          </div>
        </div>

        {/* Chronicle Route Selector & Details */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            {stops.map((stop, idx) => {
              const isSelected = stop.id === activeStop.id;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => setSelectedId(stop.id)}
                  className={`w-full text-left rounded-xl border p-4 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#D4AF37] bg-[#420D19]/90 shadow-lg'
                      : 'border-[#D4AF37]/20 bg-[#101014]/65 hover:border-[#D4AF37]/50 hover:bg-[#420D19]/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#D4AF37] mb-1">
                    <span className="font-medium tracking-wider uppercase">
                      {String(idx + 1).padStart(2, '0')} · {stop.region}
                    </span>
                    <span className="text-[#D8C3A0]/85">
                      {stop.sourceType === 'chronicle'
                        ? t.ch02.chronicleLabel
                        : t.ch02.traditionLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-[#FFF8E7]">
                    {stop.name}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Active Stop Reading Panel */}
          <div className="rounded-xl border border-[#D4AF37]/35 bg-[#101014]/85 p-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4AF37] mb-2">
              <span>{activeStop.period}</span>
              <span aria-hidden="true">·</span>
              <span>
                {activeStop.sourceType === 'chronicle'
                  ? t.ch02.chronicleLabel
                  : t.ch02.traditionLabel}
              </span>
            </div>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#FFF8E7]/90">
              {activeStop.summary}
            </p>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
}
