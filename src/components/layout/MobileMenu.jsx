import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Mail, Phone, X } from 'lucide-react';
import solarisLogo from '../../assets/solaris_logo.png';
import { SITE } from '../../data/site';
import { useCurrency } from '../../hooks/useCurrency';
import Button from '../ui/Button';

export default function MobileMenu({
  isOpen,
  onClose,
  onOpenSignIn,
  onOpenEnquire,
  onOpenManageBooking,
  language,
  onLanguageChange,
}) {
  const { currency, setCurrency, currencies } = useCurrency();

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden bg-white flex flex-col justify-between overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div>
        <div className="h-16 px-4 flex items-center justify-between border-b border-hairline bg-white">
          <Link to="/" onClick={onClose} className="w-[96px] h-[62px] overflow-hidden bg-white">
            <img
              src={solarisLogo}
              alt="Solaris Holidays"
              className="h-full w-full object-cover object-[50%_35%]"
            />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-hairline text-ink-navy hover:bg-mist"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="Mobile primary" className="px-4 py-4 space-y-1">
          <Link
            to="/"
            onClick={onClose}
            className="flex min-h-[48px] items-center justify-between rounded-[8px] px-3 text-base font-medium text-ink-navy hover:bg-mist"
          >
            <span>Home</span>
          </Link>
          {SITE.navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={onClose}
              className="flex min-h-[48px] items-center justify-between rounded-[8px] px-3 text-base font-medium text-ink-navy hover:bg-mist"
            >
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>

        <div className="px-4 py-4 space-y-3 border-t border-hairline mx-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="mobile-currency" className="block text-xs font-medium text-ink-muted mb-1">
                Currency
              </label>
              <select
                id="mobile-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="h-11 w-full rounded-[8px] border border-hairline bg-sand px-3 text-base text-ink-navy"
              >
                {currencies.map((code) => (
                  <option key={code} value={code}>
                    {code === 'NPR' ? 'NPR (Nepali Rupee)' : code}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="mobile-language" className="block text-xs font-medium text-ink-muted mb-1">
                Language
              </label>
              <select
                id="mobile-language"
                value={language}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="h-11 w-full rounded-[8px] border border-hairline bg-sand px-3 text-base text-ink-navy"
              >
                {SITE.languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenManageBooking();
            }}
            className="flex min-h-[44px] w-full items-center gap-2 text-sm font-medium text-sea-blue-ink"
          >
            <Briefcase className="h-4 w-4" strokeWidth={1.5} />
            <span>Manage booking</span>
          </button>

          <div className="flex flex-col gap-2 text-sm text-ink-secondary">
            <a href={SITE.phoneHref} className="inline-flex items-center gap-2 min-h-[36px] tabular-nums">
              <Phone className="h-4 w-4 text-sea-blue-ink" strokeWidth={1.5} />
              <span>{SITE.phone}</span>
            </a>
            <a href={SITE.emailHref} className="inline-flex items-center gap-2 min-h-[36px]">
              <Mail className="h-4 w-4 text-sea-blue-ink" strokeWidth={1.5} />
              <span>{SITE.email}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-hairline bg-sand space-y-3">
        <Button
          variant="primary"
          className="w-full"
          onClick={() => {
            onClose();
            onOpenEnquire({});
          }}
        >
          Enquire now
        </Button>
        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            onClose();
            onOpenSignIn();
          }}
        >
          Sign in
        </Button>
      </div>
    </div>
  );
}
