import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Compass, MapPin, Utensils } from 'lucide-react';
import { ITINERARY_STEPS } from '../../data/itinerary';
import { gsap, useGSAP } from '../../lib/gsap';
import { useMotion } from '../../hooks/useMotion';
import SectionHeader from '../ui/SectionHeader';
import LazyImage from '../ui/LazyImage';
import Button from '../ui/Button';

export default function PlanYourTrip({ onOpenEnquire }) {
  const sectionRef = useRef(null);
  const threadWrapRef = useRef(null);
  const desktopThreadRef = useRef(null);
  const mobileThreadRef = useRef(null);
  const { reducedMotion } = useMotion();

  useGSAP(
    () => {
      const cards = threadWrapRef.current?.querySelectorAll('.thread-card') || [];
      const nodes = threadWrapRef.current?.querySelectorAll('.thread-node') || [];

      if (reducedMotion) {
        gsap.set(cards, { clearProps: 'transform,opacity' });
        gsap.set(nodes, { clearProps: 'transform,backgroundColor' });
        if (desktopThreadRef.current) {
          gsap.set(desktopThreadRef.current, { clearProps: 'strokeDasharray,strokeDashoffset' });
        }
        if (mobileThreadRef.current) {
          gsap.set(mobileThreadRef.current, { clearProps: 'strokeDasharray,strokeDashoffset' });
        }
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const path = desktopThreadRef.current;
        if (path) {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: threadWrapRef.current,
              start: 'top 74%',
              end: 'bottom 58%',
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          });
        }

        cards.forEach((card, idx) => {
          const fromX = idx % 2 === 0 ? -28 : 28;
          gsap.fromTo(
            card,
            { x: fromX, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                once: true,
              },
            }
          );
        });

        nodes.forEach((node) => {
          gsap.fromTo(
            node,
            { scale: 0.75, backgroundColor: '#FFFFFF', color: '#21649C' },
            {
              scale: 1,
              backgroundColor: '#FAB91C',
              color: '#0F2A43',
              duration: 0.45,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: node,
                start: 'top 76%',
                once: true,
              },
            }
          );
        });
      });

      mm.add('(max-width: 1023px)', () => {
        const path = mobileThreadRef.current;
        if (path) {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: threadWrapRef.current,
              start: 'top 78%',
              end: 'bottom 64%',
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          });
        }

        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { x: 20, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 84%',
                once: true,
              },
            }
          );
        });

        nodes.forEach((node) => {
          gsap.fromTo(
            node,
            { scale: 0.8, backgroundColor: '#FFFFFF', color: '#21649C' },
            {
              scale: 1,
              backgroundColor: '#FAB91C',
              color: '#0F2A43',
              duration: 0.4,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: node,
                start: 'top 82%',
                once: true,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      id="plan-trip"
      aria-labelledby="heading-plan-trip"
      ref={sectionRef}
      className="bg-cream-gradient py-12 lg:py-16 border-y border-hairline overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="heading-plan-trip"
          kicker="Tailor-made planning"
          useScriptKicker
          title="How a custom Solaris itinerary comes together"
          subtitle="Follow the planning thread from your first trip brief to daily walking maps, hotel tiers, and local 24/7 support"
          action={
            <Link
              to="/plan-a-trip"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-hairline bg-white px-4 py-2 text-sm font-medium text-ink-navy hover:bg-mist transition-colors"
            >
              <span>Open trip planner</span>
              <ArrowRight className="h-4 w-4 text-sea-blue-ink" strokeWidth={1.5} />
            </Link>
          }
        />

        <div ref={threadWrapRef} className="relative">
          {/* Desktop winding vertical SVG thread down center */}
          <svg
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-24 h-[calc(100%-32px)]"
            viewBox="0 0 96 1000"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M48 0 C 82 140, 14 260, 48 360 C 82 470, 14 600, 48 720 C 78 830, 22 920, 48 1000"
              stroke="#2B79BA"
              strokeOpacity="0.16"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            <path
              ref={desktopThreadRef}
              d="M48 0 C 82 140, 14 260, 48 360 C 82 470, 14 600, 48 720 C 78 830, 22 920, 48 1000"
              stroke="#2B79BA"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          {/* Mobile vertical SVG thread along left rail */}
          <svg
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute left-4 top-4 bottom-4 w-6 h-[calc(100%-32px)]"
            viewBox="0 0 24 1000"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M12 0 L12 1000"
              stroke="#2B79BA"
              strokeOpacity="0.18"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            <path
              ref={mobileThreadRef}
              d="M12 0 L12 1000"
              stroke="#2B79BA"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          {/* 4 milestone stages along the thread */}
          <ol className="relative space-y-8 lg:space-y-12">
            {ITINERARY_STEPS.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <li
                  key={step.id}
                  className="relative pl-12 lg:pl-0 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8"
                >
                  {/* Milestone node */}
                  <span
                    className="thread-node absolute left-2 top-5 lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-sea-blue bg-sun-gold text-xs font-semibold text-ink-navy tabular-nums shadow-subtle"
                  >
                    {step.stepNumber}
                  </span>

                  {/* Card positioned alternating left / right on desktop */}
                  <div
                    className={`thread-card rounded-[8px] border border-hairline bg-white overflow-hidden shadow-subtle lg:col-span-5 ${
                      isLeft ? 'lg:col-start-1' : 'lg:col-start-8'
                    }`}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12">
                      <div className="sm:col-span-5">
                        <LazyImage
                          src={step.image}
                          alt={step.alt}
                          placeholderColor={step.placeholderColor}
                          aspectClass="aspect-[16/10] sm:aspect-auto sm:h-full"
                        />
                      </div>
                      <div className="sm:col-span-7 p-4 sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-[4px] bg-sun-gold-tint px-2 py-0.5 text-xs font-medium text-ink-navy tabular-nums">
                            {step.dayLabel}
                          </span>
                          <span className="text-xs text-ink-muted tabular-nums">
                            Stage {step.stepNumber}
                          </span>
                        </div>

                        <h3 className="mt-2.5 text-lg font-medium text-ink-navy leading-snug">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
                          {step.summary}
                        </p>

                        <div className="mt-3 pt-3 border-t border-hairline space-y-1.5 text-xs text-ink-secondary">
                          <p className="flex items-center gap-2 tabular-nums">
                            <Compass className="h-4 w-4 shrink-0 text-sea-blue-ink" strokeWidth={1.5} />
                            <span>{step.distance}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 shrink-0 text-sea-blue-ink" strokeWidth={1.5} />
                            <span>{step.stay}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <Utensils className="h-4 w-4 shrink-0 text-sea-blue-ink" strokeWidth={1.5} />
                            <span>{step.meals}</span>
                          </p>
                        </div>

                        <ul className="mt-3 pt-3 border-t border-hairline space-y-1">
                          {step.highlights.slice(0, 2).map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-ink-navy"
                            >
                              <Check className="h-3.5 w-3.5 shrink-0 text-pine mt-0.5" strokeWidth={1.5} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Opposite side subtle stage caption on desktop */}
                  <div
                    className={`hidden lg:flex flex-col justify-center lg:col-span-5 ${
                      isLeft
                        ? 'lg:col-start-8 text-left pl-4'
                        : 'lg:col-start-1 lg:row-start-1 text-right pr-4'
                    }`}
                  >
                    <p className="text-xs font-medium text-sea-blue-ink">
                      Step {step.stepNumber} · {step.routeTitle}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted max-w-sm leading-relaxed self-start lg:self-auto">
                      {step.highlights[2] || step.summary}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="primary"
              onClick={() => onOpenEnquire({ destination: 'Amalfi Coast' })}
            >
              Start a custom draft
            </Button>
            <Link
              to="/plan-a-trip"
              className="inline-flex min-h-[44px] items-center rounded-[8px] border border-hairline bg-white px-5 py-2.5 text-sm font-medium text-ink-navy hover:bg-mist transition-colors"
            >
              Build itinerary online
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
