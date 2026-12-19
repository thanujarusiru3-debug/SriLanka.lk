import { useState } from 'react';
import { Compass, Landmark, MapPin, Users } from 'lucide-react';
import { PROVINCES } from '../data/geography';
import { UI_STRINGS } from '../data/uiStrings';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Language } from '../types/srilanka';

interface InteractiveMapSectionProps {
  lang: Language;
  selectedProvinceId: string;
  selectedDistrictId: string;
  onSelectProvince: (provinceId: string) => void;
  onSelectDistrict: (districtId: string) => void;
}

export function InteractiveMapSection({
  lang,
  selectedProvinceId,
  selectedDistrictId,
  onSelectProvince,
  onSelectDistrict,
}: InteractiveMapSectionProps) {
  const [hoveredProvinceId, setHoveredProvinceId] = useState<string | null>(null);
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const activeProvince =
    PROVINCES.find((p) => p.id === selectedProvinceId) ?? PROVINCES[4]; // default Central
  const activeDistrict =
    activeProvince.districts.find((d) => d.id === selectedDistrictId) ??
    activeProvince.districts[0];

  return (
    <section id="provinces" className="py-20 sm:py-24 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-[#0284C7] tracking-wide">
            {UI_STRINGS.sections.map.kicker[lang]}
          </p>
          <h2 className="mt-2 font-display-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0C2340] leading-tight">
            {UI_STRINGS.sections.map.title[lang]}
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            {UI_STRINGS.sections.map.lead[lang]}
          </p>
        </div>

        {/* Province Quick Selector Strip — single balanced row on desktop */}
        <div
          className="mt-8 flex flex-wrap lg:flex-nowrap gap-1.5"
          role="tablist"
          aria-label={lang === 'si' ? 'පළාත් තෝරන්න' : 'Select a Province'}
        >
          {PROVINCES.map((prov) => {
            const active = prov.id === activeProvince.id;
            const shortLabel =
              lang === 'si'
                ? prov.name.si.replace(' පළාත', '')
                : prov.name.en.replace(' Province', '');
            return (
              <button
                key={prov.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={prov.name[lang]}
                onClick={() => onSelectProvince(prov.id)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap flex-1 min-w-fit text-center ${
                  active
                    ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-sm'
                    : 'bg-[#F0F9FF] text-[#0C2340] border-[#BAE6FD] hover:border-[#0284C7]'
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>

        {/* Two-column Interactive Map + Dedicated Province/District Panel */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Interactive Sri Lanka SVG Map */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-b from-[#F0F9FF] via-[#E0F2FE]/65 to-[#F0F9FF] border border-[#BAE6FD] p-5 flex flex-col items-center justify-between">
            <div className="w-full flex items-center justify-between text-xs text-[#475569]">
              <span className="font-semibold text-[#0C2340]">
                {lang === 'si' ? 'ශ්‍රී ලංකා පළාත් සිතියම' : 'Sri Lanka Provincial Map'}
              </span>
              <span className="tabular-nums">7.87° N · 80.77° E</span>
            </div>

            <div className="w-full max-w-[300px] my-2">
              <svg
                viewBox="40 0 340 620"
                className="w-full h-auto drop-shadow-[0_14px_26px_rgba(2,132,199,0.16)]"
                role="group"
                aria-label={
                  lang === 'si'
                    ? 'ශ්‍රී ලංකාවේ පළාත් 9 අන්තර්ක්‍රියාකාරී සිතියම'
                    : 'Interactive map of Sri Lanka’s 9 provinces'
                }
              >
                {/* Soft ocean grid & ripple rings */}
                <circle
                  cx="210"
                  cy="315"
                  r="175"
                  fill="none"
                  stroke="#BAE6FD"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="210"
                  cy="315"
                  r="130"
                  fill="none"
                  stroke="#BAE6FD"
                  strokeWidth="1"
                  strokeDasharray="2 6"
                />

                {/* Ocean Compass */}
                <g transform="translate(334 64)" opacity="0.8">
                  <circle cx="0" cy="0" r="18" fill="white" stroke="#7DD3FC" strokeWidth="1" />
                  <path d="M0,-12 L3,0 L0,12 L-3,0 Z" fill="#0284C7" />
                  <text
                    x="0"
                    y="-22"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#0369A1"
                  >
                    N
                  </text>
                </g>

                {/* All 9 Province Polygons */}
                {PROVINCES.map((prov) => {
                  const isActive = prov.id === activeProvince.id;
                  const isHovered = prov.id === hoveredProvinceId;
                  return (
                    <g key={prov.id}>
                      <path
                        d={prov.svgPath}
                        role="button"
                        tabIndex={0}
                        aria-label={`${prov.name.en} — ${prov.name.si}`}
                        aria-pressed={isActive}
                        onClick={() => onSelectProvince(prov.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectProvince(prov.id);
                          }
                        }}
                        onMouseEnter={() => setHoveredProvinceId(prov.id)}
                        onMouseLeave={() => setHoveredProvinceId(null)}
                        fill={isActive ? '#0284C7' : isHovered ? '#38BDF8' : prov.tintHex}
                        stroke={isActive ? '#0C2340' : '#FFFFFF'}
                        strokeWidth={isActive ? 2.5 : 2}
                        className="cursor-pointer transition-colors duration-200 focus:outline-none"
                      >
                        <title>
                          {prov.name[lang]} ({prov.districts.length}{' '}
                          {lang === 'si' ? 'දිස්ත්‍රික්ක' : 'districts'})
                        </title>
                      </path>
                      <text
                        x={prov.labelX}
                        y={prov.labelY}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        pointerEvents="none"
                        fontSize={prov.id === 'western' || prov.id === 'central' ? '9.5' : '10.5'}
                        fontWeight="700"
                        fill={isActive || isHovered ? '#FFFFFF' : '#0C2340'}
                      >
                        {prov.id === 'north-central'
                          ? lang === 'si'
                            ? 'උ.මැද'
                            : 'N. Central'
                          : prov.id === 'north-western'
                          ? lang === 'si'
                            ? 'වයඹ'
                            : 'N. West'
                          : prov.id === 'sabaragamuwa'
                          ? lang === 'si'
                            ? 'සබරගමුව'
                            : 'Sabara.'
                          : lang === 'si'
                          ? prov.name.si.replace(' පළාත', '')
                          : prov.name.en.replace(' Province', '')}
                      </text>
                    </g>
                  );
                })}

                {/* Indian Ocean Caption */}
                <text
                  x="210"
                  y="606"
                  textAnchor="middle"
                  fontSize="10"
                  letterSpacing="2"
                  fill="#0369A1"
                  opacity="0.75"
                >
                  {lang === 'si' ? 'ඉන්දියන් සාගරය' : 'INDIAN OCEAN'}
                </text>
              </svg>
            </div>

            <p className="text-xs text-[#475569] text-center">
              {lang === 'si'
                ? 'තොරතුරු නැරඹීමට සිතියම මත පළාතක් ක්ලික් කරන්න'
                : 'Click any province region on the map to explore its districts'}
            </p>
          </div>

          {/* Dedicated Province & District Details Panel */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#BAE6FD] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Province Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#E0F2FE]">
                <div>
                  <p className="text-xs font-semibold text-[#0284C7]">
                    {lang === 'si' ? 'තෝරාගත් පළාත' : 'Selected Province'} ·{' '}
                    {activeProvince.districts.length}{' '}
                    {lang === 'si' ? 'දිස්ත්‍රික්ක' : 'Districts'}
                  </p>
                  <h3 className="mt-1 font-display-serif text-3xl sm:text-4xl font-semibold text-[#0C2340]">
                    {activeProvince.name[lang]}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#64748B]">
                    {lang === 'si' ? activeProvince.name.en : activeProvince.name.si}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-right shrink-0">
                  <div>
                    <span className="text-[#64748B] block">
                      {lang === 'si' ? 'අගනුවර' : 'Capital'}
                    </span>
                    <span className="font-semibold text-[#0C2340]">
                      {activeProvince.capital[lang]}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#64748B] block">
                      {lang === 'si' ? 'භූමි ප්‍රමාණය' : 'Area'}
                    </span>
                    <span className="font-semibold text-[#0C2340] tabular-nums">
                      {activeProvince.areaKm2.toLocaleString('en-US')} km²
                    </span>
                  </div>
                  <div>
                    <span className="text-[#64748B] block">
                      {lang === 'si' ? 'ජනගහනය' : 'Population'}
                    </span>
                    <span className="font-semibold text-[#0C2340] tabular-nums">
                      {activeProvince.population}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#64748B] block">
                      {lang === 'si' ? 'දිස්ත්‍රික්ක' : 'Districts'}
                    </span>
                    <span className="font-semibold text-[#0C2340] tabular-nums">
                      {activeProvince.districts.length}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                {activeProvince.summary[lang]}
              </p>

              {/* Province Districts Switcher */}
              <div className="mt-6">
                <p className="text-xs font-semibold text-[#0C2340] mb-3">
                  {lang === 'si'
                    ? `${activeProvince.name.si} — දිස්ත්‍රික්ක තෝරන්න:`
                    : `Districts in ${activeProvince.name.en}:`}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeProvince.districts.map((dist) => {
                    const isSelected = dist.id === activeDistrict.id;
                    return (
                      <button
                        key={dist.id}
                        type="button"
                        onClick={() => onSelectDistrict(dist.id)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#0C2340] text-white border-[#0C2340]'
                            : 'bg-white text-[#0C2340] border-[#BAE6FD] hover:bg-[#F0F9FF]'
                        }`}
                      >
                        {dist.name[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active District Detailed Card */}
              <div className="mt-6 rounded-2xl bg-[#F0F9FF]/80 border border-[#BAE6FD]/80 p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#BAE6FD]/60">
                  <div>
                    <h4 className="text-lg font-semibold text-[#0C2340]">
                      {activeDistrict.name[lang]}
                    </h4>
                    <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                      {activeDistrict.coordinates} · {activeDistrict.areaKm2.toLocaleString('en-US')} km² ·{' '}
                      {lang === 'si' ? 'ජනගහනය' : 'Pop.'} {activeDistrict.population}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#0369A1]">
                    {lang === 'si' ? 'ප්‍රධාන නගරය: ' : 'HQ: '}
                    {activeDistrict.capital[lang]}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] mb-1.5">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'si' ? 'ප්‍රධාන නගර' : 'Main Cities'}</span>
                    </div>
                    <p className="text-[#334155] leading-relaxed">
                      {activeDistrict.mainCities[lang].join(' · ')}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] mb-1.5">
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'si' ? 'ආකර්ෂණීය ස්ථාන' : 'Key Attractions'}</span>
                    </div>
                    <p className="text-[#334155] leading-relaxed">
                      {activeDistrict.attractions[lang].join(' · ')}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] mb-1.5">
                      <Landmark className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'si' ? 'ඓතිහාසික ස්ථාන' : 'Historical Locations'}</span>
                    </div>
                    <p className="text-[#334155] leading-relaxed">
                      {activeDistrict.historicalSites[lang].join(' · ')}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] mb-1.5">
                      <Users className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'si' ? 'සංස්කෘතිය හා භූගෝලීය ලක්ෂණ' : 'Culture & Geography'}</span>
                    </div>
                    <p className="text-[#334155] leading-relaxed">
                      {activeDistrict.culture[lang]} {activeDistrict.geography[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Accessible Directory Index: All 9 Provinces / 25 Districts */}
        <div className="mt-12 pt-10 border-t border-[#E0F2FE]">
          <h3 className="text-sm font-semibold text-[#0C2340] mb-5">
            {lang === 'si'
              ? 'සියලුම පළාත් 9 සහ දිස්ත්‍රික්ක 25 ඉක්මන් නාමාවලිය'
              : 'Complete Quick Directory — All 9 Provinces & 25 Districts'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {PROVINCES.map((prov) => (
              <div key={prov.id} className="border-b border-[#E0F2FE] pb-4">
                <button
                  type="button"
                  onClick={() => onSelectProvince(prov.id)}
                  className="text-sm font-semibold text-[#0C2340] hover:text-[#0284C7] transition-colors cursor-pointer"
                >
                  {prov.name[lang]}
                </button>
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#475569]">
                  {prov.districts.map((dist) => {
                    const active = dist.id === activeDistrict.id;
                    return (
                      <button
                        key={dist.id}
                        type="button"
                        onClick={() => {
                          onSelectProvince(prov.id);
                          onSelectDistrict(dist.id);
                        }}
                        className={`cursor-pointer hover:text-[#0284C7] transition-colors ${
                          active ? 'text-[#0284C7] font-semibold underline underline-offset-4' : ''
                        }`}
                      >
                        {dist.name[lang].replace(' දිස්ත්‍රික්කය', '').replace(' District', '')}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
