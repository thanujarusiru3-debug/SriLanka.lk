import { useState } from 'react';
import { ArrowUp, Check, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { UI_STRINGS } from '../data/uiStrings';
import { Destination, Language } from '../types/srilanka';

interface FooterProps {
  lang: Language;
  onToggleLang: () => void;
  onOpenDestination: (dest: Destination) => void;
}

const FEATURED_DEST_IDS = ['sigiriya', 'ella', 'kandy', 'galle-fort', 'mirissa', 'yala'];

export function Footer({ lang, onToggleLang, onOpenDestination }: FooterProps) {
  const [copiedContact, setCopiedContact] = useState(false);

  const featuredDestinations = FEATURED_DEST_IDS.map((id) =>
    DESTINATIONS.find((d) => d.id === id)
  ).filter((d): d is Destination => Boolean(d));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('info@srilanka.lk').catch(() => undefined);
    setCopiedContact(true);
    window.setTimeout(() => setCopiedContact(false), 2400);
  };

  return (
    <footer className="bg-[#0C2340] text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              className="font-display-serif text-3xl font-bold tracking-tight text-white inline-block"
            >
              SriLanka.lk
            </a>
            <p className="text-sm text-[#BAE6FD]/90 leading-relaxed max-w-sm">
              {UI_STRINGS.footer.about[lang]}
            </p>
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white border border-white/20 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'si' ? 'Switch to English' : 'සිංහල භාෂාවට මාරු වන්න'}</span>
            </button>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-[#7DD3FC] uppercase tracking-wider mb-4">
              {UI_STRINGS.footer.quickLinks[lang]}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <a href="#about" className="hover:text-[#BAE6FD] transition-colors">
                  {UI_STRINGS.nav.about[lang]}
                </a>
              </li>
              <li>
                <a href="#history" className="hover:text-[#BAE6FD] transition-colors">
                  {UI_STRINGS.nav.history[lang]}
                </a>
              </li>
              <li>
                <a href="#provinces" className="hover:text-[#BAE6FD] transition-colors">
                  {lang === 'si' ? 'පළාත් 9 / දිස්ත්‍රික්ක 25' : 'Provinces & Districts'}
                </a>
              </li>
              <li>
                <a href="#culture" className="hover:text-[#BAE6FD] transition-colors">
                  {UI_STRINGS.nav.culture[lang]}
                </a>
              </li>
              <li>
                <a href="#food" className="hover:text-[#BAE6FD] transition-colors">
                  {lang === 'si' ? 'ආහාර සහ තේ' : 'Food & Tea'}
                </a>
              </li>
              <li>
                <a href="#wildlife" className="hover:text-[#BAE6FD] transition-colors">
                  {lang === 'si' ? 'වනජීවී' : 'Wildlife & Nature'}
                </a>
              </li>
              <li>
                <a href="#economy" className="hover:text-[#BAE6FD] transition-colors">
                  {lang === 'si' ? 'ආර්ථිකය හා අධ්‍යාපනය' : 'Economy & Education'}
                </a>
              </li>
            </ul>
          </div>

          {/* Explore Destinations */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-[#7DD3FC] uppercase tracking-wider mb-4">
              {UI_STRINGS.footer.topDestinations[lang]}
            </h3>
            <ul className="grid grid-cols-2 gap-2.5 text-sm text-white/85">
              {featuredDestinations.map((dest) => (
                <li key={dest.id}>
                  <button
                    type="button"
                    onClick={() => onOpenDestination(dest)}
                    className="text-left hover:text-[#BAE6FD] transition-colors cursor-pointer"
                  >
                    {dest.name[lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-[#7DD3FC] uppercase tracking-wider mb-4">
              {UI_STRINGS.footer.contactTitle[lang]}
            </h3>
            <p className="flex items-start gap-2.5 text-sm text-white/85">
              <MapPin className="w-4 h-4 text-[#7DD3FC] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {lang === 'si'
                  ? 'කොළඹ 07, ශ්‍රී ලංකාව'
                  : 'Cinnamon Gardens, Colombo 07, Sri Lanka'}
              </span>
            </p>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex items-center gap-2.5 text-sm text-white/85 hover:text-[#BAE6FD] transition-colors cursor-pointer"
            >
              {copiedContact ? (
                <Check className="w-4 h-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
              ) : (
                <Mail className="w-4 h-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
              )}
              <span>
                {copiedContact
                  ? lang === 'si'
                    ? 'info@srilanka.lk පිටපත් විය'
                    : 'Copied info@srilanka.lk'
                  : 'info@srilanka.lk'}
              </span>
            </button>
            <p className="flex items-center gap-2.5 text-sm text-white/85 tabular-nums">
              <Phone className="w-4 h-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
              <span>+94 11 243 7059</span>
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-xs text-[#BAE6FD]">
              <a
                href="#tourism"
                className="underline-offset-4 hover:underline"
              >
                Tourism Portal
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="#history"
                className="underline-offset-4 hover:underline"
              >
                Heritage Archive
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="#provinces"
                className="underline-offset-4 hover:underline"
              >
                Provincial Atlas
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Required Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <div className="text-center sm:text-left space-y-1">
            <p className="font-medium text-white/90">{UI_STRINGS.footer.copyright}</p>
            <p>{UI_STRINGS.footer.credit}</p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label={lang === 'si' ? 'ඉහළට යන්න' : 'Back to top'}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#0284C7] text-white font-medium border border-white/20 transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'si' ? 'ඉහළට' : 'Back to top'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
