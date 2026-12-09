import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import SearchWidget from '../ui/SearchWidget';

export default function Hero({ onSearch, onCustomTrip }) {
  const sectionRef = useRef(null);
  const bgWrapRef = useRef(null);
  const sunDiscRef = useRef(null);
  const waveLineRef = useRef(null);
  const widgetWrapRef = useRef(null);

  const { kicker, headlineLines, subline, image, imageAlt, placeholderColor, polaroids } = SITE.hero;

  // Initial load choreography + single-image scrub parallax
  useGSAP(
    () => {
      const heroLines = sectionRef.current?.querySelectorAll('.hero-line');
      const polaroidCards = sectionRef.current?.querySelectorAll('.hero-polaroid');

      gsap.set(widgetWrapRef.current, { y: 26, opacity: 0 });
      gsap.set(sunDiscRef.current, { y: 14, opacity: 0 });
      if (heroLines?.length) gsap.set(heroLines, { y: 22, opacity: 0 });
      if (polaroidCards?.length) gsap.set(polaroidCards, { y: 24, opacity: 0 });

      if (waveLineRef.current) {
        const len = waveLineRef.current.getTotalLength();
        gsap.set(waveLineRef.current, { strokeDasharray: len, strokeDashoffset: len });
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.08 });
      tl.to(waveLineRef.current, { strokeDashoffset: 0, duration: 0.55 })
        .to(sunDiscRef.current, { y: 0, opacity: 1, duration: 0.4 }, '-=0.35');

      if (heroLines?.length) {
        tl.to(heroLines, { y: 0, opacity: 1, duration: 0.65, stagger: 0.07, force3D: true }, '-=0.25');
      }

      if (polaroidCards?.length) {
        tl.to(
          polaroidCards,
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.1, force3D: true },
          '-=0.45'
        );
      }

      tl.to(widgetWrapRef.current, { y: 0, opacity: 1, duration: 0.6 }, '-=0.35');

      gsap.fromTo(
        bgWrapRef.current,
        { scale: 1.09, yPercent: -4 },
        {
          scale: 1,
          yPercent: 9,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative bg-cream-gradient pb-10 lg:pb-12"
    >
      <div className="relative overflow-hidden bg-ink-navy min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] flex items-center">
        {/* Single nature background photo with gentle scrub parallax */}
        <div
          ref={bgWrapRef}
          style={{ backgroundColor: placeholderColor }}
          className="absolute inset-0"
        >
          <img
            src={image}
            alt={imageAlt}
            width="1600"
            height="900"
            fetchPriority="high"
            loading="eager"
            className="h-full w-full object-cover object-center"
          />

          {/* Directional navy scrim preserving sunlit peaks while anchoring left headline contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(15, 42, 67, 0.80) 0%, rgba(15, 42, 67, 0.48) 52%, rgba(15, 42, 67, 0.22) 100%)',
            }}
          />
        </div>

        {/* Asymmetric 12-column composition: left headline + right 2-Polaroid grid */}
        <div className="relative z-30 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <svg width="48" height="24" viewBox="0 0 48 24" fill="none" aria-hidden="true">
                  <g ref={sunDiscRef}>
                    <path d="M14 15a10 10 0 0 1 20 0H14Z" fill="#FAB91C" />
                  </g>
                  <path
                    ref={waveLineRef}
                    d="M2 19C14 15 26 17 34 19C40 20 44 19 47 16"
                    stroke="#4BA3D6"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="hero-line font-script text-xl sm:text-2xl text-sun-gold">
                  {kicker}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-[-0.025em] text-white">
                {headlineLines.map((line) => (
                  <span key={line} className="hero-line block">
                    {line}
                  </span>
                ))}
              </h1>

              <p className="hero-line mt-4 max-w-xl text-base sm:text-lg text-white/95 leading-relaxed">
                {subline}
              </p>
            </div>

            {/* Right-aligned two-Polaroid grid (cleanly scaled and centered below headline on mobile) */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3.5 sm:gap-5 items-start max-w-[350px] sm:max-w-[440px] lg:max-w-none mx-auto lg:mx-0 w-full">
                {polaroids.map((item, idx) => (
                  <Link
                    key={item.id}
                    to={item.to}
                    className={`hero-polaroid group block rounded-[4px] bg-[#FFFDF9] p-2 pb-3 sm:p-2.5 sm:pb-4 border border-ink-navy/10 shadow-[0_14px_30px_rgba(15,42,67,0.28)] transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun-gold ${
                      idx === 0
                        ? '-rotate-2 hover:rotate-0 hover:-translate-y-1'
                        : 'mt-4 sm:mt-7 rotate-2 hover:rotate-0 hover:-translate-y-1'
                    }`}
                  >
                    <div
                      className="aspect-[4/4.2] w-full overflow-hidden rounded-[2px]"
                      style={{ backgroundColor: item.placeholderColor }}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="eager"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="mt-2 sm:mt-2.5 px-0.5">
                      <p className="font-script text-base sm:text-lg leading-tight text-ink-navy truncate">
                        {item.caption}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-ink-muted truncate">
                        {item.meta}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Booking.com-style Search Widget */}
      <div ref={widgetWrapRef}>
        <SearchWidget onSearch={onSearch} onCustomTrip={onCustomTrip} />
      </div>
    </section>
  );
}
