import { useRef, type ReactNode } from 'react';
import { useScrollReveal } from '../hooks/useScrollAnimation';
import { formatChapterLabel } from '../utils/heritageLogic';

interface ChapterSectionProps {
  id: string;
  chapterNumber: number;
  totalChapters?: number;
  theme?: 'dark' | 'burgundy' | 'ivory';
  eyebrow: string;
  title: string;
  subtitle?: string;
  lead?: string;
  children: ReactNode;
}

export function ChapterSection({
  id,
  chapterNumber,
  totalChapters = 9,
  theme = 'dark',
  eyebrow,
  title,
  subtitle,
  lead,
  children,
}: ChapterSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal(sectionRef);

  const themeClasses = {
    dark: 'bg-[#101014] text-[#FFF8E7]',
    burgundy: 'bg-gradient-to-b from-[#420D19] via-[#2B0810] to-[#101014] text-[#FFF8E7]',
    ivory: 'bg-[#FFF8E7] text-[#101014]',
  }[theme];

  const eyebrowColor = theme === 'ivory' ? 'text-[#650F23]' : 'text-[#D4AF37]';
  const subtitleColor = theme === 'ivory' ? 'text-[#650F23]/85' : 'text-[#D8C3A0]';
  const leadColor = theme === 'ivory' ? 'text-[#101014]/80' : 'text-[#FFF8E7]/85';
  const borderColor = theme === 'ivory' ? 'border-[#B89445]/30' : 'border-[#D4AF37]/22';

  return (
    <section
      id={id}
      ref={sectionRef}
      data-chapter={chapterNumber}
      className={`relative py-20 sm:py-28 px-5 sm:px-10 ${themeClasses}`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Documentary Chapter Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 border-b ${borderColor} pb-8 mb-12`}
          data-gsap-reveal
        >
          <div className="max-w-3xl">
            <p className={`text-xs font-medium tracking-[0.24em] uppercase ${eyebrowColor} mb-3`}>
              {eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-wide leading-[1.12]">
              {title}
            </h2>
            {subtitle && (
              <p className={`font-editorial text-xl sm:text-2xl italic mt-2 ${subtitleColor}`}>
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
            <span className={`font-mono text-sm tracking-widest tabular-nums whitespace-nowrap shrink-0 ${eyebrowColor}`}>
              {formatChapterLabel(chapterNumber, totalChapters)}
            </span>
            {lead && (
              <p className={`text-sm max-w-sm md:text-right leading-relaxed ${leadColor}`}>
                {lead}
              </p>
            )}
          </div>
        </div>

        {children}
      </div>
    </section>
  );
}
