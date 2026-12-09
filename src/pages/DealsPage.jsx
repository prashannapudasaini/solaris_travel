import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Check, Copy, ArrowRight } from 'lucide-react';
import { OFFERS } from '../data/offers';
import { TOURS } from '../data/tours';
import { useCurrency } from '../hooks/useCurrency';
import { usePageMeta } from '../hooks/usePageMeta';
import LazyImage from '../components/ui/LazyImage';

export default function DealsPage() {
  usePageMeta(
    'Seasonal Holiday Deals & Group Savings | Solaris Holidays',
    'Save 15% on early autumn Mediterranean coastal tours and claim group travel credits across 2027 departures.'
  );

  const [copiedId, setCopiedId] = useState(null);
  const { formatPrice } = useCurrency();

  const discountedTours = TOURS.filter((t) => t.originalPriceUsd);

  const handleCopy = async (offer) => {
    try {
      await navigator.clipboard.writeText(offer.code);
    } catch {
      // Clipboard fallback
    }
    setCopiedId(offer.id);
    setTimeout(() => setCopiedId((prev) => (prev === offer.id ? null : prev)), 2000);
  };

  return (
    <div className="bg-cream-gradient py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-sea-blue-ink">Seasonal offers</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-semibold text-ink-navy tracking-[-0.02em]">
            Holiday deals and early-booking savings
          </h1>
          <p className="mt-2 text-base text-ink-secondary">
            Copy a seasonal offer code or pick an already-reduced 2027 departure below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {OFFERS.map((offer) => {
            const isCopied = copiedId === offer.id;
            return (
              <article
                key={offer.id}
                className="flex flex-col sm:flex-row overflow-hidden rounded-[8px] border border-hairline bg-white shadow-subtle"
              >
                <div className="sm:w-5/12 shrink-0">
                  <LazyImage
                    src={offer.image}
                    alt={offer.alt}
                    placeholderColor={offer.placeholderColor}
                    aspectClass="aspect-[16/10] sm:aspect-auto sm:h-full"
                  />
                </div>
                <div className="p-6 flex flex-1 flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-[4px] bg-sun-gold-tint px-2 py-1 font-medium text-ink-navy">
                        {offer.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 text-ink-muted tabular-nums">
                        <Calendar className="h-4 w-4" strokeWidth={1.5} />
                        {offer.endsLabel}
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-semibold text-ink-navy">
                      {offer.creditUsd
                        ? `Receive ${formatPrice(offer.creditUsd)} trip credit per group on custom departures`
                        : offer.title}
                    </h2>
                    <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                      {offer.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopy(offer)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-dashed border-sea-blue/60 bg-sand px-3 py-2 text-xs font-medium text-ink-navy tabular-nums"
                    >
                      <span>{offer.code}</span>
                      {isCopied ? (
                        <Check className="h-4 w-4 text-pine" strokeWidth={1.5} />
                      ) : (
                        <Copy className="h-4 w-4 text-sea-blue-ink" strokeWidth={1.5} />
                      )}
                      <span>{isCopied ? 'Copied' : 'Copy'}</span>
                    </button>

                    <Link
                      to={`/tours?region=${encodeURIComponent(offer.targetRegion)}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-sea-blue-ink hover:text-ink-navy"
                    >
                      <span>Eligible trips</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Reduced 2027 Departures */}
        <div>
          <h2 className="text-2xl font-semibold text-ink-navy mb-5">
            Reduced 2027 departures
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {discountedTours.map((tour) => {
              const saving = tour.originalPriceUsd - tour.priceUsd;
              return (
                <article
                  key={tour.id}
                  className="rounded-[8px] border border-hairline bg-white overflow-hidden flex flex-col justify-between shadow-subtle"
                >
                  <div>
                    <div className="relative">
                      <LazyImage
                        src={tour.image}
                        alt={tour.alt}
                        aspectClass="aspect-[16/10]"
                      />
                      <span className="absolute left-3 top-3 rounded-[4px] bg-sun-gold px-2.5 py-1 text-xs font-semibold text-ink-navy tabular-nums">
                        Save {formatPrice(saving)}
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-medium text-sea-blue-ink">{tour.location}</p>
                      <h3 className="mt-1 text-lg font-medium text-ink-navy">{tour.title}</h3>
                      <p className="mt-1.5 text-xs text-ink-secondary">{tour.durationDays} days · {tour.groupSize}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-3 border-t border-hairline flex items-center justify-between">
                    <div className="tabular-nums">
                      <span className="block text-xs text-ink-muted line-through">
                        {formatPrice(tour.originalPriceUsd)}
                      </span>
                      <span className="text-xl font-semibold text-ink-navy">
                        {formatPrice(tour.priceUsd)}
                      </span>
                    </div>
                    <Link
                      to={`/tours/${tour.slug}`}
                      className="inline-flex min-h-[44px] items-center rounded-[8px] bg-sand border border-hairline px-4 py-2 text-sm font-medium text-ink-navy hover:bg-sun-gold transition-colors"
                    >
                      View deal
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
