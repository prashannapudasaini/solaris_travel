import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, MousePointer2, Sun } from 'lucide-react';
import solarisLogo from '../../assets/solaris_logo.png';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';

const QUICK_ROUTES = [
  { label: 'Amalfi Coast', region: 'Italy' },
  { label: 'Kyoto Rail', region: 'Japan' },
  { label: 'Cyclades Sail', region: 'Greece' },
  { label: 'Patagonia W-Trek', region: 'Patagonia' },
];

export default function SolarisHorizonInteractive({ onOpenEnquire }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const cursorRef = useRef(null);
  const sunGroupRef = useRef(null);
  const pupilsRef = useRef(null);
  const raysRef = useRef(null);
  const waveTopRef = useRef(null);
  const waveBottomRef = useRef(null);

  const [mood, setMood] = useState('happy'); // 'happy' | 'sad'
  const [cursorInside, setCursorInside] = useState(false);

  const scrollTimerRef = useRef(null);
  const cursorTimerRef = useRef(null);
  const isScrollingRef = useRef(false);
  const isCursorMovingRef = useRef(false);

  const quickCursorX = useRef(null);
  const quickCursorY = useRef(null);
  const quickCursorRot = useRef(null);
  const quickPupilX = useRef(null);
  const quickPupilY = useRef(null);
  const lastMouseX = useRef(0);

  const syncMood = () => {
    if (isScrollingRef.current || isCursorMovingRef.current) {
      setMood('happy');
    } else {
      setMood('sad');
    }
  };

  // Listen to page scroll (Lenis + native scroll via ScrollTrigger) -> Happy when scrolling, Sad when stopped
  useEffect(() => {
    const markScrolling = () => {
      isScrollingRef.current = true;
      setMood('happy');
      clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => {
        isScrollingRef.current = false;
        syncMood();
      }, 950);
    };

    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (Math.abs(self.getVelocity()) > 8) {
          markScrolling();
        }
      },
    });

    window.addEventListener('scroll', markScrolling, { passive: true });
    return () => {
      st.kill();
      window.removeEventListener('scroll', markScrolling);
      clearTimeout(scrollTimerRef.current);
      clearTimeout(cursorTimerRef.current);
    };
  }, []);

  // Setup zero-lag GSAP quickTo trackers for Solaris logo cursor & sun eye pupils
  useGSAP(
    () => {
      if (cursorRef.current) {
        quickCursorX.current = gsap.quickTo(cursorRef.current, 'x', {
          duration: 0.14,
          ease: 'power3.out',
        });
        quickCursorY.current = gsap.quickTo(cursorRef.current, 'y', {
          duration: 0.14,
          ease: 'power3.out',
        });
        quickCursorRot.current = gsap.quickTo(cursorRef.current, 'rotation', {
          duration: 0.25,
          ease: 'power3.out',
        });
      }

      if (pupilsRef.current) {
        quickPupilX.current = gsap.quickTo(pupilsRef.current, 'x', {
          duration: 0.22,
          ease: 'power3.out',
        });
        quickPupilY.current = gsap.quickTo(pupilsRef.current, 'y', {
          duration: 0.22,
          ease: 'power3.out',
        });
      }

      // Gentle scroll-linked horizon wave motion
      if (waveTopRef.current && waveBottomRef.current) {
        gsap.to(waveTopRef.current, {
          x: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
        gsap.to(waveBottomRef.current, {
          x: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  // Animate Sun mood transitions (Happy vs Sad)
  useGSAP(
    () => {
      if (!sunGroupRef.current || !raysRef.current) return;
      if (mood === 'happy') {
        gsap.to(sunGroupRef.current, {
          y: -6,
          scale: 1.04,
          duration: 0.45,
          ease: 'power3.out',
          transformOrigin: 'center center',
        });
        gsap.to(raysRef.current, {
          scale: 1.08,
          opacity: 1,
          duration: 0.45,
          ease: 'power3.out',
          transformOrigin: 'center center',
        });
      } else {
        gsap.to(sunGroupRef.current, {
          y: 6,
          scale: 0.96,
          duration: 0.55,
          ease: 'power3.out',
          transformOrigin: 'center center',
        });
        gsap.to(raysRef.current, {
          scale: 0.88,
          opacity: 0.55,
          duration: 0.55,
          ease: 'power3.out',
          transformOrigin: 'center center',
        });
      }
    },
    { scope: sectionRef, dependencies: [mood] }
  );

  const handlePointerEnter = (e) => {
    if (e.pointerType !== 'mouse') return;
    setCursorInside(true);
  };

  const handlePointerLeave = () => {
    setCursorInside(false);
    isCursorMovingRef.current = false;
    quickPupilX.current?.(0);
    quickPupilY.current?.(0);
    quickCursorRot.current?.(0);
    syncMood();
  };

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    // Move Solaris Logo Pointer smoothly
    quickCursorX.current?.(relX);
    quickCursorY.current?.(relY);

    const dx = e.clientX - lastMouseX.current;
    lastMouseX.current = e.clientX;
    quickCursorRot.current?.(Math.max(-10, Math.min(10, dx * 0.6)));

    // Track sun eye pupils toward mouse
    const normX = (relX / rect.width - 0.5) * 2;
    const normY = (relY / rect.height - 0.5) * 2;
    quickPupilX.current?.(normX * 4.5);
    quickPupilY.current?.(normY * 3);

    // Cursor is moving -> wake sun; cursor stops -> sun turns sad
    isCursorMovingRef.current = true;
    setMood('happy');
    clearTimeout(cursorTimerRef.current);
    cursorTimerRef.current = setTimeout(() => {
      isCursorMovingRef.current = false;
      quickCursorRot.current?.(0);
      syncMood();
    }, 650);
  };

  const handleTapSun = () => {
    isScrollingRef.current = true;
    setMood('happy');
    clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      isScrollingRef.current = false;
      syncMood();
    }, 1200);
  };

  const isHappy = mood === 'happy';

  return (
    <section
      id="horizon-play"
      ref={sectionRef}
      aria-labelledby="heading-horizon-play"
      className="bg-sand py-12 lg:py-16 border-y border-hairline"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 lg:mb-8">
          <div className="max-w-2xl">
            <p className="font-script text-xl text-sea-blue-ink mb-1">
              Follow the Solaris sun
            </p>
            <h2
              id="heading-horizon-play"
              className="text-2xl sm:text-3xl lg:text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink-navy"
            >
              Keep moving toward the next horizon
            </h2>
            <p className="mt-2 text-base text-ink-secondary leading-relaxed">
              Move your cursor inside the horizon stage to carry the Solaris logo pointer, or scroll the page to cheer up the sun.
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2 self-start md:self-auto rounded-[8px] border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
              isHappy
                ? 'border-sun-gold bg-sun-gold-tint text-ink-navy'
                : 'border-hairline bg-white text-ink-secondary'
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                isHappy ? 'bg-sun-gold' : 'bg-sea-blue-ink'
              }`}
            />
            <span>
              {isHappy
                ? 'Sun mood: Happy (scrolling or moving)'
                : 'Sun mood: Sad (cursor stopped — scroll or move)'}
            </span>
          </div>
        </div>

        {/* Interactive Stage */}
        <div
          ref={stageRef}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onPointerMove={handlePointerMove}
          className={`relative rounded-[8px] border border-hairline bg-cream-gradient overflow-hidden p-6 sm:p-10 lg:p-12 shadow-subtle ${
            cursorInside ? 'lg:cursor-none' : ''
          }`}
        >
          {/* Custom Solaris Logo Mouse Pointer */}
          <div
            ref={cursorRef}
            aria-hidden="true"
            className={`hidden lg:flex pointer-events-none absolute left-0 top-0 z-40 -translate-x-2 -translate-y-2 items-start gap-1 transition-opacity duration-200 ${
              cursorInside ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-ink-navy text-sun-gold shadow-subtle">
              <MousePointer2 className="h-3 w-3" strokeWidth={2} />
            </span>
            <div className="rounded-[8px] border border-sea-blue/40 bg-white px-2.5 py-1 shadow-widget">
              <div className="w-[76px] h-[48px] overflow-hidden bg-white">
                <img
                  src={solarisLogo}
                  alt=""
                  className="h-full w-full object-cover object-[50%_35%]"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Interactive Sun with Eyes & Mouth over Twin Waves */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center">
              <button
                type="button"
                onClick={handleTapSun}
                aria-label="Interactive Solaris sun character — scroll or move cursor to make it smile"
                className={`group relative flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sea-blue rounded-[8px] p-2 ${
                  cursorInside ? 'lg:cursor-none' : ''
                }`}
              >
                <svg
                  width="300"
                  height="210"
                  viewBox="0 0 300 210"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[260px] sm:w-[300px] h-auto overflow-visible"
                >
                  {/* Sunbeam rays */}
                  <g ref={raysRef}>
                    <line x1="150" y1="8" x2="150" y2="24" stroke="#FAB91C" strokeWidth="4" strokeLinecap="round" />
                    <line x1="110" y1="16" x2="119" y2="30" stroke="#FAB91C" strokeWidth="4" strokeLinecap="round" />
                    <line x1="190" y1="16" x2="181" y2="30" stroke="#FAB91C" strokeWidth="4" strokeLinecap="round" />
                    <line x1="78" y1="38" x2="91" y2="49" stroke="#FAB91C" strokeWidth="4" strokeLinecap="round" />
                    <line x1="222" y1="38" x2="209" y2="49" stroke="#FAB91C" strokeWidth="4" strokeLinecap="round" />
                    <line x1="58" y1="71" x2="74" y2="77" stroke="#FAB91C" strokeWidth="4" strokeLinecap="round" />
                    <line x1="242" y1="71" x2="226" y2="77" stroke="#FAB91C" strokeWidth="4" strokeLinecap="round" />
                    <line x1="52" y1="108" x2="68" y2="108" stroke="#FAB91C" strokeWidth="4" strokeLinecap="round" />
                    <line x1="248" y1="108" x2="232" y2="108" stroke="#FAB91C" strokeWidth="4" strokeLinecap="round" />
                  </g>

                  {/* Rising sun character */}
                  <g ref={sunGroupRef}>
                    <circle cx="150" cy="108" r="62" fill="#FAB91C" />

                    {/* Soft sunlit cheeks when happy */}
                    <circle
                      cx="114"
                      cy="115"
                      r="7"
                      fill="#E5890E"
                      opacity={isHappy ? 0.35 : 0}
                      style={{ transition: 'opacity 300ms ease' }}
                    />
                    <circle
                      cx="186"
                      cy="115"
                      r="7"
                      fill="#E5890E"
                      opacity={isHappy ? 0.35 : 0}
                      style={{ transition: 'opacity 300ms ease' }}
                    />

                    {/* Eyebrows react to mood */}
                    <path
                      d={isHappy ? 'M118 82 Q128 76 138 82' : 'M118 85 Q128 80 138 77'}
                      stroke="#0F2A43"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                      style={{ transition: 'd 300ms ease' }}
                    />
                    <path
                      d={isHappy ? 'M162 82 Q172 76 182 82' : 'M162 77 Q172 80 182 85'}
                      stroke="#0F2A43"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                      style={{ transition: 'd 300ms ease' }}
                    />

                    {/* Eyes (white sclera + tracking pupils) */}
                    <ellipse cx="128" cy="96" rx="8.5" ry={isHappy ? 9.5 : 7} fill="#FFFFFF" />
                    <ellipse cx="172" cy="96" rx="8.5" ry={isHappy ? 9.5 : 7} fill="#FFFFFF" />

                    <g ref={pupilsRef}>
                      <circle cx="128" cy="96" r="4.5" fill="#0F2A43" />
                      <circle cx="172" cy="96" r="4.5" fill="#0F2A43" />
                      <circle cx="129.5" cy="94" r="1.5" fill="#FFFFFF" />
                      <circle cx="173.5" cy="94" r="1.5" fill="#FFFFFF" />
                    </g>

                    {/* Mouth: Happy wide smile vs Sad downturn */}
                    <path
                      d={isHappy ? 'M128 118 Q150 140 172 118' : 'M131 130 Q150 116 169 130'}
                      stroke="#0F2A43"
                      strokeWidth="3.8"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </g>

                  {/* Horizon mask cover so sun sits behind the twin ocean waves */}
                  <rect x="16" y="146" width="268" height="58" fill="#FFFDF7" opacity="0.92" />

                  {/* Twin Solaris ocean waves */}
                  <path
                    ref={waveTopRef}
                    d="M22 154 C 66 138, 114 148, 152 156 C 194 166, 236 162, 278 143"
                    stroke="#2B79BA"
                    strokeWidth="7"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    ref={waveBottomRef}
                    d="M42 174 C 82 160, 124 168, 160 176 C 198 184, 238 180, 266 166"
                    stroke="#4BA3D6"
                    strokeWidth="6"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </button>
              <p className="mt-1 text-xs text-ink-muted">
                {isHappy
                  ? 'Bright skies ahead — keep scrolling'
                  : 'Cursor paused — scroll or glide the logo to wake the sun'}
              </p>
            </div>

            {/* Right: Interactive quick-jump destination stamps & CTA */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-[4px] bg-mist px-3 py-1 text-xs font-medium text-sea-blue-ink">
                <Sun className="h-4 w-4" strokeWidth={1.5} />
                <span>Interactive route shortcuts</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-ink-navy leading-snug">
                Pick a coastal or alpine direction to start exploring
              </h3>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Every Solaris trip includes small-group pacing, local guides, 3–5 star hotel options, and optional flight and rail passes.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {QUICK_ROUTES.map((item) => (
                  <Link
                    key={item.region}
                    to={`/tours?region=${encodeURIComponent(item.region)}`}
                    className="group flex min-h-[48px] items-center justify-between rounded-[8px] border border-hairline bg-white px-4 py-3 text-sm font-medium text-ink-navy hover:border-sea-blue hover:bg-mist transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Compass className="h-4 w-4 text-sea-blue-ink" strokeWidth={1.5} />
                      <span>{item.label}</span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-ink-muted group-hover:text-sea-blue-ink transition-transform group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </Link>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/tours"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-sun-gold px-5 py-2.5 text-sm font-medium text-ink-navy hover:bg-sun-gold-hover transition-colors"
                >
                  <span>Explore all 8 tours</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <button
                  type="button"
                  onClick={() => onOpenEnquire({})}
                  className="inline-flex min-h-[44px] items-center rounded-[8px] border border-hairline bg-white px-5 py-2.5 text-sm font-medium text-ink-navy hover:bg-mist transition-colors"
                >
                  Ask a trip planner
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
