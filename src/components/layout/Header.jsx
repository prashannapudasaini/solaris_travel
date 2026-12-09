import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import solarisLogo from '../../assets/solaris_logo.png';
import { SITE } from '../../data/site';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';
import { useMotion } from '../../hooks/useMotion';
import Button from '../ui/Button';

export default function Header({ onOpenMobileMenu, onOpenSignIn, onOpenEnquire }) {
  const headerRef = useRef(null);
  const [pastHero, setPastHero] = useState(false);
  const { reducedMotion } = useMotion();

  useGSAP(
    () => {
      const headerEl = headerRef.current;
      if (!headerEl) return undefined;

      if (reducedMotion) {
        gsap.set(headerEl, { yPercent: 0 });
        const onScroll = () => setPastHero(window.scrollY > 320);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
      }

      let lastHidden = false;
      const trigger = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const y = self.scroll();
          setPastHero(y > 320);

          if (y > 140 && self.direction === 1 && !lastHidden) {
            lastHidden = true;
            gsap.to(headerEl, {
              yPercent: -100,
              duration: 0.28,
              ease: 'power3.out',
              overwrite: true,
            });
          } else if ((self.direction === -1 || y <= 140) && lastHidden) {
            lastHidden = false;
            gsap.to(headerEl, {
              yPercent: 0,
              duration: 0.28,
              ease: 'power3.out',
              overwrite: true,
            });
          }
        },
      });

      return () => trigger.kill();
    },
    { dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        pastHero
          ? 'bg-white/95 backdrop-blur-sm border-hairline shadow-subtle'
          : 'bg-white border-hairline'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="Solaris Holidays home"
          className="shrink-0 flex items-center bg-white rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sea-blue"
        >
          <div className="w-[96px] h-[62px] overflow-hidden bg-white">
            <img
              src={solarisLogo}
              alt="Solaris Holidays"
              className="h-full w-full object-cover object-[50%_35%]"
            />
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {SITE.navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `link-underline py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-sea-blue-ink'
                    : 'text-ink-navy hover:text-sea-blue-ink'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSignIn}
            className="hidden sm:inline-flex min-h-[44px] items-center px-3 text-sm font-medium text-sea-blue-ink hover:text-ink-navy transition-colors"
          >
            Sign in
          </button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => onOpenEnquire({})}
            className="min-h-[44px] px-3.5 sm:px-4"
          >
            <span className="sm:hidden">Enquire</span>
            <span className="hidden sm:inline">Enquire now</span>
          </Button>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-hairline bg-white text-ink-navy hover:bg-mist"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
}
