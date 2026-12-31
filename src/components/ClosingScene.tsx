import { useRef } from 'react';
import { ArrowUp, RotateCcw } from 'lucide-react';
import { KandyanLotusCrest, ResilientHeritageImage } from './HeritageMotifs';
import { useParallaxImage } from '../hooks/useScrollAnimation';
import type { TranslationContent } from '../data/translations';

interface ClosingSceneProps {
  t: TranslationContent;
  onReplayIntro: () => void;
}

export function ClosingScene({ t, onReplayIntro }: ClosingSceneProps) {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  useParallaxImage(backdropRef, { yDistance: 6, initialScale: 1.09 });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      aria-label={t.closing.title}
      className="relative min-h-[78vh] w-full overflow-hidden bg-[#101014] flex flex-col items-center justify-center text-center px-6 py-24"
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div ref={backdropRef} className="h-full w-full">
          <ResilientHeritageImage
            src="/src/assets/images/temple_sunset_dusk.webp"
            alt="Sri Dalada Maligawa at twilight · Photo by Krishantha Piyanandana"
            className="h-full w-full object-cover opacity-55"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#101014] via-[#420D19]/55 to-[#420D19]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(212,175,55,0.16),transparent_62%)]" />
      </div>

      <div className="relative z-10 max-w-3xl flex flex-col items-center">
        <KandyanLotusCrest className="w-16 h-16 mb-6" />

        <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[0.14em] text-[#FFF8E7]">
          {t.closing.title}
        </h2>

        <p className="font-editorial text-2xl sm:text-3xl text-[#D4AF37] italic mt-3">
          {t.closing.subtitle}
        </p>

        <p className="text-sm sm:text-base text-[#D8C3A0] mt-2">
          {t.closing.sinhalaSubtitle}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-[#D4AF37] px-6 py-3 text-xs font-semibold tracking-wider uppercase text-[#101014] hover:bg-[#FFF8E7] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.closing.exploreAgain}</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/55 bg-[#101014]/70 px-6 py-3 text-xs font-medium tracking-wider uppercase text-[#FFF8E7] hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 text-[#D4AF37]" />
            <span>{t.closing.backToTop}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
