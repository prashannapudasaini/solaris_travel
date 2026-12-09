import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Clock,
  Filter,
  Plane,
  ShieldCheck,
  Star,
  Users,
  X,
} from 'lucide-react';
import { HOTEL_TIERS, TOURS } from '../data/tours';
import { useCurrency } from '../hooks/useCurrency';
import { usePageMeta } from '../hooks/usePageMeta';
import LazyImage from '../components/ui/LazyImage';
import Button from '../components/ui/Button';

const REGIONS = ['All', 'Italy', 'Japan', 'Greece', 'Switzerland', 'Spain', 'Patagonia', 'Croatia', 'Morocco'];
const STYLES = [
  'All',
  'Adventure',
  'Culture and heritage',
  'Beach and islands',
  'Family',
  'Honeymoon',
  'Group and corporate',
];

export default function ToursPage() {
  usePageMeta(
    'Guided Tours & Holiday Packages | Solaris Holidays',
    'Compare small-group walking tours, bike-and-boat charters, and coastal holidays by destination, travel style, hotel tier (3-5 star), and flight options.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialRegion = searchParams.get('region') || 'All';
  const initialStyle = searchParams.get('style') || 'All';

  const [region, setRegion] = useState(initialRegion);
  const [style, setStyle] = useState(initialStyle);
  const [maxDays, setMaxDays] = useState(12);
  const [freeCancelOnly, setFreeCancelOnly] = useState(false);
  const [previewHotelId, setPreviewHotelId] = useState('3-star');
  const [previewTickets, setPreviewTickets] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const { formatPrice } = useCurrency();
  const previewTier = HOTEL_TIERS.find((h) => h.id === previewHotelId) || HOTEL_TIERS[0];

  const results = useMemo(() => {
    let list = TOURS.filter((tour) => {
      if (region !== 'All' && tour.region !== region) return false;
      if (style !== 'All' && tour.style !== style) return false;
      if (tour.durationDays > maxDays) return false;
      if (freeCancelOnly && !tour.freeCancellation) return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    } else if (sortBy === 'rating-desc') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'duration-asc') {
      list = [...list].sort((a, b) => a.durationDays - b.durationDays);
    }
    return list;
  }, [region, style, maxDays, freeCancelOnly, sortBy]);

  const resetAll = () => {
    setRegion('All');
    setStyle('All');
    setMaxDays(12);
    setFreeCancelOnly(false);
    setPreviewHotelId('3-star');
    setPreviewTickets(false);
    setSortBy('recommended');
    setSearchParams({});
  };

  const FilterPanel = (
    <div className="space-y-6 rounded-[8px] border border-hairline bg-white p-5">
      <div className="flex items-center justify-between pb-3 border-b border-hairline">
        <h2 className="text-base font-semibold text-ink-navy">Filter trips</h2>
        <button
          type="button"
          onClick={resetAll}
          className="text-xs font-medium text-sea-blue-ink hover:underline"
        >
          Reset all
        </button>
      </div>

      {/* Pricing preview controls */}
      <div className="rounded-[8px] border border-hairline bg-sand/70 p-3.5 space-y-3">
        <p className="text-xs font-semibold text-ink-navy">Preview pricing options</p>
        <div>
          <span className="block text-[11px] font-medium text-ink-muted mb-1.5">
            Hotel tier (3–5 star)
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {HOTEL_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setPreviewHotelId(tier.id)}
                className={`min-h-[36px] rounded-[4px] border text-xs font-medium transition-colors ${
                  previewHotelId === tier.id
                    ? 'border-sea-blue bg-mist text-ink-navy'
                    : 'border-hairline bg-white text-ink-secondary'
                }`}
              >
                {tier.label}
              </button>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-2 text-xs text-ink-navy cursor-pointer">
          <input
            type="checkbox"
            checked={previewTickets}
            onChange={(e) => setPreviewTickets(e.target.checked)}
            className="h-4 w-4 accent-sea-blue rounded-[4px]"
          />
          <span className="inline-flex items-center gap-1">
            <Plane className="h-3.5 w-3.5 text-sea-blue-ink" strokeWidth={1.5} />
            Include flights &amp; passes
          </span>
        </label>
      </div>

      <div>
        <label htmlFor="filter-region" className="block text-xs font-medium text-ink-muted mb-1.5">
          Destination
        </label>
        <select
          id="filter-region"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-base sm:text-sm text-ink-navy"
        >
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r === 'All' ? 'All destinations' : r}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-style" className="block text-xs font-medium text-ink-muted mb-1.5">
          Travel style
        </label>
        <select
          id="filter-style"
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-base sm:text-sm text-ink-navy"
        >
          {STYLES.map((s) => (
            <option key={s} value={s}>
              {s === 'All' ? 'All styles' : s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="font-medium text-ink-muted">Maximum trip length</span>
          <span className="font-semibold text-ink-navy tabular-nums">Up to {maxDays} days</span>
        </div>
        <input
          type="range"
          min="6"
          max="12"
          value={maxDays}
          onChange={(e) => setMaxDays(Number(e.target.value))}
          className="w-full accent-sea-blue"
        />
      </div>

      <label className="flex items-center gap-2.5 text-sm text-ink-navy cursor-pointer">
        <input
          type="checkbox"
          checked={freeCancelOnly}
          onChange={(e) => setFreeCancelOnly(e.target.checked)}
          className="h-4 w-4 accent-sea-blue rounded-[4px]"
        />
        <span>Free cancellation (30 days)</span>
      </label>
    </div>
  );

  return (
    <div className="bg-cream-gradient py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-sea-blue-ink">Small-group departures</p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-semibold text-ink-navy tracking-[-0.02em]">
              Guided tours and holiday packages
            </h1>
            <p className="mt-2 text-base text-ink-secondary max-w-2xl">
              Compare every route side by side. Preview 3–5 star hotel tiers and ticket bundles here, or open any tour for its full day-by-day itinerary.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-hairline bg-white px-4 py-2 text-sm font-medium text-ink-navy"
            >
              <Filter className="h-4 w-4 text-sea-blue-ink" strokeWidth={1.5} />
              <span>Filters</span>
            </button>

            <select
              aria-label="Sort tours"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-11 rounded-[8px] border border-hairline bg-white px-3 text-base sm:text-sm text-ink-navy"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="rating-desc">Highest rated</option>
              <option value="duration-asc">Shortest duration</option>
            </select>
          </div>
        </div>

        {/* Mobile Filter Drawer */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden bg-ink-navy/60 flex justify-end">
            <div className="w-full max-w-sm bg-sand h-full overflow-y-auto p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-ink-navy">Filters</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="h-10 w-10 inline-flex items-center justify-center rounded-[8px] bg-white border border-hairline"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>
              {FilterPanel}
              <Button className="w-full" onClick={() => setMobileFiltersOpen(false)}>
                Show {results.length} {results.length === 1 ? 'tour' : 'tours'}
              </Button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="hidden lg:block lg:col-span-3 sticky top-20">{FilterPanel}</aside>

          <div className="lg:col-span-9 space-y-5">
            <p className="text-sm text-ink-muted tabular-nums">
              Showing {results.length} of {TOURS.length} guided departures ({previewTier.label} hotels
              {previewTickets ? ', flights & passes included' : ''})
            </p>

            {results.length === 0 ? (
              <div className="rounded-[8px] border border-hairline bg-white p-8 text-center">
                <p className="text-lg font-medium text-ink-navy">
                  No tours match those exact filters
                </p>
                <p className="mt-1 text-sm text-ink-secondary">
                  Try widening your trip duration or clearing one filter.
                </p>
                <div className="mt-4">
                  <Button variant="primary" onClick={resetAll}>
                    Reset filters
                  </Button>
                </div>
              </div>
            ) : (
              results.map((tour) => {
                const displayPrice =
                  tour.priceUsd + previewTier.addUsd + (previewTickets ? tour.ticketAddonUsd : 0);
                return (
                  <article
                    key={tour.id}
                    className="group grid grid-cols-1 md:grid-cols-12 overflow-hidden rounded-[8px] border border-hairline bg-white transition-colors hover:border-sea-blue/40 shadow-subtle"
                  >
                    <Link to={`/tours/${tour.slug}`} className="md:col-span-4 relative block">
                      <LazyImage
                        src={tour.image}
                        alt={tour.alt}
                        placeholderColor={tour.placeholderColor}
                        aspectClass="aspect-[16/10] md:aspect-auto md:h-full"
                        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      {tour.freeCancellation && (
                        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-[4px] bg-pine-tint px-2 py-1 text-xs font-medium text-pine border border-pine/20">
                          <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                          Free cancellation
                        </span>
                      )}
                    </Link>

                    <div className="md:col-span-5 p-5 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-medium text-sea-blue-ink">
                          {tour.location} · {tour.style}
                        </p>
                        <h2 className="mt-1 text-xl font-semibold text-ink-navy leading-snug">
                          <Link
                            to={`/tours/${tour.slug}`}
                            className="hover:text-sea-blue-ink transition-colors"
                          >
                            {tour.title}
                          </Link>
                        </h2>
                        <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                          {tour.summary}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-ink-secondary tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                          {tour.durationDays} days
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                          {tour.groupSize}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-ink-navy">
                          <Star className="h-4 w-4 text-sun-gold fill-sun-gold" strokeWidth={1.5} />
                          {tour.rating.toFixed(1)} ({tour.reviewCount})
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-3 border-t md:border-t-0 md:border-l border-hairline bg-sand/50 p-5 flex flex-row md:flex-col items-center md:items-end justify-between gap-3">
                      <div className="md:text-right tabular-nums">
                        <span className="block text-xs text-ink-muted">
                          {previewTier.label} {previewTickets ? '+ tickets' : ''}
                        </span>
                        <span className="text-2xl font-semibold text-ink-navy">
                          {formatPrice(displayPrice)}
                        </span>
                        <span className="block text-xs text-ink-muted">per person</span>
                      </div>

                      <Link
                        to={`/tours/${tour.slug}`}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-sun-gold px-4 py-2 text-sm font-medium text-ink-navy hover:bg-sun-gold-hover transition-colors"
                      >
                        View itinerary
                      </Link>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
