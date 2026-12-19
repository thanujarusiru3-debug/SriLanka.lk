import { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { HISTORY_MILESTONES } from '../data/encyclopedia';
import { UI_STRINGS } from '../data/uiStrings';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { HistoryEraGroup, Language } from '../types/srilanka';
import { filterHistoryMilestones } from '../utils/catalog';
import { SafeImage } from './SafeImage';

interface HistorySectionProps {
  lang: Language;
  focusedId?: string | null;
}

const ERA_TABS: Array<{ id: HistoryEraGroup; label: { si: string; en: string } }> = [
  { id: 'all', label: { si: 'සියල්ල (14)', en: 'All Eras (14)' } },
  { id: 'ancient', label: { si: 'පුරාණ යුගය', en: 'Ancient' } },
  { id: 'medieval', label: { si: 'මධ්‍යකාලීන රාජධානි', en: 'Medieval Kingdoms' } },
  { id: 'colonial', label: { si: 'යටත්විජිත යුගය', en: 'Colonial Period' } },
  { id: 'modern', label: { si: 'නිදහස හා නූතන', en: 'Independence & Modern' } },
];

export function HistorySection({ lang, focusedId }: HistorySectionProps) {
  const [eraFilter, setEraFilter] = useState<HistoryEraGroup>('all');
  const [expandedId, setExpandedId] = useState<string>(focusedId || 'anuradhapura-kingdom');
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const milestones = filterHistoryMilestones(HISTORY_MILESTONES, eraFilter);
  const effectiveExpandedId = focusedId && milestones.some((m) => m.id === focusedId)
    ? focusedId
    : expandedId;

  return (
    <section
      id="history"
      className="py-20 sm:py-24 bg-[#F0F9FF]/65 border-y border-[#BAE6FD]/60"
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
              {UI_STRINGS.sections.history.kicker[lang]}
            </p>
            <h2 className="mt-2 font-display-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0C2340] leading-tight">
              {UI_STRINGS.sections.history.title[lang]}
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              {UI_STRINGS.sections.history.lead[lang]}
            </p>
          </div>

          {/* Era Filter Segmented Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'si' ? 'ඉතිහාස යුග පෙරහන' : 'Filter history by era'}
            className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-xl border border-[#BAE6FD] self-start"
          >
            {ERA_TABS.map((tab) => {
              const active = eraFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setEraFilter(tab.id)}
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

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Lead Archival Visual Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="overflow-hidden rounded-3xl border border-[#BAE6FD] bg-white shadow-[0_14px_34px_rgba(12,35,64,0.06)]">
              <SafeImage
                src={ASSETS.heroSigiriya}
                alt="Sigiriya ancient rock fortress symbolizing Sri Lankan royal architecture and hydraulics"
                className="w-full h-60 object-cover"
                fallbackTitle="Sigiriya Citadel"
              />
              <div className="p-6">
                <p className="text-xs font-semibold text-[#0284C7]">
                  {lang === 'si' ? 'පුරාවිද්‍යාත්මක විශේෂත්වය' : 'Archival Highlight'}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-[#0C2340]">
                  {lang === 'si'
                    ? 'රජරට ශිෂ්ටාචාරයේ සිට 1948 නිදහස දක්වා'
                    : 'From Rajarata Hydraulics to 1948 Independence'}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {lang === 'si'
                    ? 'අනුරාධපුරය, පොළොන්නරුව, දඹදෙණිය, යාපහුව, කෝට්ටේ සහ මහනුවර රාජධානි ඔස්සේ සුරක්ෂිත වූ අසමසම වාරි තාක්ෂණය, සාහිත්‍යය සහ කලාවන් ගවේෂණය කරන්න.'
                    : 'Click any chapter along the timeline to inspect verified dates, monarchs, engineering feats, and bilingual historical context.'}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Timeline Column */}
          <div className="lg:col-span-8 space-y-3">
            {milestones.map((item, idx) => {
              const isOpen = effectiveExpandedId === item.id;
              return (
                <article
                  key={item.id}
                  id={`history-${item.id}`}
                  className={`rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? 'bg-white border-[#0284C7] shadow-[0_12px_32px_rgba(2,132,199,0.09)]'
                      : 'bg-white/85 border-[#BAE6FD]/80 hover:border-[#38BDF8]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? '' : item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-start justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#0284C7] tabular-nums">
                        <span>{String(idx + 1).padStart(2, '0')}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.period}</span>
                      </div>
                      <h3 className="mt-1 text-base sm:text-lg font-semibold text-[#0C2340]">
                        {item.title[lang]}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm text-[#64748B]">
                        {item.subtitle[lang]}
                      </p>
                    </div>
                    <span className="mt-1 w-8 h-8 rounded-full bg-[#F0F9FF] text-[#0284C7] flex items-center justify-center shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-[#E0F2FE] space-y-4">
                      <p className="text-sm sm:text-[15px] text-[#0C2340] leading-relaxed">
                        {item.summary[lang]}
                      </p>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {item.details[lang]}
                      </p>

                      {/* Clean unboxed bilingual highlight list */}
                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <ul className="space-y-1.5 text-xs sm:text-sm text-[#0C2340]">
                          {item.keyHighlights[lang].map((point) => (
                            <li key={point} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="inline-flex items-center gap-1.5 text-xs text-[#64748B] shrink-0">
                          <MapPin className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                          <span>{item.location[lang]}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
