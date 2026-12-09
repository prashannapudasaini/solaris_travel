import { useState } from 'react';
import { Check, Compass, Users } from 'lucide-react';
import { HOTEL_TIERS, TOURS } from '../data/tours';
import { useCurrency } from '../hooks/useCurrency';
import { usePageMeta } from '../hooks/usePageMeta';
import LazyImage from '../components/ui/LazyImage';
import Button from '../components/ui/Button';

export default function GroupTravelPage({ onOpenEnquire }) {
  usePageMeta(
    'Group Travel, Private Charters & Corporate Retreats | Solaris Holidays',
    'Book private boat charters, multi-generation family holidays, and walking club trips for 6 to 24 travellers with custom pacing and hotel tiers.'
  );

  const [groupSize, setGroupSize] = useState(10);
  const [hotelTierId, setHotelTierId] = useState('4-star');
  const [includeTickets, setIncludeTickets] = useState(false);
  const { formatPrice } = useCurrency();

  const tier = HOTEL_TIERS.find((h) => h.id === hotelTierId) || HOTEL_TIERS[1];
  const baseUsd = 1480;
  const discountRate = groupSize >= 12 ? 0.12 : groupSize >= 6 ? 0.08 : 0;
  const perPersonUsd =
    Math.round((baseUsd * (1 - discountRate) + tier.addUsd + (includeTickets ? 420 : 0)) / 5) * 5;
  const charterTotalUsd = perPersonUsd * groupSize;

  return (
    <div className="bg-cream-gradient py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-sm font-medium text-sea-blue-ink">Private groups &amp; charters</p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-ink-navy tracking-[-0.02em]">
              Private guided tours and boat charters for 6 to 24 guests
            </h1>
            <p className="text-base text-ink-secondary leading-relaxed">
              Reserve an entire Dalmatian cycling boat, a Cyclades gullet, or a private walking itinerary for extended families, hiking clubs, and team offsites.
            </p>
            <ul className="space-y-2 text-sm text-ink-navy pt-2">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-pine" strokeWidth={1.5} />
                <span>Dedicated local guide and flexible daily start times</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-pine" strokeWidth={1.5} />
                <span>8% – 12% private group savings plus {formatPrice(250)} credit (GROUP250)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-pine" strokeWidth={1.5} />
                <span>Individual traveller payment links so one organizer does not chase checks</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <LazyImage
              src="/images/tour-dalmatia-bike-boat.webp"
              alt="Private cycling and harbour boat group riding along the Dalmatian Coast"
              aspectClass="aspect-[16/10]"
              className="rounded-[8px] border border-hairline"
            />
          </div>
        </div>

        {/* Interactive Charter & Group Price Estimator */}
        <div className="rounded-[8px] border border-hairline bg-white p-6 sm:p-8 shadow-subtle">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h2 className="text-2xl font-semibold text-ink-navy">
                  7-day private group estimator
                </h2>
                <p className="mt-1 text-sm text-ink-secondary">
                  Adjust group size, hotel tier, and flight tickets for an instant per-person guide figure.
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="inline-flex items-center gap-2 font-medium text-ink-navy">
                    <Users className="h-4 w-4 text-sea-blue-ink" strokeWidth={1.5} />
                    Group size
                  </span>
                  <span className="font-semibold text-ink-navy tabular-nums">
                    {groupSize} travellers ({Math.round(discountRate * 100)}% group rate)
                  </span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="24"
                  value={groupSize}
                  onChange={(e) => setGroupSize(Number(e.target.value))}
                  className="w-full accent-sea-blue"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-medium text-ink-muted mb-2">
                    Hotel standard (3–5 star)
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {HOTEL_TIERS.map((h) => (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => setHotelTierId(h.id)}
                        className={`min-h-[44px] rounded-[8px] border text-xs font-medium transition-colors ${
                          hotelTierId === h.id
                            ? 'border-sea-blue bg-mist text-ink-navy'
                            : 'border-hairline bg-sand/50 text-ink-secondary'
                        }`}
                      >
                        {h.label}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center gap-3 rounded-[8px] border border-hairline bg-sand/60 p-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeTickets}
                    onChange={(e) => setIncludeTickets(e.target.checked)}
                    className="h-4 w-4 accent-sea-blue rounded-[4px]"
                  />
                  <div className="text-xs">
                    <p className="font-medium text-ink-navy">Include flights &amp; transfers</p>
                    <p className="text-ink-muted">+{formatPrice(420)} per guest</p>
                  </div>
                </label>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[8px] border border-hairline bg-sand p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-sea-blue-ink">
                <Compass className="h-4 w-4" strokeWidth={1.5} />
                <span>Estimated group quote</span>
              </div>
              <div className="tabular-nums">
                <p className="text-3xl font-semibold text-ink-navy">
                  {formatPrice(perPersonUsd)}{' '}
                  <span className="text-sm font-normal text-ink-muted">/ person</span>
                </p>
                <p className="mt-1 text-sm text-ink-secondary">
                  Total for {groupSize} guests: <strong>{formatPrice(charterTotalUsd)}</strong>
                </p>
              </div>
              <Button
                variant="primary"
                className="w-full"
                onClick={() =>
                  onOpenEnquire({
                    destination: 'Private Group Charter',
                    travellers: groupSize,
                    style: `${tier.label} hotels${includeTickets ? ', flights included' : ''}`,
                  })
                }
              >
                Request group proposal
              </Button>
            </div>
          </div>
        </div>

        {/* Top Charter Routes */}
        <div>
          <h2 className="text-2xl font-semibold text-ink-navy mb-5">
            Popular routes for private groups
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOURS.slice(0, 3).map((t) => (
              <div key={t.id} className="rounded-[8px] border border-hairline bg-white p-5 space-y-2">
                <p className="text-xs font-medium text-sea-blue-ink">{t.region}</p>
                <h3 className="text-lg font-medium text-ink-navy">{t.title}</h3>
                <p className="text-sm text-ink-secondary">{t.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
