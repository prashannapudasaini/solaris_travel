import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Footprints,
  HelpCircle,
  Image as ImageIcon,
  ListChecks,
  MapPin,
  Minus,
  Phone,
  Plane,
  Plus,
  Route,
  ShieldCheck,
  Star,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { HOTEL_TIERS, TOURS } from '../data/tours';
import { useCurrency } from '../hooks/useCurrency';
import { usePageMeta } from '../hooks/usePageMeta';
import LazyImage from '../components/ui/LazyImage';
import Button from '../components/ui/Button';

const SUB_TABS = [
  { id: 'overview', label: 'Overview', Icon: Compass },
  { id: 'media', label: 'Media', Icon: ImageIcon },
  { id: 'itinerary', label: 'Itinerary', Icon: Route },
  { id: 'includes', label: 'Includes', Icon: ListChecks },
  { id: 'faqs', label: 'FAQs', Icon: HelpCircle },
  { id: 'reviews', label: 'Reviews', Icon: Star },
];

export default function TripDetailPage({ onOpenEnquire }) {
  const { slug } = useParams();
  const tour = TOURS.find((t) => t.slug === slug) || TOURS[0];
  const { formatPrice } = useCurrency();

  usePageMeta(
    `${tour.title} | ${tour.durationDays}-Day Tour | Solaris Holidays`,
    `${tour.title} in ${tour.location}. ${tour.summary} Choose 3-star, 4-star, or 5-star hotels and optional flights with Solaris Holidays.`
  );

  const [activeTab, setActiveTab] = useState('overview');
  const [hotelTierId, setHotelTierId] = useState('3-star');
  const [includeTickets, setIncludeTickets] = useState(false);
  const [selectedDate, setSelectedDate] = useState(tour.departureDates[0]?.label || '');
  const [travellers, setTravellers] = useState(2);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [openDays, setOpenDays] = useState(() => new Set([1, 2]));
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Inline booking form state
  const [bookingStep, setBookingStep] = useState('configure'); // 'configure' | 'form' | 'confirmed'
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestNotes, setGuestNotes] = useState('');

  useEffect(() => {
    setSelectedDate(tour.departureDates[0]?.label || '');
    setActiveGalleryIdx(0);
    setOpenDays(new Set([1, 2]));
    setBookingStep('configure');
    setHotelTierId('3-star');
    setIncludeTickets(false);
  }, [tour]);

  const selectedTier = HOTEL_TIERS.find((h) => h.id === hotelTierId) || HOTEL_TIERS[0];
  const ticketCost = includeTickets ? tour.ticketAddonUsd : 0;
  const livePerPerson = tour.priceUsd + selectedTier.addUsd + ticketCost;
  const liveTotal = livePerPerson * travellers;

  const jumpToSection = (id) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const toggleDay = (dayNum) => {
    setOpenDays((prev) => {
      const next = new Set(prev);
      if (next.has(dayNum)) next.delete(dayNum);
      else next.add(dayNum);
      return next;
    });
  };

  const expandAllDays = () => {
    setOpenDays(new Set(tour.itineraryDays.map((d) => d.day)));
  };

  const collapseAllDays = () => {
    setOpenDays(new Set());
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingStep('confirmed');
  };

  const factCards = [
    { label: 'Duration', value: tour.facts.duration, Icon: Clock },
    { label: 'Region', value: tour.facts.regionLabel, Icon: MapPin },
    { label: 'Grade & terrain', value: tour.facts.grade, Icon: Compass },
    { label: 'Daily pace', value: tour.facts.dailyPace, Icon: Footprints },
    { label: 'Group size', value: tour.facts.groupSize, Icon: Users },
    { label: 'Start / finish', value: tour.facts.startFinish, Icon: Route },
    { label: 'Accommodation', value: `${selectedTier.label} (${selectedTier.subtitle})`, Icon: BedDouble },
    { label: 'Leadership ratio', value: tour.facts.guideRatio, Icon: UserCheck },
  ];

  const activePhoto = tour.gallery[activeGalleryIdx] || tour.gallery[0];

  return (
    <div className="bg-cream-gradient pb-20 lg:pb-16">
      {/* Compact Trip Hero Banner */}
      <div className="relative bg-ink-navy overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={tour.image}
            alt={tour.alt}
            width="1200"
            height="720"
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink-navy/95 via-ink-navy/65 to-ink-navy/40"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-sand/85 mb-4">
            <Link to="/" className="hover:text-sun-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-sand/60" strokeWidth={1.5} />
            <Link to="/tours" className="hover:text-sun-gold transition-colors">
              Tours
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-sand/60" strokeWidth={1.5} />
            <span className="text-white font-medium">{tour.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="rounded-[4px] bg-sun-gold px-2.5 py-1 text-xs font-medium text-ink-navy">
              {tour.region}
            </span>
            <span className="rounded-[4px] bg-white/15 px-2.5 py-1 text-xs font-medium text-white">
              {tour.style}
            </span>
            {tour.freeCancellation && (
              <span className="inline-flex items-center gap-1 rounded-[4px] bg-pine-tint px-2.5 py-1 text-xs font-medium text-pine">
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                Free cancellation
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1] tracking-[-0.02em] max-w-3xl">
            {tour.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-sand/95 tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-wave-sky" strokeWidth={1.5} />
              {tour.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-wave-sky" strokeWidth={1.5} />
              {tour.durationDays} days
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 text-sun-gold fill-sun-gold" strokeWidth={1.5} />
              {tour.rating.toFixed(1)} ({tour.reviewCount} verified reviews)
            </span>
          </div>
        </div>
      </div>

      {/* Reference-style Sticky Sub-Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-hairline shadow-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="hidden xl:block shrink-0 py-2.5 pr-4 border-r border-hairline">
            <p className="text-[11px] font-medium text-ink-muted">{tour.region}</p>
            <p className="text-sm font-semibold text-ink-navy truncate max-w-[200px]">
              {tour.title}
            </p>
          </div>

          <nav
            aria-label="Trip sections"
            className="no-scrollbar flex items-center gap-1 sm:gap-2 overflow-x-auto py-1"
          >
            {SUB_TABS.map(({ id, label, Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => jumpToSection(id)}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium border-b-2 transition-colors ${
                    isActive
                      ? 'border-sun-gold text-ink-navy'
                      : 'border-transparent text-ink-muted hover:text-ink-navy'
                  }`}
                >
                  <Icon className="h-4 w-4 text-sea-blue-ink" strokeWidth={1.5} />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0 py-2">
            <div className="text-right tabular-nums">
              <span className="block text-[11px] text-ink-muted">From</span>
              <span className="text-base font-semibold text-ink-navy">
                {formatPrice(livePerPerson)}
              </span>
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={() => jumpToSection('booking-card')}
              className="min-h-[40px]"
            >
              <Calendar className="h-4 w-4" strokeWidth={1.5} />
              <span>Check dates</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Main 2-Column Content + Right Booking Sidebar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 lg:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN (Description, Facts, Media, Day-by-Day Itinerary, Includes, FAQs, Reviews) */}
          <div className="lg:col-span-8 space-y-8">
            {/* 01: Overview, Seasons & Departure Dates */}
            <section
              id="overview"
              className="rounded-[8px] border border-hairline bg-white p-5 sm:p-8 shadow-subtle"
            >
              <p className="text-xs font-medium text-sea-blue-ink tabular-nums">
                01 · Overview, seasons and departure dates
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-ink-navy tracking-[-0.02em]">
                Inside the {tour.title}
              </h2>

              <div className="mt-4 pt-4 border-t border-hairline space-y-4 text-base text-ink-secondary leading-relaxed">
                {tour.overviewParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {/* 8-card Facts Grid matching reference */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {factCards.map(({ label, value, Icon }) => (
                  <div
                    key={label}
                    className="rounded-[8px] border border-hairline bg-sand/70 p-3.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-sea-blue-ink">
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                      <span>{label}</span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-ink-navy leading-snug">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Route Highlights */}
              <div className="mt-8 pt-6 border-t border-hairline">
                <h3 className="text-xl font-semibold text-ink-navy mb-4">
                  Route highlights
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tour.routeHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink-secondary leading-snug"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-pine mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Selectable 2027 Departure Dates */}
              <div className="mt-8 pt-6 border-t border-hairline">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-xl font-semibold text-ink-navy">
                    2027 departure dates
                  </h3>
                  <span className="text-xs text-ink-muted">
                    Best months: {tour.facts.bestSeasons}
                  </span>
                </div>
                <div className="space-y-2">
                  {tour.departureDates.map((dep) => {
                    const isPicked = selectedDate === dep.label;
                    return (
                      <button
                        key={dep.id}
                        type="button"
                        onClick={() => setSelectedDate(dep.label)}
                        className={`flex min-h-[52px] w-full flex-wrap items-center justify-between gap-3 rounded-[8px] border px-4 py-3 text-left transition-colors ${
                          isPicked
                            ? 'border-sea-blue bg-mist'
                            : 'border-hairline bg-sand/40 hover:bg-sand'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-medium text-ink-navy tabular-nums">
                            {dep.label}
                          </p>
                          <p className="text-xs text-ink-muted">{dep.status}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold text-ink-navy tabular-nums">
                            {formatPrice(livePerPerson)}
                          </span>
                          <span
                            className={`rounded-[4px] px-2.5 py-1 text-xs font-medium ${
                              isPicked
                                ? 'bg-sun-gold text-ink-navy'
                                : 'bg-white border border-hairline text-sea-blue-ink'
                            }`}
                          >
                            {isPicked ? 'Selected' : 'Select date'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 02: Media Gallery */}
            <section
              id="media"
              className="rounded-[8px] border border-hairline bg-white p-5 sm:p-8 shadow-subtle"
            >
              <p className="text-xs font-medium text-sea-blue-ink tabular-nums">
                02 · Route photography
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold text-ink-navy mb-4">
                Scenes along the trip
              </h2>

              <div className="overflow-hidden rounded-[8px] border border-hairline">
                <LazyImage
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  placeholderColor={tour.placeholderColor}
                  aspectClass="aspect-[16/9]"
                />
                <div className="bg-sand/70 px-4 py-2.5 text-xs sm:text-sm text-ink-secondary border-t border-hairline">
                  {activePhoto.caption}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-3">
                {tour.gallery.map((item, idx) => (
                  <button
                    key={item.caption}
                    type="button"
                    onClick={() => setActiveGalleryIdx(idx)}
                    className={`overflow-hidden rounded-[8px] border-2 transition-colors ${
                      idx === activeGalleryIdx
                        ? 'border-sun-gold'
                        : 'border-transparent opacity-80 hover:opacity-100'
                    }`}
                  >
                    <LazyImage
                      src={item.src}
                      alt={item.caption}
                      aspectClass="aspect-[16/10]"
                    />
                  </button>
                ))}
              </div>
            </section>

            {/* 03: Interactive Day-by-Day Itinerary */}
            <section
              id="itinerary"
              className="rounded-[8px] border border-hairline bg-white p-5 sm:p-8 shadow-subtle"
            >
              <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs font-medium text-sea-blue-ink tabular-nums">
                    03 · Day-by-day route plan
                  </p>
                  <h2 className="mt-1.5 text-2xl font-semibold text-ink-navy">
                    Full {tour.durationDays}-day itinerary
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={expandAllDays}
                    className="min-h-[36px] rounded-[8px] border border-hairline bg-sand px-3 py-1.5 text-xs font-medium text-ink-navy hover:bg-mist"
                  >
                    Expand all
                  </button>
                  <button
                    type="button"
                    onClick={collapseAllDays}
                    className="min-h-[36px] rounded-[8px] border border-hairline bg-white px-3 py-1.5 text-xs font-medium text-ink-secondary hover:bg-mist"
                  >
                    Collapse all
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {tour.itineraryDays.map((d) => {
                  const isOpen = openDays.has(d.day);
                  return (
                    <div
                      key={d.day}
                      className="rounded-[8px] border border-hairline bg-sand/40 overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleDay(d.day)}
                        className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left hover:bg-sand transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="inline-flex h-8 shrink-0 items-center justify-center rounded-[4px] bg-sun-gold px-2.5 text-xs font-semibold text-ink-navy tabular-nums">
                            Day {d.day}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm sm:text-base font-medium text-ink-navy truncate">
                              {d.title}
                            </p>
                            <p className="text-xs text-ink-muted truncate">{d.subtitle}</p>
                          </div>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-sea-blue-ink transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.5}
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-hairline bg-white px-4 py-4 space-y-3">
                          <div className="flex flex-wrap gap-3 text-xs text-ink-secondary">
                            <span className="rounded-[4px] bg-mist px-2.5 py-1 tabular-nums">
                              {d.distanceOrTravel}
                            </span>
                            <span className="rounded-[4px] bg-sand px-2.5 py-1">
                              Stay: {d.stay}
                            </span>
                            <span className="rounded-[4px] bg-sand px-2.5 py-1">
                              Meals: {d.meals}
                            </span>
                          </div>
                          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                            {d.description}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 04: Included & Not Included */}
            <section
              id="includes"
              className="rounded-[8px] border border-hairline bg-white p-5 sm:p-8 shadow-subtle"
            >
              <p className="text-xs font-medium text-sea-blue-ink tabular-nums">
                04 · Pricing breakdown and inclusions
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold text-ink-navy mb-5">
                What your trip includes
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-[8px] border border-pine/20 bg-pine-tint/40 p-5">
                  <h3 className="text-base font-semibold text-ink-navy mb-3">
                    Included in selected options
                  </h3>
                  <ul className="space-y-2.5 text-sm text-ink-secondary">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 shrink-0 text-pine mt-0.5" strokeWidth={1.5} />
                      <span>
                        Selected hotel level: <strong className="font-medium text-ink-navy">{selectedTier.label}</strong> ({selectedTier.subtitle})
                      </span>
                    </li>
                    {includeTickets && (
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 shrink-0 text-pine mt-0.5" strokeWidth={1.5} />
                        <span>
                          Ticket bundle active: <strong className="font-medium text-ink-navy">{tour.ticketAddonLabel}</strong>
                        </span>
                      </li>
                    )}
                    {tour.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check className="h-4 w-4 shrink-0 text-pine mt-0.5" strokeWidth={1.5} />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[8px] border border-hairline bg-sand/60 p-5">
                  <h3 className="text-base font-semibold text-ink-navy mb-3">
                    Not included
                  </h3>
                  <ul className="space-y-2.5 text-sm text-ink-secondary">
                    {tour.exclusions.map((exc) => (
                      <li key={exc} className="flex items-start gap-2">
                        <X className="h-4 w-4 shrink-0 text-ink-muted mt-0.5" strokeWidth={1.5} />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 05: Trip FAQs */}
            <section
              id="faqs"
              className="rounded-[8px] border border-hairline bg-white p-5 sm:p-8 shadow-subtle"
            >
              <p className="text-xs font-medium text-sea-blue-ink tabular-nums">
                05 · Route questions
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold text-ink-navy mb-4">
                Frequently asked questions
              </h2>
              <div className="space-y-2.5">
                {tour.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-[8px] border border-hairline bg-sand/40 overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="flex min-h-[52px] w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm sm:text-base font-medium text-ink-navy"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-sea-blue-ink transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.5}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-hairline bg-white px-4 py-3.5 text-sm text-ink-secondary leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 06: Trip Reviews */}
            <section
              id="reviews"
              className="rounded-[8px] border border-hairline bg-white p-5 sm:p-8 shadow-subtle"
            >
              <p className="text-xs font-medium text-sea-blue-ink tabular-nums">
                06 · Guest feedback
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold text-ink-navy mb-4">
                Traveller reviews for this route
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tour.reviews.map((rev) => (
                  <div
                    key={rev.author}
                    className="rounded-[8px] border border-hairline bg-sand/50 p-4"
                  >
                    <div className="flex items-center justify-between text-xs text-ink-muted mb-2">
                      <span className="font-medium text-ink-navy">{rev.author}</span>
                      <span className="tabular-nums">{rev.date} · {rev.rating.toFixed(1)} / 5</span>
                    </div>
                    <p className="text-sm text-ink-secondary leading-relaxed">“{rev.quote}”</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: Sticky Booking Card + Route Specialist */}
          <aside
            id="booking-card"
            className="lg:col-span-4 lg:sticky lg:top-20 self-start space-y-5"
          >
            <div className="rounded-[8px] border border-hairline bg-white overflow-hidden shadow-widget">
              {/* Top region/duration bar matching reference */}
              <div className="bg-ink-navy text-white px-5 py-3 flex items-center justify-between text-xs font-medium">
                <span>{tour.facts.regionLabel}</span>
                <span className="tabular-nums">{tour.durationDays} days</span>
              </div>

              <div className="p-5 space-y-5">
                {/* Live price block */}
                <div>
                  <p className="text-xs font-medium text-ink-muted">Transparent trip price</p>
                  <div className="mt-1 flex items-baseline gap-2 tabular-nums">
                    <span className="text-3xl font-semibold text-ink-navy">
                      {formatPrice(livePerPerson)}
                    </span>
                    <span className="text-sm text-ink-muted">per traveller</span>
                  </div>
                  {tour.originalPriceUsd && (
                    <p className="text-xs text-ink-muted line-through tabular-nums">
                      Was {formatPrice(tour.originalPriceUsd + selectedTier.addUsd + ticketCost)}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-ink-secondary tabular-nums">
                    Total for {travellers} {travellers === 1 ? 'traveller' : 'travellers'}:{' '}
                    <strong className="font-semibold text-ink-navy">{formatPrice(liveTotal)}</strong>
                  </p>
                </div>

                {/* Hotel Star Tier Selector (3-5 Star) */}
                <div>
                  <span className="block text-xs font-medium text-ink-navy mb-2">
                    Hotel comfort level (3–5 star)
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {HOTEL_TIERS.map((tier) => {
                      const active = hotelTierId === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setHotelTierId(tier.id)}
                          className={`min-h-[52px] rounded-[8px] border px-2 py-2 text-center transition-colors ${
                            active
                              ? 'border-sea-blue bg-mist text-ink-navy'
                              : 'border-hairline bg-sand/50 text-ink-secondary hover:bg-sand'
                          }`}
                        >
                          <span className="block text-xs font-semibold">{tier.label}</span>
                          <span className="block text-[11px] text-ink-muted tabular-nums">
                            {tier.addUsd === 0 ? 'Base' : `+${formatPrice(tier.addUsd)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-1.5 text-xs text-ink-muted">{selectedTier.subtitle}</p>
                </div>

                {/* Include Tickets Toggle */}
                <label className="flex items-start gap-3 rounded-[8px] border border-hairline bg-sand/60 p-3 cursor-pointer hover:border-sea-blue/40 transition-colors">
                  <input
                    type="checkbox"
                    checked={includeTickets}
                    onChange={(e) => setIncludeTickets(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-sea-blue rounded-[4px]"
                  />
                  <div className="flex-1 text-xs">
                    <div className="flex items-center justify-between gap-2 font-medium text-ink-navy">
                      <span className="inline-flex items-center gap-1.5">
                        <Plane className="h-3.5 w-3.5 text-sea-blue-ink" strokeWidth={1.5} />
                        <span>Include flights &amp; passes</span>
                      </span>
                      <span className="tabular-nums text-sea-blue-ink">
                        +{formatPrice(tour.ticketAddonUsd)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-ink-muted leading-snug">{tour.ticketAddonLabel}</p>
                  </div>
                </label>

                {/* Date & Travellers */}
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="book-date"
                      className="block text-xs font-medium text-ink-muted mb-1"
                    >
                      Departure date
                    </label>
                    <select
                      id="book-date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="h-11 w-full rounded-[8px] border border-hairline bg-sand/50 px-3 text-base sm:text-sm text-ink-navy focus:border-sea-blue focus:bg-white focus:outline-none"
                    >
                      {tour.departureDates.map((d) => (
                        <option key={d.id} value={d.label}>
                          {d.label}
                        </option>
                      ))}
                      <option value="Custom private dates">Custom private dates</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between rounded-[8px] border border-hairline bg-sand/50 px-3 py-2">
                    <div>
                      <p className="text-xs font-medium text-ink-navy">Travellers</p>
                      <p className="text-[11px] text-ink-muted">Adults &amp; youth</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease travellers"
                        onClick={() => setTravellers((v) => Math.max(1, v - 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-hairline bg-white hover:bg-mist"
                      >
                        <Minus className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold tabular-nums">
                        {travellers}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase travellers"
                        onClick={() => setTravellers((v) => Math.min(14, v + 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-hairline bg-white hover:bg-mist"
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Action / Booking Form */}
                {bookingStep === 'confirmed' ? (
                  <div className="rounded-[8px] border border-pine/25 bg-pine-tint p-4 space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-pine font-semibold text-sm">
                      <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                      <span>Hold request saved</span>
                    </div>
                    <p className="text-ink-secondary leading-relaxed">
                      Thank you, {guestName || 'traveller'}. Holding {travellers} places on{' '}
                      <strong>{tour.title}</strong> ({selectedDate}, {selectedTier.label} hotels
                      {includeTickets ? ', flights & passes included' : ''}) at{' '}
                      <strong className="tabular-nums">{formatPrice(liveTotal)}</strong> total.
                    </p>
                    <p className="text-ink-muted">Demo mockup: no payment was charged.</p>
                    <button
                      type="button"
                      onClick={() => setBookingStep('configure')}
                      className="text-sea-blue-ink font-medium underline"
                    >
                      Modify selection
                    </button>
                  </div>
                ) : bookingStep === 'form' ? (
                  <form onSubmit={handleBookingSubmit} className="space-y-3 pt-2 border-t border-hairline">
                    <p className="text-xs font-medium text-ink-navy">
                      Confirm traveller details (15% deposit on invoice)
                    </p>
                    <input
                      required
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Lead traveller full name"
                      className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-base sm:text-sm text-ink-navy focus:border-sea-blue focus:bg-white focus:outline-none"
                    />
                    <input
                      required
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="Email address"
                      className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-base sm:text-sm text-ink-navy focus:border-sea-blue focus:bg-white focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="Phone or WhatsApp"
                      className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-base sm:text-sm text-ink-navy focus:border-sea-blue focus:bg-white focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={guestNotes}
                      onChange={(e) => setGuestNotes(e.target.value)}
                      placeholder="Rooming or dietary notes"
                      className="w-full rounded-[8px] border border-hairline bg-sand/40 p-2.5 text-base sm:text-sm text-ink-navy focus:border-sea-blue focus:bg-white focus:outline-none"
                    />
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setBookingStep('configure')}
                        className="flex-1"
                      >
                        Back
                      </Button>
                      <Button type="submit" variant="primary" size="sm" className="flex-1">
                        Hold spot
                      </Button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-2.5">
                    <Button
                      variant="primary"
                      className="w-full"
                      onClick={() => setBookingStep('form')}
                    >
                      <Calendar className="h-4 w-4" strokeWidth={1.5} />
                      <span>Book or check availability</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() =>
                        onOpenEnquire({
                          tourTitle: tour.title,
                          destination: tour.region,
                          dates: selectedDate,
                          travellers,
                          style: `${selectedTier.label} hotels${
                            includeTickets ? ', flights & passes included' : ''
                          }`,
                        })
                      }
                    >
                      Customize this itinerary
                    </Button>
                  </div>
                )}

                <ul className="pt-3 border-t border-hairline space-y-2 text-xs text-ink-secondary">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-pine" strokeWidth={1.5} />
                    <span>Small groups capped for calmer pacing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-pine" strokeWidth={1.5} />
                    <span>Free solo-traveller twin pairing available</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-pine" strokeWidth={1.5} />
                    <span>24/7 local hub support during your trip</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Specialist Help Card matching reference */}
            <div className="rounded-[8px] border border-hairline bg-sun-gold-tint/55 p-5">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-ink-navy">
                <Phone className="h-4 w-4 text-sea-blue-ink" strokeWidth={1.5} />
                <span>Talk to a {tour.region} route specialist</span>
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                Want to add extra coastal rest days, swap to e-bikes, or book privately for your family? Speak directly with guides who lead this route.
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenEnquire({
                    tourTitle: tour.title,
                    destination: tour.region,
                  })
                }
                className="mt-3 text-xs font-semibold text-sea-blue-ink hover:text-ink-navy underline"
              >
                Message a planner
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile Bottom Quick-Book Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-hairline px-4 py-2.5 flex items-center justify-between gap-3 shadow-modal">
        <div className="tabular-nums">
          <span className="block text-[11px] text-ink-muted">
            {selectedTier.label} {includeTickets ? '+ tickets' : ''}
          </span>
          <span className="text-lg font-semibold text-ink-navy">
            {formatPrice(livePerPerson)} <span className="text-xs font-normal text-ink-muted">/ person</span>
          </span>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => jumpToSection('booking-card')}
          className="min-h-[44px]"
        >
          Book / Price
        </Button>
      </div>
    </div>
  );
}
