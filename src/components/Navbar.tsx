import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Language } from '../types/srilanka';
import { getLanguageToggleLabel, UI_STRINGS } from '../data/uiStrings';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: UI_STRINGS.nav.about },
  { id: 'history', label: UI_STRINGS.nav.history },
  { id: 'provinces', label: UI_STRINGS.nav.provinces },
  { id: 'tourism', label: UI_STRINGS.nav.tourism },
  { id: 'culture', label: UI_STRINGS.nav.culture },
];

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'glass-hero-nav shadow-[0_8px_30px_rgba(12,35,64,0.06)]'
          : 'bg-gradient-to-b from-[#0C2340]/55 via-[#0C2340]/20 to-transparent border-b border-white/15'
      }`}
    >
      {/* Strict 3-zone top bar contract */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          className={`font-display-serif text-2xl font-bold tracking-tight whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded ${
            scrolled ? 'text-[#0C2340]' : 'text-white'
          }`}
        >
          SriLanka.lk
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label={lang === 'si' ? 'ප්‍රධාන මෙනුව' : 'Primary Navigation'}
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`text-sm font-medium whitespace-nowrap shrink-0 relative py-1 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:transition-all after:duration-200 hover:after:w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded ${
                scrolled
                  ? 'text-[#0C2340]/80 hover:text-[#0284C7] after:bg-[#0284C7]'
                  : 'text-white/95 hover:text-[#BAE6FD] after:bg-[#BAE6FD]'
              }`}
            >
              {item.label[lang]}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Language switcher) + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === 'si' ? 'Switch language to English' : 'භාෂාව සිංහලට මාරු කරන්න'
            }
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
              scrolled
                ? 'bg-[#0284C7] text-white hover:bg-[#0369A1]'
                : 'bg-white/95 text-[#0C2340] hover:bg-[#E0F2FE]'
            }`}
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{getLanguageToggleLabel(lang)}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors cursor-pointer ${
              scrolled
                ? 'text-[#0C2340] hover:bg-[#E0F2FE]'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-xl border-b border-[#BAE6FD] shadow-lg">
          <nav
            aria-label={lang === 'si' ? 'ජංගම මෙනුව' : 'Mobile Navigation'}
            className="max-w-7xl mx-auto px-5 py-4 flex flex-col divide-y divide-[#E0F2FE]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleLinkClick}
                className="py-3.5 text-base font-medium text-[#0C2340] hover:text-[#0284C7] transition-colors"
              >
                {item.label[lang]}
              </a>
            ))}
            <a
              href="#food"
              onClick={handleLinkClick}
              className="py-3.5 text-base font-medium text-[#0C2340] hover:text-[#0284C7] transition-colors"
            >
              {lang === 'si' ? 'ආහාර සහ සිලෝන් තේ' : 'Food & Ceylon Tea'}
            </a>
            <a
              href="#wildlife"
              onClick={handleLinkClick}
              className="py-3.5 text-base font-medium text-[#0C2340] hover:text-[#0284C7] transition-colors"
            >
              {lang === 'si' ? 'වනජීවී සහ ස්වභාවධර්මය' : 'Wildlife & Nature'}
            </a>
            <a
              href="#economy"
              onClick={handleLinkClick}
              className="py-3.5 text-base font-medium text-[#0C2340] hover:text-[#0284C7] transition-colors"
            >
              {lang === 'si' ? 'ආර්ථිකය සහ අධ්‍යාපනය' : 'Economy & Education'}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
