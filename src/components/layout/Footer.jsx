import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Compass, Instagram, Globe, Mail } from 'lucide-react';
import solarisLogo from '../../assets/solaris_logo.png';
import { SITE } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { useLenis } from '../../hooks/useLenis';
import { useMotion } from '../../hooks/useMotion';

function PaymentBadges() {
  const badges = ['VISA', 'Mastercard', 'AMEX', 'IBAN'];
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Accepted payment methods">
      {badges.map((name) => (
        <span
          key={name}
          className="inline-flex items-center justify-center rounded-[4px] border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-sand/80 tabular-nums"
        >
          {name}
        </span>
      ))}
    </div>
  );
}

export default function Footer({ onOpenManageBooking, onOpenEnquire }) {
  const footerRef = useRef(null);
  const waveRef = useRef(null);
  const sunRef = useRef(null);
  const { scrollTo } = useLenis();
  const { reducedMotion } = useMotion();

  useGSAP(
    () => {
      if (!waveRef.current || !sunRef.current) return;

      if (reducedMotion) {
        gsap.set(waveRef.current, { clearProps: 'strokeDasharray,strokeDashoffset' });
        gsap.set(sunRef.current, { y: 0, opacity: 1 });
        return;
      }

      const length = waveRef.current.getTotalLength();
      gsap.set(waveRef.current, { strokeDasharray: length, strokeDashoffset: length });
      gsap.set(sunRef.current, { y: 14, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.to(waveRef.current, { strokeDashoffset: 0, duration: 0.85 }).to(
        sunRef.current,
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.45'
      );
    },
    { scope: footerRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <footer ref={footerRef} className="bg-ink-navy text-sand pt-10 pb-10 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Animated horizon line & sun */}
        <div className="mb-10 flex items-center gap-4">
          <svg
            className="w-full h-10 overflow-visible"
            viewBox="0 0 1120 40"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g ref={sunRef}>
              <path d="M44 26a16 16 0 0 1 32 0H44Z" fill="#FAB91C" />
            </g>
            <path
              ref={waveRef}
              d="M0 30C120 22 240 34 400 28C560 22 760 35 940 26C1020 22 1080 25 1120 28"
              stroke="#4BA3D6"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 pb-10 border-b border-white/10">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex rounded-[8px] bg-white px-3 py-1">
              <div className="w-[96px] h-[62px] overflow-hidden bg-white">
                <img
                  src={solarisLogo}
                  alt="Solaris Holidays"
                  className="h-full w-full object-cover object-[50%_35%]"
                />
              </div>
            </Link>
            <p className="text-sm text-sand/80 leading-relaxed max-w-sm">
              Guided small-group walking tours, bike-and-boat charters, and tailor-made coastal itineraries across 38 regions.
            </p>
            <div className="text-sm text-sand/85 space-y-1 tabular-nums">
              <p>{SITE.phone}</p>
              <p>{SITE.email}</p>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <Link
                to="/destinations"
                aria-label="Solaris Holidays destinations"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 text-sand/85 hover:text-sun-gold hover:border-sun-gold/50 transition-colors"
              >
                <Compass className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                to="/tours"
                aria-label="Solaris Holidays tours"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 text-sand/85 hover:text-sun-gold hover:border-sun-gold/50 transition-colors"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                to="/about"
                aria-label="About Solaris Holidays"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 text-sand/85 hover:text-sun-gold hover:border-sun-gold/50 transition-colors"
              >
                <Globe className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <a
                href={SITE.emailHref}
                aria-label="Email Solaris Holidays"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 text-sand/85 hover:text-sun-gold hover:border-sun-gold/50 transition-colors"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {SITE.footerColumns.map((col) => (
              <div key={col.heading}>
                <h3 className="text-sm font-semibold text-white mb-3">{col.heading}</h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.to === '#manage' ? (
                        <button
                          type="button"
                          onClick={onOpenManageBooking}
                          className="link-underline inline-block text-sm text-sand/75 hover:text-white transition-colors"
                        >
                          {link.label}
                        </button>
                      ) : link.to === '#enquire' ? (
                        <button
                          type="button"
                          onClick={() => onOpenEnquire({})}
                          className="link-underline inline-block text-sm text-sand/75 hover:text-white transition-colors"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <Link
                          to={link.to}
                          className="link-underline inline-block text-sm text-sand/75 hover:text-white transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-xs text-sand/70">
            <span>© 2026 Solaris Holidays Ltd</span>
            <span>ATOL &amp; ABTOT Demo Mockup</span>
            <PaymentBadges />
          </div>

          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-white/15 px-4 py-2 text-sm font-medium text-sand hover:bg-white/10 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="h-4 w-4 text-sun-gold" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
