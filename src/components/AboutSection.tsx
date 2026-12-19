import { NATIONAL_IDENTITY } from '../data/encyclopedia';
import { UI_STRINGS } from '../data/uiStrings';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Language } from '../types/srilanka';
import { SriLankaFlagSvg } from './SriLankaFlagSvg';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" className="py-20 sm:py-24 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Editorial Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-[#0284C7] tracking-wide">
            {UI_STRINGS.sections.about.kicker[lang]}
          </p>
          <h2 className="mt-2 font-display-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0C2340] leading-tight">
            {UI_STRINGS.sections.about.title[lang]}
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            {UI_STRINGS.sections.about.lead[lang]}
          </p>
        </div>

        {/* Asymmetric 2-column showcase: National Flag & Administrative Summary + Fact Ledger */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Flag & Island Geography Profile */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#F0F9FF] border border-[#BAE6FD]/80 p-6 sm:p-8">
              <div className="overflow-hidden rounded-xl shadow-[0_14px_32px_rgba(12,35,64,0.12)] border border-[#E0F2FE]">
                <SriLankaFlagSvg />
              </div>
              <div className="mt-5">
                <h3 className="text-lg font-semibold text-[#0C2340]">
                  {lang === 'si' ? 'ශ්‍රී ලංකා ජාතික ධජය (සිංහ ධජය)' : 'National Flag of Sri Lanka'}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {lang === 'si'
                    ? 'රන් කඩුවක් දරන සිංහයා නිර්භීතභාවය ද, බෝපත් සතර මෙත්තා, කරුණා, මුදිතා, උපේක්ෂා ගුණයන් ද, කොළ හා තැඹිලි තීරු මුස්ලිම් සහ ද්‍රවිඩ ජනතාවගේ එකමුතුව ද සංකේතවත් කරයි.'
                    : 'The golden lion with the kastane sword embodies courage, four bo leaves signify loving-kindness, compassion, joy, and equanimity, while green and saffron stripes represent Muslim and Tamil heritage.'}
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#BAE6FD]/80 p-6 sm:p-7">
              <h3 className="text-base font-semibold text-[#0C2340]">
                {lang === 'si' ? 'පරිපාලන ව්‍යුහය' : 'Administrative Structure'}
              </h3>
              <dl className="mt-4 divide-y divide-[#E0F2FE] text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#64748B]">{lang === 'si' ? 'පළාත්' : 'Provinces'}</dt>
                  <dd className="font-semibold text-[#0C2340] tabular-nums">9</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#64748B]">{lang === 'si' ? 'දිස්ත්‍රික්ක' : 'Districts'}</dt>
                  <dd className="font-semibold text-[#0C2340] tabular-nums">25</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#64748B]">
                    {lang === 'si' ? 'ප්‍රාදේශීය ලේකම් කොට්ඨාස' : 'Divisional Secretariats'}
                  </dt>
                  <dd className="font-semibold text-[#0C2340] tabular-nums">331</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#64748B]">
                    {lang === 'si' ? 'ග්‍රාම නිලධාරී වසම්' : 'Grama Niladhari Divisions'}
                  </dt>
                  <dd className="font-semibold text-[#0C2340] tabular-nums">14,022</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: Complete National Identity Definition Ledger */}
          <div className="lg:col-span-7">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y divide-[#E0F2FE] sm:divide-y-0">
              {NATIONAL_IDENTITY.map((item) => (
                <div
                  key={item.id}
                  className="py-4 sm:border-b sm:border-[#E0F2FE] flex flex-col justify-between"
                >
                  <div>
                    <dt className="text-xs font-semibold text-[#0284C7]">
                      {item.label[lang]}
                    </dt>
                    <dd className="mt-1 text-base font-semibold text-[#0C2340] leading-snug">
                      {item.value[lang]}
                    </dd>
                  </div>
                  <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">
                    {item.detail[lang]}
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
