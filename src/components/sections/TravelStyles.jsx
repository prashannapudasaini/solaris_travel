import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Plane } from 'lucide-react';
import { TRAVEL_STYLES } from '../../data/styles';
import { gsap, useGSAP } from '../../lib/gsap';

export default function TravelStyles({ onSelectStyle }) {
  const sectionRef = useRef(null);
  const rowRef = useRef(null);
  const threadTrackRef = useRef(null);
  const threadProgressRef = useRef(null);
  const planeRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);

  // Staggered circular pop-up entrance + scroll-driven flight along the connecting thread
  useGSAP(
    () => {
      const items = rowRef.current?.querySelectorAll('.style-circle-item');
      if (items?.length) {
        gsap.fromTo(
          items,
          { scale: 0.84, y: 20, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: rowRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      if (threadTrackRef.current && threadProgressRef.current && planeRef.current) {
        const flightTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            end: 'bottom 22%',
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });
        flightTl
          .fromTo(
            threadProgressRef.current,
            { scaleX: 0 },
            { scaleX: 1, ease: 'none', force3D: true },
            0
          )
          .fromTo(
            planeRef.current,
            { x: 0 },
            {
              x: () => threadTrackRef.current?.offsetWidth || 0,
              ease: 'none',
              force3D: true,
            },
            0
          );
      }
    },
    { scope: sectionRef }
  );

  const scrollStrip = (direction) => {
    rowRef.current?.scrollBy({ left: direction * 240, behavior: 'smooth' });
  };

  return (
    <section
      id="styles"
      aria-labelledby="heading-styles"
      ref={sectionRef}
      className="relative z-20 bg-mist py-4 sm:py-5 border-t border-hairline overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-center">
          <h2
            id="heading-styles"
            className="text-center text-lg sm:text-xl font-semibold tracking-[-0.02em] text-ink-navy"
          >
            Your Holiday Types
          </h2>

          <div className="absolute right-0 flex shrink-0 items-center gap-1.5 lg:hidden">
            <button
              type="button"
              onClick={() => scrollStrip(-1)}
              aria-label="Scroll travel styles left"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-white text-ink-navy hover:border-sea-blue transition-colors"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip(1)}
              aria-label="Scroll travel styles right"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-white text-ink-navy hover:border-sea-blue transition-colors"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="mt-3 min-w-0" onMouseLeave={() => setHoveredId(null)}>
          {/* Full-width left-to-right circle strip connected by a scroll-animated flight thread */}
          <div
            ref={rowRef}
            className="no-scrollbar overflow-x-auto lg:overflow-visible pt-24 -mt-24 lg:pt-0 lg:mt-0 pb-0.5"
          >
            <div className="relative flex items-start justify-between min-w-[680px] lg:min-w-0 w-full">
              {/* Connecting dashed thread + active golden trail */}
              <div
                ref={threadTrackRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-10 sm:top-12 left-12 right-12 sm:left-14 sm:right-14 -translate-y-1/2 z-0"
              >
                <div className="h-[2px] w-full border-t-2 border-dashed border-sea-blue/35" />
                <div
                  ref={threadProgressRef}
                  className="absolute inset-y-0 left-0 h-[2px] w-full origin-left bg-sun-gold"
                />
              </div>

              {/* Scroll-driven aeroplane flying left to right along the thread */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 sm:top-12 left-12 right-12 sm:left-14 sm:right-14 -translate-y-1/2 z-20"
              >
                <div
                  ref={planeRef}
                  className="absolute left-0 top-1/2 -ml-4 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-sun-gold text-ink-navy shadow-subtle"
                >
                  <Plane className="h-4 w-4 rotate-45" strokeWidth={1.75} />
                </div>
              </div>

              {TRAVEL_STYLES.map((style, index) => {
                const isHovered = hoveredId === style.id;
                const isFirst = index === 0;
                const isLast = index === TRAVEL_STYLES.length - 1;
                const bubbleAlignClass = isFirst
                  ? 'left-0'
                  : isLast
                    ? 'right-0'
                    : 'left-1/2 -translate-x-1/2';
                const midDotClass = isFirst
                  ? 'left-8'
                  : isLast
                    ? 'right-8'
                    : 'left-1/2 -translate-x-1/2';
                const tinyDotClass = isFirst
                  ? 'left-10'
                  : isLast
                    ? 'right-10'
                    : 'left-1/2 translate-x-1';

                return (
                  <button
                    key={style.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(style.id)}
                    onFocus={() => setHoveredId(style.id)}
                    onBlur={() => setHoveredId((prev) => (prev === style.id ? null : prev))}
                    onClick={() => onSelectStyle(style.title)}
                    className={`relative style-circle-item group shrink-0 w-[96px] sm:w-[112px] flex flex-col items-center text-center focus-visible:outline-none ${
                      isHovered ? 'z-30' : 'z-10'
                    }`}
                  >
                    {/* Instagram Notes-style floating thought bubble on hover / focus */}
                    <div
                      role="tooltip"
                      aria-hidden={!isHovered}
                      className={`pointer-events-none absolute bottom-[calc(100%+10px)] z-30 w-44 sm:w-48 rounded-[14px] border border-hairline bg-white px-3 py-2 text-left shadow-[0_6px_18px_rgba(15,42,67,0.12)] transition-[opacity,transform] duration-200 ease-out ${bubbleAlignClass} ${
                        isHovered
                          ? 'opacity-100 translate-y-0 scale-100'
                          : 'opacity-0 translate-y-2 scale-95'
                      }`}
                    >
                      <span className="inline-block rounded-[4px] bg-sun-gold-tint px-1.5 py-0.5 text-[10px] font-medium text-ink-navy tabular-nums">
                        {style.tourCount} tours
                      </span>
                      <p className="mt-1 text-[11px] leading-snug text-ink-secondary">
                        {style.description}
                      </p>
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-1.5 h-2.5 w-2.5 rounded-full border border-hairline bg-white ${midDotClass}`}
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-3.5 h-1.5 w-1.5 rounded-full border border-hairline bg-white ${tinyDotClass}`}
                      />
                    </div>

                    {/* Compact circular thumbnail */}
                    <div
                      className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white p-1 border border-hairline shadow-subtle transition-transform duration-300 ease-out ${
                        isHovered
                          ? 'scale-105 ring-2 ring-sun-gold'
                          : 'group-hover:scale-105 group-hover:ring-2 group-hover:ring-sun-gold'
                      }`}
                    >
                      <div
                        className="h-full w-full rounded-full overflow-hidden"
                        style={{ backgroundColor: style.placeholderColor }}
                      >
                        <img
                          src={style.image}
                          alt={style.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                        />
                      </div>
                    </div>

                    <h3
                      className={`mt-1.5 text-xs font-medium leading-tight transition-colors ${
                        isHovered ? 'text-sea-blue-ink' : 'text-ink-navy'
                      }`}
                    >
                      {style.title}
                    </h3>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
