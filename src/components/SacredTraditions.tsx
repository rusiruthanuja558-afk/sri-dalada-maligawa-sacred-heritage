import { ChapterSection } from './ChapterSection';
import { GoldenDivider } from './HeritageMotifs';
import type { TranslationContent } from '../data/translations';

interface SacredTraditionsProps {
  t: TranslationContent;
}

export function SacredTraditions({ t }: SacredTraditionsProps) {
  return (
    <ChapterSection
      id="traditions"
      chapterNumber={5}
      theme="ivory"
      eyebrow={t.ch05.chapter}
      title={t.ch05.title}
      subtitle={t.ch05.sinhalaTitle}
      lead={t.ch05.lead}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7" data-gsap-reveal>
        {t.ch05.cards.map((card, idx) => (
          <article
            key={card.title}
            className="flex flex-col justify-between rounded-2xl border border-[#B89445]/35 bg-[#FFFFFF]/80 p-7 shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#650F23] font-medium tracking-wider uppercase mb-3">
                <span>{card.kicker}</span>
                <span className="font-mono text-[#B89445]">{String(idx + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#420D19] mb-3">
                {card.title}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#101014]/82">
                {card.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      <GoldenDivider className="my-10" />

      <p className="mx-auto max-w-2xl text-center text-xs sm:text-sm text-[#650F23] leading-relaxed">
        {t.ch05.scheduleNotice}
      </p>
    </ChapterSection>
  );
}
