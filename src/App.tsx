import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { CinematicHero } from './components/CinematicHero';
import { CultureSection } from './components/CultureSection';
import { DestinationModal } from './components/DestinationModal';
import { DestinationsSection } from './components/DestinationsSection';
import { EconomySection } from './components/EconomySection';
import { FoodSection } from './components/FoodSection';
import { Footer } from './components/Footer';
import { GlobalSearchStats } from './components/GlobalSearchStats';
import { HistorySection } from './components/HistorySection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { Navbar } from './components/Navbar';
import { WildlifeSection } from './components/WildlifeSection';
import { DESTINATIONS } from './data/destinations';
import { PROVINCES } from './data/geography';
import { Destination, Language, SearchResultItem } from './types/srilanka';

export default function App() {
  const [lang, setLang] = useState<Language>('si');
  const [selectedProvinceId, setSelectedProvinceId] = useState<string>('central');
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('kandy');
  const [activeDestination, setActiveDestination] = useState<Destination | null>(null);
  const [focusedHistoryId, setFocusedHistoryId] = useState<string | null>(null);
  const [showBackTop, setShowBackTop] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);

  // Brief elegant initial loader animation
  useEffect(() => {
    const timer = window.setTimeout(() => setLoaderDone(true), 420);
    return () => window.clearTimeout(timer);
  }, []);

  // Sync <html lang> with switcher for screen readers & Sinhala font shaping
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'si' ? 'en' : 'si'));
  }, []);

  const handleJumpTo = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectProvince = useCallback((provinceId: string) => {
    setSelectedProvinceId(provinceId);
    const prov = PROVINCES.find((p) => p.id === provinceId);
    if (prov && prov.districts.length > 0) {
      setSelectedDistrictId(prov.districts[0].id);
    }
  }, []);

  const handleSelectSearchResult = useCallback(
    (result: SearchResultItem) => {
      if (result.type === 'destination') {
        const dest = DESTINATIONS.find((d) => d.id === result.targetId);
        if (dest) {
          setActiveDestination(dest);
          return;
        }
      }

      if (result.type === 'province') {
        handleSelectProvince(result.targetId);
        handleJumpTo('provinces');
        return;
      }

      if (result.type === 'district') {
        const [provId, distId] = result.targetId.split(':');
        if (provId) setSelectedProvinceId(provId);
        if (distId) setSelectedDistrictId(distId);
        handleJumpTo('provinces');
        return;
      }

      if (result.type === 'history') {
        setFocusedHistoryId(result.targetId);
        handleJumpTo('history');
        return;
      }

      const anchor = document.getElementById(`${result.type}-${result.targetId}`);
      if (anchor) {
        anchor.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        handleJumpTo(result.sectionId);
      }
    },
    [handleJumpTo, handleSelectProvince]
  );

  return (
    <div className="min-h-screen bg-white text-[#0C2340] relative">
      {/* Subtle Loading Overlay */}
      {!loaderDone && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center loader-fade-out"
        >
          <span className="font-display-serif text-4xl font-bold text-[#0C2340] tracking-tight">
            SriLanka.lk
          </span>
          <span className="mt-2 text-xs text-[#0284C7] font-medium">
            ආයුබෝවන් · Pearl of the Indian Ocean
          </span>
        </div>
      )}

      <Navbar lang={lang} onToggleLang={handleToggleLang} />

      <main>
        <CinematicHero lang={lang} onJumpTo={handleJumpTo} />
        <GlobalSearchStats lang={lang} onSelectResult={handleSelectSearchResult} />
        <AboutSection lang={lang} />
        <HistorySection lang={lang} focusedId={focusedHistoryId} />
        <InteractiveMapSection
          lang={lang}
          selectedProvinceId={selectedProvinceId}
          selectedDistrictId={selectedDistrictId}
          onSelectProvince={handleSelectProvince}
          onSelectDistrict={setSelectedDistrictId}
        />
        <DestinationsSection lang={lang} onOpenDestination={setActiveDestination} />
        <CultureSection lang={lang} />
        <FoodSection lang={lang} />
        <WildlifeSection lang={lang} />
        <EconomySection lang={lang} />
      </main>

      <Footer
        lang={lang}
        onToggleLang={handleToggleLang}
        onOpenDestination={setActiveDestination}
      />

      {/* Destination Detail Modal */}
      <DestinationModal
        destination={activeDestination}
        lang={lang}
        onClose={() => setActiveDestination(null)}
      />

      {/* Floating Back-to-Top Button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={lang === 'si' ? 'ඉහළට යන්න' : 'Back to top'}
          className="fixed bottom-6 right-5 z-40 w-11 h-11 rounded-full bg-[#0284C7] text-white shadow-[0_12px_28px_rgba(2,132,199,0.35)] hover:bg-[#0369A1] flex items-center justify-center transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
