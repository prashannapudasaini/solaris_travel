import { useRef } from 'react';
import { Star } from 'lucide-react';
import { FEATURED_REVIEW, SHORT_REVIEWS } from '../../data/reviews';
import { gsap, useGSAP } from '../../lib/gsap';
import { useMotion } from '../../hooks/useMotion';
import SectionHeader from '../ui/SectionHeader';
import LazyImage from '../ui/LazyImage';

export default function Reviews() {
  const sectionRef = useRef(null);
  const driftWrapRef = useRef(null);
  const driftRowRef = useRef(null);
  const { reducedMotion } = useMotion();

  const quoteWords = FEATURED_REVIEW.quote.split(' ');

  useGSAP(
    () => {
      const words = sectionRef.current.querySelectorAll('.quote-word');

      if (reducedMotion) {
        gsap.set(words, { opacity: 1, y: 0 });
        if (driftRowRef.current) gsap.set(driftRowRef.current, { x: 0 });
        return;
      }

      gsap.fromTo(
        words,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.025,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        if (!driftRowRef.current || !driftWrapRef.current) return;
        gsap.fromTo(
          driftRowRef.current,
          { x: 32 },
          {
            x: -120,
            ease: 'none',
            scrollTrigger: {
              trigger: driftWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section id="reviews" ref={sectionRef} className="bg-white py-12 lg:py-16 overflow-x-clip">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Traveller notes"
          title="Notes from recent departures"
          subtitle="Verified feedback collected after guests return home"
        />

        {/* Featured review */}
        <div className="rounded-[8px] border border-hairline bg-sand p-6 sm:p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-3 lg:col-span-2">
              <LazyImage
                src={FEATURED_REVIEW.portrait}
                alt={FEATURED_REVIEW.portraitAlt}
                placeholderColor={FEATURED_REVIEW.placeholderColor}
                aspectClass="aspect-square"
                className="rounded-[8px] max-w-[140px] md:max-w-full"
              />
            </div>

            <div className="md:col-span-9 lg:col-span-10">
              <div className="flex items-center gap-1 mb-3" aria-label="Rated 5.0 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 text-sun-gold fill-sun-gold"
                    strokeWidth={1.5}
                  />
                ))}
                <span className="ml-2 text-xs font-medium text-ink-muted tabular-nums">
                  {FEATURED_REVIEW.rating.toFixed(1)} · {FEATURED_REVIEW.source} · {FEATURED_REVIEW.date}
                </span>
              </div>

              <blockquote className="text-lg sm:text-2xl font-medium text-ink-navy leading-snug">
                “
                {quoteWords.map((word, idx) => (
                  <span key={`${word}-${idx}`} className="quote-word inline-block">
                    {word}
                    {idx < quoteWords.length - 1 ? '\u00A0' : ''}
                  </span>
                ))}
                ”
              </blockquote>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span className="font-semibold text-ink-navy">{FEATURED_REVIEW.author}</span>
                <span className="text-ink-muted">{FEATURED_REVIEW.location}</span>
                <span className="text-sea-blue-ink font-medium">{FEATURED_REVIEW.tripName}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling / drifting row of shorter reviews */}
        <div ref={driftWrapRef} className="overflow-x-auto no-scrollbar lg:overflow-visible">
          <div ref={driftRowRef} className="flex gap-4 lg:gap-5 w-max">
            {SHORT_REVIEWS.map((rev) => (
              <article
                key={rev.id}
                className="w-[290px] sm:w-[320px] shrink-0 rounded-[8px] border border-hairline bg-white p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-ink-muted mb-3">
                    <span>{rev.source}</span>
                    <span className="tabular-nums">{rev.date}</span>
                  </div>
                  <p className="text-sm text-ink-navy leading-relaxed">“{rev.quote}”</p>
                </div>
                <div className="mt-4 pt-3 border-t border-hairline flex items-center justify-between gap-2 text-xs">
                  <div>
                    <p className="font-semibold text-ink-navy">{rev.author}</p>
                    <p className="text-ink-muted">{rev.trip}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-medium text-ink-navy tabular-nums">
                    <Star className="h-3.5 w-3.5 text-sun-gold fill-sun-gold" strokeWidth={1.5} />
                    {rev.rating.toFixed(1)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
