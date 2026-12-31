import { ExternalLink, MapPin } from 'lucide-react';
import { ChapterSection } from './ChapterSection';
import type { TranslationContent } from '../data/translations';

interface VisitorInformationProps {
  t: TranslationContent;
}

export function VisitorInformation({ t }: VisitorInformationProps) {
  return (
    <ChapterSection
      id="visit"
      chapterNumber={8}
      theme="ivory"
      eyebrow={t.ch08.chapter}
      title={t.ch08.title}
      subtitle={t.ch08.sinhalaTitle}
      lead={t.ch08.lead}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Precinct Location & Stylized Orientation Map */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#B89445]/40 bg-[#FFFFFF]/85 p-6 shadow-sm">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#650F23] mb-1">
              {t.ch08.locationLabel}
            </p>
            <p className="font-display text-lg font-semibold text-[#101014]">
              {t.ch08.locationValue}
            </p>
            <p className="text-xs font-mono text-[#650F23]/80 mt-1 tabular-nums">
              {t.ch08.coordinatesLabel}
            </p>

            {/* Interactive SVG Kandy Precinct Orientation Map */}
            <div className="my-5 overflow-hidden rounded-xl border border-[#B89445]/35 bg-[#F5ECD7] p-3">
              <svg
                viewBox="0 0 360 220"
                className="w-full h-44"
                role="img"
                aria-label="Orientation diagram of Sri Dalada Maligawa beside Kandy Lake"
              >
                <rect width="360" height="220" fill="#F5ECD7" />
                {/* Udawattakele Hill backdrop */}
                <path
                  d="M0 55 Q90 20 180 42 T360 35 L360 0 L0 0 Z"
                  fill="#D8C3A0"
                  fillOpacity="0.45"
                />
                {/* Kandy Lake (Kiri Muhuda) */}
                <path
                  d="M65 135 Q140 120 250 132 Q315 140 330 165 Q285 198 180 192 Q80 188 65 135 Z"
                  fill="#2B4B59"
                  fillOpacity="0.22"
                  stroke="#2B4B59"
                  strokeWidth="1.2"
                />
                <text
                  x="195"
                  y="167"
                  textAnchor="middle"
                  className="fill-[#2B4B59] text-[10px] font-medium"
                >
                  Kandy Lake (Kiri Muhuda)
                </text>
                {/* Sri Dalada Veediya avenue */}
                <path
                  d="M12 118 L295 112"
                  stroke="#B89445"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />
                <text x="64" y="108" className="fill-[#650F23] text-[9px] font-medium">
                  Sri Dalada Veediya
                </text>
                {/* Temple Complex Marker */}
                <g transform="translate(215, 86)">
                  <rect
                    x="-28"
                    y="-16"
                    width="56"
                    height="32"
                    rx="4"
                    fill="#420D19"
                    stroke="#D4AF37"
                    strokeWidth="1.5"
                  />
                  <polygon points="0,-24 10,-16 -10,-16" fill="#D4AF37" />
                  <circle cx="0" cy="0" r="4" fill="#D4AF37" />
                </g>
                <text
                  x="215"
                  y="56"
                  textAnchor="middle"
                  className="fill-[#420D19] text-[10px] font-bold"
                >
                  Sri Dalada Maligawa
                </text>
              </svg>
            </div>

            <p className="text-xs leading-relaxed text-[#650F23] bg-[#F5ECD7]/90 rounded-lg p-3.5 border border-[#B89445]/25">
              {t.ch08.officialNotice}
            </p>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href="https://www.google.com/maps/search/?api=1&query=7.2936,80.6413"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#420D19] px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[#FFF8E7] hover:bg-[#650F23] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.ch08.directionsCta}</span>
            </a>

            <a
              href="https://sridaladamaligawa.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B89445] bg-transparent px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[#420D19] hover:bg-[#F5ECD7] transition-colors"
            >
              <span>{t.ch08.officialPortalCta}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Etiquette, Attire, Photography & Accessibility */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#B89445]/40 bg-[#FFFFFF]/85 p-6 sm:p-8 shadow-sm">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#420D19] mb-6">
              {t.ch08.etiquetteTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {t.ch08.etiquetteItems.map((item, idx) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-[#B89445]/25 bg-[#FFF8E7]/70 p-5"
                >
                  <span className="font-mono text-xs text-[#B89445]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h4 className="font-display text-base font-semibold text-[#420D19] mt-1 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#101014]/82">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
}
