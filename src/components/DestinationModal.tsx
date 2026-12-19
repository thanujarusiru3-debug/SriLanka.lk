import { useEffect } from 'react';
import { Calendar, Compass, MapPin, Mountain, X } from 'lucide-react';
import { Destination, Language } from '../types/srilanka';
import { SafeImage } from './SafeImage';

interface DestinationModalProps {
  destination: Destination | null;
  lang: Language;
  onClose: () => void;
}

export function DestinationModal({ destination, lang, onClose }: DestinationModalProps) {
  useEffect(() => {
    if (!destination) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [destination, onClose]);

  if (!destination) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="destination-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#0C2340]/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#BAE6FD] shadow-[0_32px_80px_rgba(12,35,64,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Visual Header */}
        <div className="relative h-60 sm:h-72 w-full overflow-hidden">
          {destination.image ? (
            <SafeImage
              src={destination.image}
              alt={destination.name[lang]}
              className="w-full h-full object-cover"
              fallbackTitle={destination.name[lang]}
            />
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-br ${destination.accentGradient} flex flex-col justify-end p-8`}
            >
              <Mountain className="w-10 h-10 text-white/75 mb-3" strokeWidth={1.3} />
              <p className="text-xs text-white/85 tabular-nums">{destination.coordinates}</p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C2340]/85 via-[#0C2340]/25 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'si' ? 'වසන්න' : 'Close destination details'}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 text-[#0C2340] flex items-center justify-center hover:bg-[#E0F2FE] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 text-white">
            <p className="text-xs text-[#BAE6FD] font-medium">
              {destination.location[lang]}
              {destination.unesco ? ' · UNESCO World Heritage' : ''}
            </p>
            <h3
              id="destination-modal-title"
              className="mt-1 font-display-serif text-3xl sm:text-4xl font-semibold"
            >
              {destination.name[lang]}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-5 border-b border-[#E0F2FE] text-xs">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="text-[#64748B] block">
                  {lang === 'si' ? 'ඛණ්ඩාංක / උස' : 'Coordinates / Elevation'}
                </span>
                <span className="font-semibold text-[#0C2340] tabular-nums">
                  {destination.coordinates} · {destination.elevation}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="text-[#64748B] block">
                  {lang === 'si' ? 'හොඳම සංචාරක කාලය' : 'Best Time to Visit'}
                </span>
                <span className="font-semibold text-[#0C2340]">
                  {destination.bestTime[lang]}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Compass className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="text-[#64748B] block">
                  {lang === 'si' ? 'සංචාරක උපදෙස්' : 'Travel Info'}
                </span>
                <span className="font-medium text-[#334155]">
                  {destination.travelInfo[lang]}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#0284C7]">
              {lang === 'si' ? 'සවිස්තරාත්මක හැඳින්වීම' : 'Overview'}
            </h4>
            <p className="mt-2 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
              {destination.description[lang]}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#0284C7]">
              {lang === 'si' ? 'ඓතිහාසික වැදගත්කම' : 'Historical Significance'}
            </h4>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              {destination.historicalSignificance[lang]}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#0284C7]">
              {lang === 'si' ? 'නැරඹිය හැකි දේ සහ ක්‍රියාකාරකම්' : 'Things to Do'}
            </h4>
            <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#0C2340]">
              {destination.thingsToDo[lang].map((activity) => (
                <li
                  key={activity}
                  className="flex items-start gap-2 bg-[#F0F9FF] rounded-xl px-3.5 py-2.5 border border-[#E0F2FE]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0"
                  />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
