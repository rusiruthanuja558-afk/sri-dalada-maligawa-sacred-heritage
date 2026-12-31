import { ExternalLink } from 'lucide-react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { KandyanLotusCrest } from './HeritageMotifs';
import type { TranslationContent } from '../data/translations';
import type { Language } from '../utils/heritageLogic';

interface FooterProps {
  t: TranslationContent;
  language: Language;
  onToggleLanguage: () => void;
}

export function Footer({ t, language, onToggleLanguage }: FooterProps) {
  const chapters = [
    { href: '#sacred-relic', label: t.nav.sacredRelic },
    { href: '#journey', label: t.nav.journey },
    { href: '#history', label: t.nav.history },
    { href: '#architecture', label: t.nav.architecture },
    { href: '#traditions', label: t.nav.traditions },
    { href: '#esala-perahera', label: t.nav.perahera },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#visit', label: t.nav.visit },
    { href: '#unesco', label: t.nav.unesco },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#420D19] to-[#101014] text-[#FFF8E7] border-t border-[#D4AF37]/25 px-5 sm:px-10 pt-16 pb-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D4AF37]/20">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <KandyanLotusCrest className="w-10 h-10 shrink-0" />
              <div>
                <h2 className="font-display text-xl font-semibold tracking-wider text-[#FFF8E7]">
                  {t.nav.brand}
                </h2>
                <p className="text-xs text-[#D4AF37]">{t.footer.tagline}</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#D8C3A0]/85 leading-relaxed max-w-md">
              {t.footer.creditsNote}
            </p>
            <div className="pt-1">
              <LanguageSwitcher language={language} onToggle={onToggleLanguage} />
            </div>
          </div>

          {/* Chapters Index */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-4">
              {t.footer.sectionsTitle}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs sm:text-sm text-[#D8C3A0]">
              {chapters.map((ch) => (
                <li key={ch.href}>
                  <a href={ch.href} className="hover:text-[#FFF8E7] transition-colors">
                    {ch.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official References */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-4">
              {t.footer.resourcesTitle}
            </h3>
            <a
              href="https://sridaladamaligawa.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs sm:text-sm text-[#D8C3A0] hover:text-[#FFF8E7] transition-colors"
            >
              <span>{t.footer.officialTempleLink}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
            <a
              href="https://whc.unesco.org/en/list/450/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs sm:text-sm text-[#D8C3A0] hover:text-[#FFF8E7] transition-colors"
            >
              <span>{t.footer.unescoListingLink}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
            <a
              href="#image-credits"
              className="flex items-center gap-1.5 text-xs sm:text-sm text-[#D4AF37] hover:text-[#FFF8E7] transition-colors"
            >
              <span>{t.ch07.creditsTitle}</span>
            </a>
            <p className="text-xs text-[#D8C3A0]/75 leading-relaxed pt-2">
              {t.meta.independentDisclaimer}
            </p>
          </div>
        </div>

        {/* RIXORA STUDIO Credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8C3A0]/80">
          <a
            href="https://rixorastudio.rixorastudio.workers.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-display tracking-widest uppercase text-[#D4AF37] hover:text-[#FFF8E7] transition-colors inline-flex items-center gap-1.5"
          >
            <span>{t.footer.developedBy}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <p className="text-center sm:text-right">{t.meta.artworkNote}</p>
        </div>
      </div>
    </footer>
  );
}
