import { Camera, ExternalLink } from 'lucide-react';
import { IMAGE_CREDITS } from '../data/imageCredits';
import { ResilientHeritageImage } from './HeritageMotifs';
import type { TranslationContent } from '../data/translations';
import type { Language } from '../utils/heritageLogic';

interface ImageCreditsSectionProps {
  t: TranslationContent;
  language: Language;
}

export function ImageCreditsSection({ t, language }: ImageCreditsSectionProps) {
  return (
    <section
      id="image-credits"
      aria-label={t.ch07.creditsTitle}
      className="scroll-mt-24 bg-[#120D11] text-[#FFF8E7] border-t border-[#D4AF37]/25 pt-24 pb-16 sm:pb-20 px-5 sm:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#D4AF37]/20 mb-8">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] uppercase text-[#D4AF37] mb-2">
              <Camera className="w-3.5 h-3.5" />
              <span>Wikimedia Commons Archive</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#FFF8E7]">
              {t.ch07.creditsTitle}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#D8C3A0]/85 max-w-xl leading-relaxed">
            {t.ch07.creditsLead}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {IMAGE_CREDITS.map((entry) => (
            <article
              key={entry.id}
              className="flex items-start gap-3.5 rounded-xl border border-[#D4AF37]/22 bg-[#171115] p-3.5 hover:border-[#D4AF37]/50 transition-colors"
            >
              <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg border border-[#D4AF37]/25 bg-[#101014]">
                <ResilientHeritageImage
                  src={entry.image}
                  alt={entry.subject[language]}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <h3 className="text-xs font-semibold text-[#FFF8E7] leading-snug line-clamp-2">
                  {entry.subject[language]}
                </h3>
                <p className="text-[11px] text-[#D8C3A0]/85 truncate">
                  {entry.photographer}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px]">
                  <a
                    href={entry.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-[#D4AF37]/35 px-1.5 py-0.5 font-mono text-[10px] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#101014] transition-colors"
                  >
                    {entry.license}
                  </a>
                  <a
                    href={entry.commonsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#D8C3A0] hover:text-[#FFF8E7] underline decoration-[#D4AF37]/40"
                  >
                    <span>Commons</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
