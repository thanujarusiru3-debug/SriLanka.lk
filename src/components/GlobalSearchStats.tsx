import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { KEY_STATS } from '../data/encyclopedia';
import { UI_STRINGS } from '../data/uiStrings';
import { Language, SearchResultItem } from '../types/srilanka';
import { formatStatValue, searchCatalog } from '../utils/catalog';

interface GlobalSearchStatsProps {
  lang: Language;
  onSelectResult: (result: SearchResultItem) => void;
}

const QUICK_SEARCH_TERMS = [
  { si: 'සීගිරිය', en: 'Sigiriya' },
  { si: 'මහනුවර', en: 'Kandy' },
  { si: 'යාල', en: 'Yala' },
  { si: 'ආප්ප', en: 'Hoppers' },
  { si: 'නුවරඑළිය', en: 'Nuwara Eliya' },
  { si: 'යාපනය', en: 'Jaffna' },
];

const TYPE_LABELS: Record<SearchResultItem['type'], { si: string; en: string }> = {
  province: { si: 'පළාත', en: 'Province' },
  district: { si: 'දිස්ත්‍රික්කය', en: 'District' },
  destination: { si: 'සංචාරක ස්ථානය', en: 'Destination' },
  history: { si: 'ඉතිහාසය', en: 'History' },
  culture: { si: 'සංස්කෘතිය', en: 'Culture' },
  food: { si: 'ආහාර', en: 'Cuisine' },
  wildlife: { si: 'වනජීවී', en: 'Wildlife' },
  economy: { si: 'ආර්ථිකය', en: 'Economy' },
};

function AnimatedCounter({
  target,
  suffix,
  decimals = 0,
  started,
}: {
  target: number;
  suffix: string;
  decimals?: number;
  started: boolean;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!started) return;
    let rafId = 0;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [started, target]);

  return <span>{formatStatValue(started ? value : target, suffix, decimals)}</span>;
}

export function GlobalSearchStats({ lang, onSelectResult }: GlobalSearchStatsProps) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement | null>(null);

  const results = useMemo(() => searchCatalog(query, 10), [query]);

  useEffect(() => {
    const el = statsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStatsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const showDropdown = focused && query.trim().length > 0;

  return (
    <section
      id="search-stats"
      className="relative bg-gradient-to-b from-[#F0F9FF] to-white border-b border-[#BAE6FD]/60"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        {/* Global Encyclopedia Search Bar */}
        <div className="max-w-3xl mx-auto relative">
          <label htmlFor="srilanka-global-search" className="sr-only">
            {UI_STRINGS.search.placeholder[lang]}
          </label>
          <div className="relative flex items-center bg-white rounded-2xl border border-[#BAE6FD] shadow-[0_12px_36px_rgba(2,132,199,0.08)] focus-within:border-[#0284C7] focus-within:ring-4 focus-within:ring-[#E0F2FE] transition-all">
            <Search
              className="w-5 h-5 text-[#0284C7] ml-5 shrink-0"
              aria-hidden="true"
            />
            <input
              id="srilanka-global-search"
              type="search"
              value={query}
              onFocus={() => setFocused(true)}
              onBlur={() => window.setTimeout(() => setFocused(false), 180)}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={UI_STRINGS.search.placeholder[lang]}
              className="w-full py-4 px-3.5 text-sm sm:text-base text-[#0C2340] placeholder:text-[#64748B] bg-transparent focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={lang === 'si' ? 'සෙවුම මකන්න' : 'Clear search'}
                className="mr-3 p-2 rounded-full text-[#64748B] hover:text-[#0C2340] hover:bg-[#F0F9FF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Popular Quick Searches */}
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-[#475569]">
            <span className="font-medium text-[#0C2340]">
              {UI_STRINGS.search.quickHintsLabel[lang]}
            </span>
            {QUICK_SEARCH_TERMS.map((term) => (
              <button
                key={term.en}
                type="button"
                onClick={() => {
                  setQuery(term[lang]);
                  setFocused(true);
                }}
                className="text-[#0369A1] hover:text-[#0C2340] underline-offset-4 hover:underline cursor-pointer"
              >
                {term[lang]}
              </button>
            ))}
          </div>

          {/* Live Dropdown Results */}
          {showDropdown && (
            <div
              role="listbox"
              aria-label={lang === 'si' ? 'සෙවුම් ප්‍රතිඵල' : 'Search Results'}
              className="absolute left-0 right-0 top-[62px] z-30 bg-white rounded-2xl border border-[#BAE6FD] shadow-[0_24px_56px_rgba(12,35,64,0.14)] max-h-[380px] overflow-y-auto divide-y divide-[#F0F9FF]"
            >
              {results.length === 0 ? (
                <div className="p-6 text-center text-sm text-[#64748B]">
                  {UI_STRINGS.search.noResults[lang]}
                </div>
              ) : (
                results.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={false}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      onSelectResult(item);
                      setFocused(false);
                    }}
                    className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#F0F9FF] transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#0C2340] truncate">
                        {item.title[lang]}
                      </div>
                      <div className="text-xs text-[#64748B] truncate mt-0.5">
                        {TYPE_LABELS[item.type][lang]} · {item.subtitle[lang]}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Animated Key Statistics Row */}
        <div
          ref={statsRef}
          className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-8 border-t border-[#BAE6FD]/70 pt-10"
        >
          {KEY_STATS.map((stat) => (
            <div key={stat.id} className="text-center md:text-left">
              <div className="text-2xl sm:text-3xl font-bold text-[#0C2340] tabular-nums tracking-tight">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  started={statsVisible}
                />
              </div>
              <div className="mt-1 text-sm font-semibold text-[#0284C7]">
                {stat.label[lang]}
              </div>
              <div className="mt-0.5 text-xs text-[#64748B]">
                {stat.sublabel[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
