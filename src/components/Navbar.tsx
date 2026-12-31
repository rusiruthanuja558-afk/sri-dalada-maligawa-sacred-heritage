import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { formatChapterLabel, type Language } from '../utils/heritageLogic';
import type { TranslationContent } from '../data/translations';

interface NavbarProps {
  language: Language;
  onToggleLanguage: () => void;
  t: TranslationContent;
  activeChapter: number;
  scrollProgress: number;
}

export function Navbar({
  language,
  onToggleLanguage,
  t,
  activeChapter,
  scrollProgress,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const primaryLinks = [
    { href: '#sacred-relic', label: t.nav.sacredRelic, chapter: 1 },
    { href: '#history', label: t.nav.history, chapter: 3 },
    { href: '#architecture', label: t.nav.architecture, chapter: 4 },
    { href: '#esala-perahera', label: t.nav.perahera, chapter: 6 },
    { href: '#gallery', label: t.nav.gallery, chapter: 7 },
    { href: '#visit', label: t.nav.visit, chapter: 8 },
  ];

  const allChapterLinks = [
    { href: '#hero', label: t.nav.home, chapter: 0 },
    { href: '#sacred-relic', label: t.nav.sacredRelic, chapter: 1 },
    { href: '#journey', label: t.nav.journey, chapter: 2 },
    { href: '#history', label: t.nav.history, chapter: 3 },
    { href: '#architecture', label: t.nav.architecture, chapter: 4 },
    { href: '#traditions', label: t.nav.traditions, chapter: 5 },
    { href: '#esala-perahera', label: t.nav.perahera, chapter: 6 },
    { href: '#gallery', label: t.nav.gallery, chapter: 7 },
    { href: '#visit', label: t.nav.visit, chapter: 8 },
    { href: '#unesco', label: t.nav.unesco, chapter: 9 },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Top hairline scroll progress bar */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#B89445] via-[#D4AF37] to-[#FFF8E7] transition-[width] duration-100"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      <header className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-8 rounded-full border px-4 sm:px-6 py-2.5 transition-all duration-300 ${
            scrolled
              ? 'border-[#D4AF37]/40 bg-[#101014]/82 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.5)]'
              : 'border-[#D4AF37]/28 bg-[#101014]/60 backdrop-blur-lg shadow-[0_8px_28px_rgba(0,0,0,0.35)]'
          }`}
        >
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            className="font-display text-sm sm:text-base font-semibold tracking-wider text-[#FFF8E7] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          >
            {t.nav.brand}
          </a>

          {/* Zone 2: Concise single-line desktop links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs xl:text-sm font-medium"
          >
            {primaryLinks.map((link) => {
              const isActive = activeChapter === link.chapter;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] ${
                    isActive
                      ? 'text-[#D4AF37]'
                      : 'text-[#FFF8E7]/85 hover:text-[#D4AF37]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D4AF37] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language toggle + mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <span
              className="hidden md:inline-block lg:hidden font-mono text-xs text-[#D4AF37] tabular-nums mr-1"
              aria-label="Current chapter"
            >
              {formatChapterLabel(Math.max(1, activeChapter), 9)}
            </span>
            <LanguageSwitcher language={language} onToggle={onToggleLanguage} />
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.menuLabel}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D4AF37]/35 bg-[#420D19]/70 text-[#FFF8E7] hover:border-[#D4AF37] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile & Tablet Drawer */}
        {mobileOpen && (
          <div className="pointer-events-auto lg:hidden mx-auto mt-2 max-w-md rounded-2xl border border-[#D4AF37]/35 bg-[#101014]/95 backdrop-blur-xl p-5 shadow-2xl">
            <nav aria-label="Chapter index" className="grid grid-cols-1 gap-1">
              {allChapterLinks.map((item) => {
                const isActive = activeChapter === item.chapter;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm transition-colors ${
                      isActive
                        ? 'bg-[#420D19]/80 text-[#D4AF37] font-semibold'
                        : 'text-[#FFF8E7]/90 hover:bg-[#420D19]/40 hover:text-[#D4AF37]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.chapter > 0 && (
                      <span className="font-mono text-xs text-[#D8C3A0]/70 tabular-nums">
                        {String(item.chapter).padStart(2, '0')}
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
