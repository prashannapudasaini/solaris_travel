import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SITE } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import SearchWidget from '../ui/SearchWidget';

const SLIDES = SITE.heroSlides;
const SLIDE_INTERVAL_MS = 3000;

export default function Hero({ onSearch, onCustomTrip }) {
  const sectionRef = useRef(null);
  const bgWrapRef = useRef(null);
  const textBoxRef = useRef(null);
  const sunDiscRef = useRef(null);
  const waveLineRef = useRef(null);
  const widgetWrapRef = useRef(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-rotate every 3 seconds
  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => {
      if (document.hidden) return;
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused]);

  // Initial load choreography + scrub parallax
  useGSAP(
    () => {
      gsap.set(widgetWrapRef.current, { y: 26, opacity: 0 });
      gsap.set(sunDiscRef.current, { y: 14, opacity: 0 });

      if (waveLineRef.current) {
        const len = waveLineRef.current.getTotalLength();
        gsap.set(waveLineRef.current, { strokeDasharray: len, strokeDashoffset: len });
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.08 });
      tl.to(waveLineRef.current, { strokeDashoffset: 0, duration: 0.6 })
        .to(sunDiscRef.current, { y: 0, opacity: 1, duration: 0.45 }, '-=0.35')
        .to(widgetWrapRef.current, { y: 0, opacity: 1, duration: 0.6 }, '-=0.3');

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

  // Smooth GPU text transition on slide change
  useGSAP(
    () => {
      if (!textBoxRef.current) return;
      const lines = textBoxRef.current.querySelectorAll('.slide-anim');
      gsap.fromTo(
        lines,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power3.out',
          force3D: true,
          overwrite: true,
        }
      );
    },
    { scope: textBoxRef, dependencies: [activeSlide] }
  );

  const current = SLIDES[activeSlide];

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative bg-cream-gradient pb-10 lg:pb-12"
    >
      <div className="relative overflow-hidden bg-ink-navy min-h-[440px] sm:min-h-[540px] lg:min-h-[600px] flex items-center">
        {/* Stacked 5-slide GPU crossfade background */}
        <div ref={bgWrapRef} className="absolute inset-0">
          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                style={{ backgroundColor: slide.placeholderColor }}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  width="1600"
                  height="900"
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`h-full w-full object-cover object-center transition-transform duration-[3200ms] ease-out ${
                    isActive ? 'scale-100' : 'scale-[1.05]'
                  }`}
                />
              </div>
            );
          })}

          {/* Explicit directional navy overlay scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                'linear-gradient(90deg, rgba(15, 42, 67, 0.86) 0%, rgba(15, 42, 67, 0.56) 50%, rgba(15, 42, 67, 0.18) 100%)',
            }}
          />
        </div>

        {/* Left-aligned per-slide overlay copy */}
        <div className="relative z-30 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-24 sm:pt-12 sm:pb-28 lg:pt-16 lg:pb-32">
          <div ref={textBoxRef} className="max-w-2xl">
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
              <span className="slide-anim font-script text-xl sm:text-2xl text-sun-gold">
                {current.kicker}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-[-0.025em] text-white">
              {current.headlineLines.map((line) => (
                <span key={line} className="slide-anim block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="slide-anim mt-4 max-w-xl text-base sm:text-lg text-white/95 leading-relaxed">
              {current.subline}
            </p>
          </div>
        </div>

        {/* Bottom-right 5-slide carousel controls & progress segments */}
        <div className="absolute bottom-14 sm:bottom-16 lg:bottom-20 right-4 sm:right-8 z-30 flex items-center gap-3">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero slides">
            {SLIDES.map((slide, idx) => {
              const active = idx === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Slide ${idx + 1}: ${slide.kicker}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                    active ? 'w-8 bg-sun-gold' : 'w-2.5 bg-white/55 hover:bg-white/90'
                  }`}
                />
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous hero slide"
              onClick={() => setActiveSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/25 bg-ink-navy/60 text-white hover:bg-sun-gold hover:text-ink-navy hover:border-sun-gold transition-colors"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Next hero slide"
              onClick={() => setActiveSlide((prev) => (prev + 1) % SLIDES.length)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/25 bg-ink-navy/60 text-white hover:bg-sun-gold hover:text-ink-navy hover:border-sun-gold transition-colors"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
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
