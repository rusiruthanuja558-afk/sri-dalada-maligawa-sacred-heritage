import type { Language } from '../utils/heritageLogic';

interface LanguageSwitcherProps {
  language: Language;
  onToggle: () => void;
  className?: string;
}

export function LanguageSwitcher({ language, onToggle, className = '' }: LanguageSwitcherProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={language === 'en' ? 'Switch language to Sinhala' : 'Switch language to English'}
      className={`inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#420D19]/75 px-3.5 py-2 text-xs font-medium tracking-wider text-[#FFF8E7] transition-all duration-200 hover:border-[#D4AF37] hover:bg-[#650F23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer ${className}`}
    >
      <span className={language === 'en' ? 'text-[#D4AF37] font-semibold' : 'text-[#D8C3A0]/75'}>
        EN
      </span>
      <span className="text-[#D4AF37]/50" aria-hidden="true">
        /
      </span>
      <span className={language === 'si' ? 'text-[#D4AF37] font-semibold' : 'text-[#D8C3A0]/75'}>
        සිං
      </span>
    </button>
  );
}
