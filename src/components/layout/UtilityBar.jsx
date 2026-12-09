import { Globe, Mail, Phone, Briefcase } from 'lucide-react';
import { SITE } from '../../data/site';
import { useCurrency } from '../../hooks/useCurrency';

export default function UtilityBar({ language, onLanguageChange, onOpenManageBooking }) {
  const { currency, setCurrency, currencies } = useCurrency();

  return (
    <div className="bg-ink-navy text-sand text-xs border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 min-h-[40px] flex items-center justify-between gap-2 py-1">
        <div className="flex items-center gap-4 min-w-0">
          <a
            href={SITE.phoneHref}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-sand/90 hover:text-sun-gold transition-colors tabular-nums truncate"
          >
            <Phone className="h-4 w-4 shrink-0 text-wave-sky" strokeWidth={1.5} />
            <span className="truncate">{SITE.phone}</span>
          </a>
          <a
            href={SITE.emailHref}
            className="hidden md:inline-flex min-h-[36px] items-center gap-1.5 text-sand/90 hover:text-sun-gold transition-colors"
          >
            <Mail className="h-4 w-4 shrink-0 text-wave-sky" strokeWidth={1.5} />
            <span>{SITE.email}</span>
          </a>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <label className="inline-flex items-center gap-1 text-sand/90">
            <span className="sr-only">Currency</span>
            <select
              aria-label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="min-h-[36px] bg-transparent text-sand text-xs font-medium px-1.5 focus:outline-none focus:ring-1 focus:ring-wave-sky rounded-[4px] cursor-pointer"
            >
              {currencies.map((code) => (
                <option key={code} value={code} className="bg-ink-navy text-sand">
                  {code}
                </option>
              ))}
            </select>
          </label>

          <label className="hidden sm:inline-flex items-center gap-1.5 text-sand/85">
            <Globe className="h-4 w-4 text-wave-sky" strokeWidth={1.5} />
            <span className="sr-only">Language</span>
            <select
              aria-label="Language"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="min-h-[36px] bg-transparent text-sand text-xs font-medium py-1 pr-1 focus:outline-none focus:ring-1 focus:ring-wave-sky rounded-[4px] cursor-pointer"
            >
              {SITE.languages.map((lang) => (
                <option key={lang} value={lang} className="bg-ink-navy text-sand">
                  {lang}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={onOpenManageBooking}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-sand/95 hover:text-sun-gold transition-colors font-medium px-1"
          >
            <Briefcase className="h-4 w-4 text-wave-sky" strokeWidth={1.5} />
            <span className="hidden xs:inline sm:inline">Manage booking</span>
            <span className="xs:hidden sm:hidden">Booking</span>
          </button>
        </div>
      </div>
    </div>
  );
}
