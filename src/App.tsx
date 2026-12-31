import { useEffect, useState } from 'react';
import { TRANSLATIONS } from './data/translations';
import { useLanguage } from './hooks/useLanguage';
import { computeScrollProgress, shouldAutoStart } from './utils/heritageLogic';
import { Navbar } from './components/Navbar';
import { CinematicIntro } from './components/CinematicIntro';
import { Hero } from './components/Hero';
import { SacredRelicSection } from './components/SacredRelicSection';
import { JourneyMapSection } from './components/JourneyMapSection';
import { HistoryTimeline } from './components/HistoryTimeline';
import { ArchitectureExplorer } from './components/ArchitectureExplorer';
import { SacredTraditions } from './components/SacredTraditions';
import { PeraheraGallery } from './components/PeraheraGallery';
import { PhotoGallery } from './components/PhotoGallery';
import { VisitorInformation } from './components/VisitorInformation';
import { UnescoSection } from './components/UnescoSection';
import { ClosingScene } from './components/ClosingScene';
import { ImageCreditsSection } from './components/ImageCreditsSection';
import { Footer } from './components/Footer';

export default function App() {
  const { language, toggleLanguage } = useLanguage();
  const t = TRANSLATIONS[language];

  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !shouldAutoStart(window.location.search);
  });

  const [activeChapter, setActiveChapter] = useState(1);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollProgress(
        computeScrollProgress(
          window.scrollY,
          document.documentElement.scrollHeight,
          window.innerHeight
        )
      );
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const chapterNum = Number(entry.target.getAttribute('data-chapter'));
            if (!Number.isNaN(chapterNum)) {
              setActiveChapter(chapterNum);
            }
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.01 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowIntro(true);
  };

  return (
    <div className="min-h-screen bg-[#101014] text-[#FFF8E7]">
      <CinematicIntro
        t={t}
        isOpen={showIntro}
        onComplete={() => setShowIntro(false)}
      />

      <Navbar
        language={language}
        onToggleLanguage={toggleLanguage}
        t={t}
        activeChapter={activeChapter}
        scrollProgress={scrollProgress}
      />

      <main>
        <Hero t={t} />
        <SacredRelicSection t={t} />
        <JourneyMapSection t={t} />
        <HistoryTimeline t={t} language={language} />
        <ArchitectureExplorer t={t} language={language} />
        <SacredTraditions t={t} />
        <PeraheraGallery t={t} />
        <PhotoGallery t={t} language={language} />
        <VisitorInformation t={t} />
        <UnescoSection t={t} />
        <ClosingScene t={t} onReplayIntro={handleReplayIntro} />
        <ImageCreditsSection t={t} language={language} />
      </main>

      <Footer t={t} language={language} onToggleLanguage={toggleLanguage} />
    </div>
  );
}
