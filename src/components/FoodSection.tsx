import { ASSETS } from '../data/assets';
import { FOOD_ITEMS } from '../data/encyclopedia';
import { UI_STRINGS } from '../data/uiStrings';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Language } from '../types/srilanka';
import { SafeImage } from './SafeImage';

interface FoodSectionProps {
  lang: Language;
}

export function FoodSection({ lang }: FoodSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="food"
      className="py-20 sm:py-24 bg-[#F0F9FF]/60 border-y border-[#BAE6FD]/60"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-semibold text-[#0284C7] tracking-wide">
              {UI_STRINGS.sections.food.kicker[lang]}
            </p>
            <h2 className="mt-2 font-display-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0C2340] leading-tight">
              {UI_STRINGS.sections.food.title[lang]}
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              {UI_STRINGS.sections.food.lead[lang]}
            </p>
            <p className="mt-3 text-sm text-[#0369A1] leading-relaxed">
              {lang === 'si'
                ? 'කුරුඳු, කරපිංචා, පොල් කිරි සහ ගම්මිරිස් මුසු වූ ශ්‍රී ලාංකික ආහාර වේල, සෞඛ්‍යයට මෙන්ම රසයට ද ලෝක ප්‍රසිද්ධය.'
                : 'Crafted with fresh coconut milk, aromatic Ceylon cinnamon, curry leaves, and roasted spices, Sri Lankan cooking balances bright heat with comforting richness.'}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#BAE6FD] shadow-[0_20px_50px_rgba(12,35,64,0.09)] bg-white">
              <SafeImage
                src={ASSETS.cuisineSpread}
                alt="Traditional Sri Lankan food spread with Rice and Curry, egg hopper, string hoppers, kiribath, pol sambol, and Ceylon tea"
                className="w-full h-72 sm:h-80 object-cover"
                fallbackTitle="Sri Lankan Cuisine"
              />
            </div>
          </div>
        </div>

        {/* Complete 10-dish Culinary Gallery */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {FOOD_ITEMS.map((dish, idx) => (
            <article
              key={dish.id}
              id={`food-${dish.id}`}
              className="rounded-2xl bg-white border border-[#BAE6FD]/85 hover:border-[#0284C7] transition-colors p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#0284C7] font-medium tabular-nums">
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  <span className="truncate ml-2">{dish.origin[lang]}</span>
                </div>
                <h3 className="mt-2.5 text-base font-semibold text-[#0C2340]">
                  {dish.title[lang]}
                </h3>
                {lang === 'en' && (
                  <p className="text-xs text-[#64748B] mt-0.5">{dish.sinhalaNative}</p>
                )}
                <p className="mt-2 text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                  {dish.description[lang]}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E0F2FE] text-[11px] text-[#0369A1]">
                {dish.keyIngredients[lang].join(' · ')}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
