import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
  Star,
  Users,
  X,
} from 'lucide-react';
import { TOURS } from '../../data/tours';
import { useCurrency } from '../../hooks/useCurrency';
import { gsap, useGSAP } from '../../lib/gsap';
import LazyImage from '../ui/LazyImage';

const QUICK_STYLES = [
  'All',
  'Adventure',
  'Culture and heritage',
  'Beach and islands',
  'Family',
  'Honeymoon',
];

const EDITORIAL_STATEMENT =
  'Small-group holidays with local guides, unhurried routes, and clear per-person pricing.';

const PROMISES = [
  {
    id: 'cap',
    Icon: Users,
    text: 'Groups capped at 14 guests so coastal inns, trails, and family tables stay personal.',
  },
  {
    id: 'luggage',
    Icon: Briefcase,
    text: 'Main luggage moved inn to inn each morning while you walk or cycle light.',
  },
  {
    id: 'pricing',
    Icon: ShieldCheck,
    text: 'Transparent per-person fares with 3–5 star hotels and 30-day free cancellation.',
  },
];

export default function FeaturedTours({ activeFilter, onClearFilter }) {
  const sectionRef = useRef(null);
  const cloudEdgeRef = useRef(null);
  const editorialRef = useRef(null);
  const trackRef = useRef(null);
  const [quickStyle, setQuickStyle] = useState('All');
  const [scrollProgress, setScrollProgress] = useState(0);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, velocity: 0, lastX: 0 });
  const { formatPrice } = useCurrency();

  const words = EDITORIAL_STATEMENT.split(' ');

  const filteredTours = TOURS.filter((tour) => {
    if (quickStyle !== 'All' && tour.style !== quickStyle) return false;
    if (!activeFilter) return true;
    const matchRegion =
      !activeFilter.region || activeFilter.region === 'All' || tour.region === activeFilter.region;
    const matchStyle =
      !activeFilter.style || activeFilter.style === 'All' || tour.style === activeFilter.style;
    const matchType =
      !activeFilter.tripType ||
      activeFilter.tripType === 'All' ||
      activeFilter.tripType === 'Tours' ||
      tour.tripType === activeFilter.tripType;
    return matchRegion && matchStyle && matchType;
  });

  const displayTours = filteredTours.length > 0 ? filteredTours : TOURS;
  const noExactMatches = (activeFilter || quickStyle !== 'All') && filteredTours.length === 0;

  // Scroll-activated cloud edge along top rim + editorial word-by-word illumination
  useGSAP(
    () => {
      if (cloudEdgeRef.current) {
        gsap.fromTo(
          cloudEdgeRef.current,
          { scaleY: 0.01, opacity: 0 },
          {
            scaleY: 1,
            opacity: 1,
            ease: 'none',
            transformOrigin: 'bottom center',
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 98%',
              end: 'top 72%',
              scrub: 0.3,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (editorialRef.current) {
        const badgeEls = editorialRef.current.querySelectorAll('.ed-head');
        const revealWords = editorialRef.current.querySelectorAll('.reveal-word');
        const promiseItems = editorialRef.current.querySelectorAll('.promise-item');

        const edTl = gsap.timeline({
          scrollTrigger: {
            trigger: editorialRef.current,
            start: 'top 86%',
            end: 'top 24%',
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });

        edTl
          .fromTo(
            badgeEls,
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.06, duration: 0.28, ease: 'power2.out', force3D: true },
            0
          )
          .fromTo(
            revealWords,
            { opacity: 0.14, y: 14 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.04,
              duration: 0.45,
              ease: 'power2.out',
              force3D: true,
            },
            0.12
          )
          .fromTo(
            promiseItems,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.12,
              duration: 0.35,
              ease: 'power2.out',
              force3D: true,
            },
            0.55
          );
      }
    },
    { scope: sectionRef }
  );

  const updateProgress = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setScrollProgress(1);
      return;
    }
    setScrollProgress(Math.min(1, Math.max(0, el.scrollLeft / max)));
  };

  useEffect(() => {
    updateProgress();
    window.addEventListener('resize', updateProgress);
    return () => window.removeEventListener('resize', updateProgress);
  }, [displayTours.length]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 360, behavior: 'smooth' });
  };

  const onPointerDown = (e) => {
    if (e.target.closest('a, button') || e.pointerType === 'touch') return;
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      velocity: 0,
      lastX: e.clientX,
    };
    el.classList.add('cursor-grabbing');
  };

  const onPointerMove = (e) => {
    if (!dragState.current.active) return;
    const el = trackRef.current;
    const dx = e.clientX - dragState.current.startX;
    dragState.current.velocity = e.clientX - dragState.current.lastX;
    dragState.current.lastX = e.clientX;
    el.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const onPointerUp = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    const el = trackRef.current;
    if (!el) return;
    el.classList.remove('cursor-grabbing');
    const inertia = -dragState.current.velocity * 8;
    if (Math.abs(inertia) > 8) {
      el.scrollBy({ left: inertia, behavior: 'smooth' });
    }
  };

  const hasFilter =
    activeFilter &&
    ((activeFilter.region && activeFilter.region !== 'All') ||
      (activeFilter.style && activeFilter.style !== 'All') ||
      (activeFilter.tripType && activeFilter.tripType !== 'Tours'));

  return (
    <section
      id="tours"
      aria-labelledby="heading-tours"
      ref={sectionRef}
      className="relative z-20 bg-cream-gradient pt-12 pb-14 lg:pt-16 lg:pb-16"
    >
      {/* Scroll-activated organic cumulus cloud bank along the top rim of the overlapping sheet */}
      <div
        ref={cloudEdgeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-[132px] sm:-top-[184px] h-[134px] sm:h-[186px] z-0 origin-bottom"
      >
        <svg
          className="block h-full w-full"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <filter id="tours-cloud-wisp" x="-5%" y="-25%" width="110%" height="150%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
            <filter id="tours-cloud-soft" x="-5%" y="-20%" width="110%" height="140%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          {/* Back wisp layer */}
          <g fill="#FFFFFF" fillOpacity="0.52" filter="url(#tours-cloud-wisp)">
            <ellipse cx="60" cy="142" rx="140" ry="74" />
            <ellipse cx="240" cy="134" rx="120" ry="86" />
            <ellipse cx="440" cy="146" rx="155" ry="70" />
            <ellipse cx="640" cy="128" rx="135" ry="82" />
            <ellipse cx="835" cy="144" rx="145" ry="72" />
            <ellipse cx="1040" cy="132" rx="130" ry="84" />
            <ellipse cx="1240" cy="142" rx="150" ry="76" />
            <ellipse cx="1410" cy="138" rx="125" ry="78" />
            <rect x="-20" y="140" width="1480" height="80" />
          </g>

          {/* Mid puff layer */}
          <g fill="#FFFFFF" fillOpacity="0.82" filter="url(#tours-cloud-soft)">
            <ellipse cx="10" cy="154" rx="115" ry="64" />
            <ellipse cx="155" cy="144" rx="108" ry="76" />
            <ellipse cx="330" cy="152" rx="132" ry="66" />
            <ellipse cx="520" cy="140" rx="124" ry="74" />
            <ellipse cx="735" cy="150" rx="138" ry="68" />
            <ellipse cx="930" cy="138" rx="122" ry="72" />
            <ellipse cx="1135" cy="148" rx="140" ry="66" />
            <ellipse cx="1330" cy="142" rx="126" ry="72" />
            <ellipse cx="1465" cy="152" rx="105" ry="62" />
            <rect x="-20" y="155" width="1480" height="65" />
          </g>

          {/* Front solid cloud crest cleanly matching #tours #FFFFFF top */}
          <g fill="#FFFFFF">
            <ellipse cx="35" cy="166" rx="105" ry="56" />
            <ellipse cx="150" cy="156" rx="88" ry="66" />
            <ellipse cx="265" cy="168" rx="96" ry="54" />
            <ellipse cx="385" cy="150" rx="108" ry="72" />
            <ellipse cx="515" cy="164" rx="92" ry="56" />
            <ellipse cx="635" cy="152" rx="112" ry="68" />
            <ellipse cx="770" cy="168" rx="98" ry="52" />
            <ellipse cx="890" cy="148" rx="106" ry="70" />
            <ellipse cx="1015" cy="164" rx="90" ry="58" />
            <ellipse cx="1145" cy="154" rx="114" ry="66" />
            <ellipse cx="1285" cy="168" rx="96" ry="54" />
            <ellipse cx="1405" cy="156" rx="105" ry="64" />
            <rect x="0" y="168" width="1440" height="52" />
          </g>
        </svg>
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Lifepath-inspired centered editorial opening */}
        <div ref={editorialRef} className="flex flex-col items-center text-center">
          <span className="ed-head flex h-12 w-9 items-center justify-center rounded-full border border-ink-navy/60 text-sm font-medium text-ink-navy tabular-nums">
            01
          </span>

          <p className="ed-head mt-4 text-sm font-medium text-sea-blue-ink">
            Featured guided tours
          </p>

          <h2
            id="heading-tours"
            className="mt-4 max-w-4xl text-3xl sm:text-4xl lg:text-[48px] font-semibold leading-[1.12] tracking-[-0.02em] text-ink-navy"
          >
            {words.map((word, idx) => (
              <span key={`${word}-${idx}`} className="inline-block">
                <span className="reveal-word inline-block">
                  {word}
                  {idx < words.length - 1 ? '\u00A0' : ''}
                </span>
              </span>
            ))}
          </h2>

          {/* 3-column horizontal promise strip */}
          <ul className="mt-10 lg:mt-12 grid w-full max-w-5xl grid-cols-1 gap-6 text-left md:grid-cols-3 md:gap-8">
            {PROMISES.map(({ id, Icon, text }) => (
              <li key={id} className="promise-item flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-navy text-sun-gold"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <p className="text-sm font-medium leading-snug text-ink-navy">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Fast sliding carousel toolbar */}
        <div className="mt-12 lg:mt-14 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Quick filter tours by style"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
          >
            {QUICK_STYLES.map((st) => {
              const active = quickStyle === st;
              return (
                <button
                  key={st}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setQuickStyle(st)}
                  className={`min-h-[40px] shrink-0 rounded-[8px] border px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                    active
                      ? 'bg-ink-navy border-ink-navy text-white'
                      : 'bg-white border-hairline text-ink-secondary hover:bg-mist hover:text-ink-navy'
                  }`}
                >
                  {st === 'All' ? 'All departures' : st}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
            <Link
              to="/tours"
              className="inline-flex min-h-[44px] items-center rounded-[8px] border border-hairline bg-white px-4 py-2 text-sm font-medium text-ink-navy hover:bg-mist transition-colors"
            >
              All tours
            </Link>
            <button
              type="button"
              aria-label="Scroll tours left"
              onClick={() => scrollByCard(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-hairline bg-white text-ink-navy hover:bg-mist transition-colors"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Scroll tours right"
              onClick={() => scrollByCard(1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-hairline bg-white text-ink-navy hover:bg-mist transition-colors"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {(hasFilter || noExactMatches) && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-hairline bg-white px-4 py-3 text-sm">
            <div className="flex flex-wrap items-center gap-2 text-ink-secondary">
              <span>
                {noExactMatches
                  ? 'No exact match for that filter — showing all 8 departures'
                  : `Showing ${displayTours.length} matching ${
                      displayTours.length === 1 ? 'tour' : 'tours'
                    }`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setQuickStyle('All');
                onClearFilter();
              }}
              className="inline-flex items-center gap-1 text-sm font-medium text-sea-blue-ink hover:text-ink-navy"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
              <span>Reset filter</span>
            </button>
          </div>
        )}

        {/* Simple, fast sliding carousel */}
        <div
          ref={trackRef}
          onScroll={updateProgress}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          className="no-scrollbar flex gap-4 lg:gap-6 overflow-x-auto scroll-smooth pb-4 cursor-grab select-none snap-x snap-mandatory"
        >
          {displayTours.map((tour) => (
            <article
              key={tour.id}
              className="group shrink-0 w-[84vw] max-w-[336px] lg:w-[344px] lg:max-w-none snap-start flex flex-col justify-between rounded-[8px] border border-hairline bg-white overflow-hidden transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-sea-blue/45"
            >
              <div>
                <Link to={`/tours/${tour.slug}`} className="block relative">
                  <LazyImage
                    src={tour.image}
                    alt={tour.alt}
                    placeholderColor={tour.placeholderColor}
                    aspectClass="aspect-[16/10]"
                    imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  {tour.freeCancellation && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-[4px] bg-pine-tint px-2 py-1 text-xs font-medium text-pine border border-pine/20">
                      <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
                      <span>Free cancellation</span>
                    </span>
                  )}
                </Link>

                <div className="p-4 sm:p-5">
                  <p className="text-xs font-medium text-sea-blue-ink">{tour.location}</p>
                  <h3 className="mt-1 text-lg font-medium text-ink-navy leading-snug">
                    <Link
                      to={`/tours/${tour.slug}`}
                      className="hover:text-sea-blue-ink transition-colors"
                    >
                      {tour.title}
                    </Link>
                  </h3>

                  <div className="mt-3 flex items-center gap-4 text-xs text-ink-secondary tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                      {tour.durationDays} days
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                      {tour.groupSize}
                    </span>
                    <span className="inline-flex items-center gap-1 ml-auto font-medium text-ink-navy">
                      <Star className="h-4 w-4 text-sun-gold fill-sun-gold" strokeWidth={1.5} />
                      {tour.rating.toFixed(1)}
                      <span className="text-ink-muted font-normal">({tour.reviewCount})</span>
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {tour.highlights.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[4px] bg-mist px-2 py-1 text-xs text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-hairline flex items-end justify-between gap-3">
                <div className="tabular-nums">
                  {tour.originalPriceUsd && (
                    <span className="block text-xs text-ink-muted line-through">
                      {formatPrice(tour.originalPriceUsd)}
                    </span>
                  )}
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-semibold text-ink-navy">
                      {formatPrice(tour.priceUsd)}
                    </span>
                    <span className="text-xs text-ink-muted">per person</span>
                  </div>
                </div>

                <Link
                  to={`/tours/${tour.slug}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-hairline bg-sand px-4 py-2 text-sm font-medium text-ink-navy hover:bg-sun-gold hover:border-sun-gold transition-colors"
                >
                  View tour
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Scroll-linked progress bar */}
        <div className="mt-3 flex items-center gap-4">
          <div className="h-1 flex-1 rounded-[4px] bg-ink-navy/10 overflow-hidden">
            <div
              className="h-full bg-sea-blue transition-transform duration-150 origin-left"
              style={{
                transform: `scaleX(${Math.max(0.15, scrollProgress)})`,
              }}
            />
          </div>
          <span className="text-xs text-ink-muted tabular-nums">
            {displayTours.length} {displayTours.length === 1 ? 'departure' : 'departures'}
          </span>
        </div>
      </div>
    </section>
  );
}
