import { useState } from 'react';
import { ASSETS } from '../data/assets';
import { CULTURE_ITEMS } from '../data/encyclopedia';
import { UI_STRINGS } from '../data/uiStrings';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Language } from '../types/srilanka';
import { SafeImage } from './SafeImage';

interface CultureSectionProps {
  lang: Language;
}

type CultureFilter = 'all' | 'festivals' | 'arts' | 'heritage';

const TABS: Array<{ id: CultureFilter; label: { si: string; en: string } }> = [
  { id: 'all', label: { si: 'සියල්ල (11)', en: 'All (11)' } },
  { id: 'festivals', label: { si: 'උත්සව හා පෙරහැර', en: 'Festivals' } },
  { id: 'arts', label: { si: 'නර්තන, සංගීත හා කලා', en: 'Arts & Dress' } },
  { id: 'heritage', label: { si: 'ආගමික හා සිරිත් විරිත්', en: 'Heritage & Customs' } },
];

export function CultureSection({ lang }: CultureSectionProps) {
  const [filter, setFilter] = useState<CultureFilter>('all');
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const items =
    filter === 'all'
      ? CULTURE_ITEMS
      : CULTURE_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="culture" className="py-20 sm:py-24 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0284C7] tracking-wide">
              {UI_STRINGS.sections.culture.kicker[lang]}
            </p>
            <h2 className="mt-2 font-display-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0C2340] leading-tight">
              {UI_STRINGS.sections.culture.title[lang]}
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              {UI_STRINGS.sections.culture.lead[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'si' ? 'සංස්කෘතික පෙරහන' : 'Filter culture topics'}
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F0F9FF] rounded-xl border border-[#BAE6FD] self-start"
          >
            {TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0284C7] text-white'
                      : 'text-[#475569] hover:text-[#0C2340] hover:bg-white'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lead Cultural Feature Split */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#BAE6FD] relative min-h-[300px]">
            <SafeImage
              src={ASSETS.kandyTemple}
              alt="Temple of the Sacred Tooth Relic beside Kandy Lake during blue hour twilight"
              className="w-full h-full object-cover"
              fallbackTitle="Kandy Esala Perahera"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C2340]/85 via-[#0C2340]/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-xs text-[#BAE6FD] font-medium">
                {lang === 'si' ? 'සජීවී සංස්කෘතික උරුමය' : 'Living Cultural Heritage'}
              </p>
              <h3 className="mt-1 font-display-serif text-2xl sm:text-3xl font-semibold">
                {lang === 'si'
                  ? 'ශ්‍රී දළදා මාලිගාව සහ මහනුවර ඇසළ පෙරහැර'
                  : 'Sacred Tooth Relic & Kandy Esala Perahera'}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-white/85 leading-relaxed">
                {lang === 'si'
                  ? 'සියවස් ගණනාවක් පුරා ශ්‍රී ලාංකික නර්තන, බෙර නාද සහ චාරිත්‍ර එක්තැන් කරන මහා මංගල්‍යය.'
                  : 'A centuries-old night pageant uniting classical drumming, dancers, and ceremonial elephants beside Kandy Lake.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {items.map((item) => (
              <article
                key={item.id}
                id={`culture-${item.id}`}
                className="rounded-2xl bg-[#F0F9FF]/55 border border-[#BAE6FD]/80 p-5 flex flex-col justify-between hover:border-[#0284C7] hover:bg-white transition-colors"
              >
                <div>
                  <p className="text-xs font-medium text-[#0284C7]">{item.timing[lang]}</p>
                  <h3 className="mt-1 text-base font-semibold text-[#0C2340]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#64748B]">{item.subtitle[lang]}</p>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>
                <p className="mt-3 pt-2.5 border-t border-[#E0F2FE] text-xs text-[#0369A1]">
                  {item.significance[lang]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
