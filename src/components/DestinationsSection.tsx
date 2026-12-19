import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { UI_STRINGS } from '../data/uiStrings';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Destination, DestinationCategory, Language } from '../types/srilanka';
import { filterDestinations } from '../utils/catalog';
import { SafeImage } from './SafeImage';

interface DestinationsSectionProps {
  lang: Language;
  onOpenDestination: (dest: Destination) => void;
}

const CATEGORY_TABS: Array<{ id: DestinationCategory; label: { si: string; en: string } }> = [
  { id: 'all', label: { si: 'සියල්ල (19)', en: 'All (19)' } },
  { id: 'heritage', label: { si: 'උරුමය හා ඉතිහාසය', en: 'Heritage' } },
  { id: 'highlands', label: { si: 'කඳුකරය', en: 'Highlands' } },
  { id: 'beaches', label: { si: 'වෙරළ තීරය', en: 'Beaches' } },
  { id: 'wildlife', label: { si: 'වනජීවී', en: 'Wildlife' } },
];

export function DestinationsSection({ lang, onOpenDestination }: DestinationsSectionProps) {
  const [category, setCategory] = useState<DestinationCategory>('all');
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const list = filterDestinations(DESTINATIONS, category);
  const photoFeatured = list.filter((d) => Boolean(d.image));
  const catalogCards = list.filter((d) => !d.image);

  return (
    <section
      id="tourism"
      className="py-20 sm:py-24 bg-[#F0F9FF]/60 border-y border-[#BAE6FD]/60"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0284C7] tracking-wide">
              {UI_STRINGS.sections.tourism.kicker[lang]}
            </p>
            <h2 className="mt-2 font-display-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0C2340] leading-tight">
              {UI_STRINGS.sections.tourism.title[lang]}
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              {UI_STRINGS.sections.tourism.lead[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'si' ? 'ගමනාන්ත වර්ගීකරණය' : 'Filter destinations'}
            className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-xl border border-[#BAE6FD] self-start"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0284C7] text-white'
                      : 'text-[#475569] hover:text-[#0C2340] hover:bg-[#F0F9FF]'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tier 1: High-Impact Photographed Signature Destinations */}
        {photoFeatured.length > 0 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photoFeatured.map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => onOpenDestination(dest)}
                className="group text-left rounded-3xl overflow-hidden bg-white border border-[#BAE6FD]/90 hover:border-[#0284C7] transition-all duration-200 flex flex-col cursor-pointer shadow-[0_10px_28px_rgba(12,35,64,0.04)] hover:shadow-[0_18px_40px_rgba(2,132,199,0.12)]"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <SafeImage
                    src={dest.image!}
                    alt={dest.name[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    fallbackTitle={dest.name[lang]}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C2340]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white/95">
                    <span className="truncate font-medium">
                      {dest.location[lang]}
                      {dest.unesco ? ' · UNESCO' : ''}
                    </span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-[#0C2340] group-hover:text-[#0284C7] transition-colors">
                      {dest.name[lang]}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {dest.summary[lang]}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#E0F2FE] text-xs text-[#0369A1] font-medium">
                    {lang === 'si' ? 'හොඳම කාලය: ' : 'Best time: '}
                    {dest.bestTime[lang]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Tier 2: Crisp Coastal-Blue Editorial Catalog Cards for remaining destinations */}
        {catalogCards.length > 0 && (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {catalogCards.map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => onOpenDestination(dest)}
                className="group text-left rounded-2xl bg-white border border-[#BAE6FD]/80 hover:border-[#0284C7] transition-all duration-200 p-5 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Quiet architectural header motif */}
                  <div
                    className={`h-24 rounded-xl bg-gradient-to-br ${dest.accentGradient} p-4 flex flex-col justify-between text-white relative overflow-hidden`}
                  >
                    <svg
                      viewBox="0 0 180 60"
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full opacity-20"
                    >
                      <path
                        d="M-10,50 Q35,10 85,35 T190,22"
                        fill="none"
                        stroke="white"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M-10,58 Q45,25 100,45 T190,34"
                        fill="none"
                        stroke="white"
                        strokeWidth="1"
                      />
                    </svg>
                    <span className="relative text-[11px] font-medium text-white/90 tabular-nums">
                      {dest.elevation} · {dest.coordinates.split(',')[0]}
                    </span>
                    <div className="relative flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-white/95 truncate">
                        {dest.unesco
                          ? 'UNESCO World Heritage'
                          : lang === 'si'
                          ? dest.name.en
                          : dest.name.si}
                      </span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-[#0C2340] group-hover:text-[#0284C7] transition-colors">
                    {dest.name[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#64748B] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#0284C7] shrink-0" aria-hidden="true" />
                    <span className="truncate">{dest.location[lang]}</span>
                  </p>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed line-clamp-3">
                    {dest.summary[lang]}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#E0F2FE] text-xs font-medium text-[#0284C7]">
                  {lang === 'si' ? 'විස්තර බලන්න' : 'Explore guide'}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
