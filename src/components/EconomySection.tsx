import { useState } from 'react';
import { ECONOMY_ITEMS } from '../data/encyclopedia';
import { UI_STRINGS } from '../data/uiStrings';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Language } from '../types/srilanka';

interface EconomySectionProps {
  lang: Language;
}

type EconTab = 'all' | 'economy' | 'education' | 'infrastructure';

export function EconomySection({ lang }: EconomySectionProps) {
  const [tab, setTab] = useState<EconTab>('all');
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const items =
    tab === 'all' ? ECONOMY_ITEMS : ECONOMY_ITEMS.filter((i) => i.group === tab);

  return (
    <section
      id="economy"
      className="py-20 sm:py-24 bg-[#F0F9FF]/65 border-t border-[#BAE6FD]/60"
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
              {UI_STRINGS.sections.economy.kicker[lang]}
            </p>
            <h2 className="mt-2 font-display-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0C2340] leading-tight">
              {UI_STRINGS.sections.economy.title[lang]}
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              {UI_STRINGS.sections.economy.lead[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'si' ? 'සංවර්ධන අංශ' : 'Filter development sectors'}
            className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-xl border border-[#BAE6FD] self-start"
          >
            {[
              { id: 'all' as const, label: { si: 'සියල්ල (11)', en: 'All (11)' } },
              { id: 'economy' as const, label: { si: 'ආර්ථිකය', en: 'Economy' } },
              { id: 'education' as const, label: { si: 'අධ්‍යාපන හා සෞඛ්‍ය', en: 'Education & Health' } },
              { id: 'infrastructure' as const, label: { si: 'ප්‍රවාහන හා තාක්ෂණ', en: 'Transport & Tech' } },
            ].map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0284C7] text-white'
                      : 'text-[#475569] hover:text-[#0C2340] hover:bg-[#F0F9FF]'
                  }`}
                >
                  {t.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              id={`economy-${item.id}`}
              className="rounded-2xl bg-white border border-[#BAE6FD]/85 hover:border-[#0284C7] transition-colors p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E0F2FE]">
                  <h3 className="text-lg font-semibold text-[#0C2340]">
                    {item.title[lang]}
                  </h3>
                  <span className="text-xs font-semibold text-[#0284C7] tabular-nums text-right shrink-0">
                    {item.metricValue}
                  </span>
                </div>
                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  {item.description[lang]}
                </p>
              </div>
              <ul className="mt-4 pt-3 border-t border-[#F0F9FF] space-y-1.5 text-xs text-[#334155]">
                {item.keyPoints[lang].map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#38BDF8] shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
