import { useState } from 'react';
import { ASSETS } from '../data/assets';
import { WILDLIFE_ITEMS } from '../data/encyclopedia';
import { UI_STRINGS } from '../data/uiStrings';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Language } from '../types/srilanka';
import { SafeImage } from './SafeImage';

interface WildlifeSectionProps {
  lang: Language;
}

type WildlifeTab = 'all' | 'species' | 'ecosystems';

export function WildlifeSection({ lang }: WildlifeSectionProps) {
  const [tab, setTab] = useState<WildlifeTab>('all');
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const items =
    tab === 'all' ? WILDLIFE_ITEMS : WILDLIFE_ITEMS.filter((i) => i.group === tab);

  return (
    <section id="wildlife" className="py-20 sm:py-24 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0284C7] tracking-wide">
              {UI_STRINGS.sections.wildlife.kicker[lang]}
            </p>
            <h2 className="mt-2 font-display-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0C2340] leading-tight">
              {UI_STRINGS.sections.wildlife.title[lang]}
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              {UI_STRINGS.sections.wildlife.lead[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'si' ? 'වනජීවී පෙරහන' : 'Filter wildlife'}
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F0F9FF] rounded-xl border border-[#BAE6FD] self-start"
          >
            {[
              { id: 'all' as const, label: { si: 'සියල්ල (11)', en: 'All (11)' } },
              { id: 'species' as const, label: { si: 'වනජීවී විශේෂ', en: 'Species' } },
              { id: 'ecosystems' as const, label: { si: 'පරිසර පද්ධති', en: 'Ecosystems' } },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0284C7] text-white'
                      : 'text-[#475569] hover:text-[#0C2340] hover:bg-white'
                  }`}
                >
                  {item.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hero Wildlife Banner */}
        <div className="mt-10 rounded-3xl overflow-hidden border border-[#BAE6FD] relative h-72 sm:h-80">
          <SafeImage
            src={ASSETS.wildlifeElephant}
            alt="Wild Sri Lankan elephants walking beside a tranquil blue reservoir with misty mountains behind"
            className="w-full h-full object-cover"
            fallbackTitle="Sri Lankan Wildlife"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C2340]/85 via-[#0C2340]/35 to-transparent" />
          <div className="absolute inset-y-0 left-0 p-6 sm:p-10 flex flex-col justify-end max-w-xl text-white">
            <p className="text-xs text-[#BAE6FD] font-medium">
              {lang === 'si' ? 'ලොව ප්‍රමුඛ ජෛව විවිධත්ව කලාපයක්' : 'Global Biodiversity Hotspot'}
            </p>
            <h3 className="mt-1 font-display-serif text-2xl sm:text-4xl font-semibold leading-tight">
              {lang === 'si'
                ? 'වන අලි, කොටියන් සහ නිල් තල්මසුන් එකම දිවයිනක'
                : 'Elephants, Leopards & Blue Whales in One Island'}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-white/90">
              {lang === 'si'
                ? 'ජාතික වනෝද්‍යාන 26ක් සහ දිය ඇලි 400කට අධික සංඛ්‍යාවක්.'
                : 'Protected across 26 National Parks, primary rainforests, and deep marine trenches.'}
            </p>
          </div>
        </div>

        {/* Wildlife & Ecosystems Directory */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <article
              key={item.id}
              id={`wildlife-${item.id}`}
              className="rounded-2xl bg-[#F0F9FF]/45 border border-[#BAE6FD]/80 hover:border-[#0284C7] hover:bg-white transition-colors p-5 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#0284C7] italic">
                  {item.scientificOrMeta}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-[#0C2340]">
                  {item.title[lang]}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {item.description[lang]}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E0F2FE] flex flex-col gap-1 text-xs text-[#64748B]">
                <span>
                  <strong className="font-semibold text-[#0C2340]">
                    {lang === 'si' ? 'ස්ථාන: ' : 'Where: '}
                  </strong>
                  {item.location[lang]}
                </span>
                <span className="text-[#0369A1]">{item.status[lang]}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
