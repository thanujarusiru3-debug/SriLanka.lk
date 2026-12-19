import { useEffect, useState } from 'react';
import { ChevronDown, Compass, History, MapPin, Pause, Play, VolumeX } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { UI_STRINGS } from '../data/uiStrings';
import { Language } from '../types/srilanka';

interface CinematicHeroProps {
  lang: Language;
  onJumpTo: (sectionId: string) => void;
}

const HERO_REEL = [
  {
    id: 'sigiriya',
    src: ASSETS.heroSigiriya,
    alt: 'Aerial drone view of Sigiriya Lion Rock Fortress at sunrise surrounded by emerald jungle and light-blue mist',
    caption: UI_STRINGS.hero.reelSlides[0],
    animClass: 'animate-kenburns-a',
  },
  {
    id: 'ella',
    src: ASSETS.heroTeaHighlands,
    alt: 'Sweeping aerial view of Ella and Nuwara Eliya misty tea plantations with the Nine Arch Bridge',
    caption: UI_STRINGS.hero.reelSlides[1],
    animClass: 'animate-kenburns-b',
  },
  {
    id: 'mirissa',
    src: ASSETS.heroMirissaCoast,
    alt: 'Aerial drone shot of Mirissa turquoise bay and golden crescent beach in southern Sri Lanka',
    caption: UI_STRINGS.hero.reelSlides[2],
    animClass: 'animate-kenburns-a',
  },
];

export function CinematicHero({ lang, onJumpTo }: CinematicHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [parallaxY, setParallaxY] = useState(0);

  // Seamless looping autoplay drone reel
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_REEL.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  // Subtle GPU-composited parallax scrolling effect
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        setParallaxY(Math.round(y * 0.22));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentScene = HERO_REEL[activeIndex];

  return (
    <section
      id="home"
      aria-label={lang === 'si' ? 'ශ්‍රී ලංකාව හැඳින්වීම' : 'Hero Banner'}
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0C2340]"
    >
      {/* Full-screen cinematic looping aerial reel with subtle parallax */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
      >
        {HERO_REEL.map((scene, idx) => (
          <div
            key={scene.id}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
              idx === activeIndex ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={scene.src}
              alt={scene.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover object-center ${
                isPlaying ? scene.animClass : ''
              }`}
            />
          </div>
        ))}
      </div>

      {/* Measured light-blue & deep navy scrim for crisp >= 4.5:1 text contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-gradient-to-b from-[#0C2340]/60 via-[#0369A1]/28 to-[#0C2340]/72"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-gradient-to-r from-[#0C2340]/55 via-transparent to-[#0284C7]/20"
      />

      {/* Top spacer for fixed navbar */}
      <div className="h-20 relative z-[3]" />

      {/* Main Hero Copy */}
      <div className="relative z-[3] max-w-7xl mx-auto w-full px-5 sm:px-8 py-10 md:py-16">
        <div className="max-w-3xl">
          <p className="animate-hero-up text-sm sm:text-base font-medium text-[#E0F2FE] tracking-wide mb-3 drop-shadow-sm">
            {UI_STRINGS.hero.sinhalaHeading}
          </p>

          <h1 className="animate-hero-up-delay-1 font-display-serif text-white text-[clamp(2.8rem,7vw,5.4rem)] leading-[1.02] font-semibold tracking-tight drop-shadow-md">
            {UI_STRINGS.hero.englishTitle}
          </h1>

          <p className="animate-hero-up-delay-2 mt-5 text-base sm:text-lg md:text-xl text-white/95 leading-relaxed max-w-2xl drop-shadow-sm">
            {UI_STRINGS.hero.description[lang]}
          </p>

          {/* Primary + Secondary CTA Buttons */}
          <div className="animate-hero-up-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onJumpTo('about')}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-[#0C2340] text-sm font-semibold hover:bg-[#E0F2FE] transition-colors shadow-[0_10px_28px_rgba(12,35,64,0.22)] whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <Compass className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              <span>{UI_STRINGS.hero.ctaExplore[lang]}</span>
            </button>

            <button
              type="button"
              onClick={() => onJumpTo('tourism')}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0284C7]/90 backdrop-blur-md text-white text-sm font-semibold border border-white/30 hover:bg-[#0369A1] transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BAE6FD]"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>{UI_STRINGS.hero.ctaDestinations[lang]}</span>
            </button>

            <button
              type="button"
              onClick={() => onJumpTo('history')}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/12 backdrop-blur-md text-white text-sm font-semibold border border-white/40 hover:bg-white/22 transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <History className="w-4 h-4" aria-hidden="true" />
              <span>{UI_STRINGS.hero.ctaHistory[lang]}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Cinematic Controls & Animated Scroll Indicator */}
      <div className="relative z-[3] max-w-7xl mx-auto w-full px-5 sm:px-8 pb-7 pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        {/* Scene caption & reel playback bar */}
        <div className="glass-hero-panel rounded-2xl px-4 py-3 flex flex-wrap items-center gap-4 max-w-xl">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause aerial reel' : 'Play aerial reel'}
            className="w-8 h-8 rounded-full bg-white/90 text-[#0C2340] flex items-center justify-center hover:bg-white transition-colors shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </button>

          <div className="min-w-0 flex-1">
            <div className="text-xs sm:text-sm font-medium text-white truncate">
              {currentScene.caption[lang]}
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              {HERO_REEL.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show scene: ${scene.caption.en}`}
                  className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex ? 'w-10 bg-white' : 'w-5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>

          <span
            className="hidden sm:inline-flex items-center gap-1 text-[11px] text-white/80 shrink-0"
            title="Ambient muted visual loop"
          >
            <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'si' ? 'නිශ්ශබ්දයි' : 'Muted'}</span>
          </span>
        </div>

        {/* Animated Scroll Indicator */}
        <button
          type="button"
          onClick={() => onJumpTo('search-stats')}
          className="inline-flex items-center gap-2 text-xs font-medium text-white/90 hover:text-white transition-colors self-start sm:self-auto cursor-pointer"
        >
          <span>{UI_STRINGS.hero.scrollPrompt[lang]}</span>
          <span className="inline-flex items-center justify-center w-7 h-10 rounded-full border border-white/50">
            <ChevronDown className="w-4 h-4 animate-scroll-bob" aria-hidden="true" />
          </span>
        </button>
      </div>
    </section>
  );
}
