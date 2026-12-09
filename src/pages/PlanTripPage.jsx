import { useState } from 'react';
import { CheckCircle2, Compass } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { HOTEL_TIERS } from '../data/tours';
import { useCurrency } from '../hooks/useCurrency';
import { usePageMeta } from '../hooks/usePageMeta';
import Button from '../components/ui/Button';

export default function PlanTripPage() {
  usePageMeta(
    'Plan a Custom Trip | Tailor-Made Holidays | Solaris Holidays',
    'Build a custom day-by-day walking, cycling, or cultural trip with 3 to 5 star hotels and optional flight tickets.'
  );

  const [region, setRegion] = useState('Amalfi Coast, Italy');
  const [days, setDays] = useState(8);
  const [travellers, setTravellers] = useState(2);
  const [hotelTierId, setHotelTierId] = useState('4-star');
  const [includeTickets, setIncludeTickets] = useState(false);
  const [pace, setPace] = useState('Moderate (8–12 km/day)');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const { formatPrice } = useCurrency();
  const tier = HOTEL_TIERS.find((h) => h.id === hotelTierId) || HOTEL_TIERS[1];

  const estPerPersonUsd =
    Math.round((days * 215 + tier.addUsd + (includeTickets ? 450 : 0)) / 5) * 5;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-cream-gradient py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="font-script text-xl text-sea-blue-ink mb-1">Tailor-made travel</p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-ink-navy tracking-[-0.02em]">
            Build your custom Solaris itinerary
          </h1>
          <p className="mt-2 text-base text-ink-secondary">
            Pick your region, trip length, hotel standard (3–5 star), and whether you want flights included. A local planner returns a day-by-day draft within 48 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-[8px] border border-hairline bg-white p-6 sm:p-8 shadow-subtle">
            {submitted ? (
              <div className="py-6 space-y-4">
                <div className="flex items-center gap-2 text-pine font-semibold text-lg">
                  <CheckCircle2 className="h-5 w-5" strokeWidth={1.5} />
                  <span>Custom trip brief sent</span>
                </div>
                <p className="text-base text-ink-secondary leading-relaxed">
                  Thank you, {name || 'traveller'}. We have recorded your {days}-day request for{' '}
                  <strong>{region}</strong> ({travellers} guests, {tier.label} hotels
                  {includeTickets ? ', flights & passes included' : ''}). Your draft route plan will arrive at{' '}
                  <strong>{email || 'your email'}</strong> within 48 hours.
                </p>
                <Button variant="secondary" onClick={() => setSubmitted(false)}>
                  Build another draft
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="plan-region" className="block text-xs font-medium text-ink-muted mb-1.5">
                      Destination region
                    </label>
                    <select
                      id="plan-region"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="h-11 w-full rounded-[8px] border border-hairline bg-sand/50 px-3 text-base sm:text-sm text-ink-navy"
                    >
                      {DESTINATIONS.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="plan-pace" className="block text-xs font-medium text-ink-muted mb-1.5">
                      Preferred daily pace
                    </label>
                    <select
                      id="plan-pace"
                      value={pace}
                      onChange={(e) => setPace(e.target.value)}
                      className="h-11 w-full rounded-[8px] border border-hairline bg-sand/50 px-3 text-base sm:text-sm text-ink-navy"
                    >
                      <option>Easy (4–7 km/day)</option>
                      <option>Moderate (8–12 km/day)</option>
                      <option>Active (14–20 km/day)</option>
                      <option>Coastal cycling / e-bike</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="plan-days" className="block text-xs font-medium text-ink-muted mb-1.5">
                      Trip length (days)
                    </label>
                    <input
                      id="plan-days"
                      type="number"
                      min="4"
                      max="21"
                      value={days}
                      onChange={(e) => setDays(Math.max(4, Number(e.target.value)))}
                      className="h-11 w-full rounded-[8px] border border-hairline bg-sand/50 px-3 text-base sm:text-sm text-ink-navy tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="plan-travellers" className="block text-xs font-medium text-ink-muted mb-1.5">
                      Number of travellers
                    </label>
                    <input
                      id="plan-travellers"
                      type="number"
                      min="1"
                      max="20"
                      value={travellers}
                      onChange={(e) => setTravellers(Math.max(1, Number(e.target.value)))}
                      className="h-11 w-full rounded-[8px] border border-hairline bg-sand/50 px-3 text-base sm:text-sm text-ink-navy tabular-nums"
                    />
                  </div>
                </div>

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
                        className={`min-h-[48px] rounded-[8px] border px-2 py-2 text-xs font-medium transition-colors ${
                          hotelTierId === h.id
                            ? 'border-sea-blue bg-mist text-ink-navy'
                            : 'border-hairline bg-sand/50 text-ink-secondary'
                        }`}
                      >
                        <span className="block font-semibold">{h.label}</span>
                        <span className="text-[11px] text-ink-muted">
                          {h.addUsd === 0 ? 'Included' : `+${formatPrice(h.addUsd)}`}
                        </span>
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
                    <p className="font-medium text-ink-navy">Include flights, rail passes, and ferry tickets</p>
                    <p className="text-ink-muted">Adds estimated {formatPrice(450)} per person</p>
                  </div>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-base sm:text-sm text-ink-navy"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="h-11 w-full rounded-[8px] border border-hairline bg-sand/40 px-3 text-base sm:text-sm text-ink-navy"
                  />
                </div>

                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred month, special celebrations, room layout, or dietary notes"
                  className="w-full rounded-[8px] border border-hairline bg-sand/40 p-3 text-base sm:text-sm text-ink-navy"
                />

                <Button type="submit" variant="primary" className="w-full">
                  Request custom itinerary
                </Button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 rounded-[8px] border border-hairline bg-white p-6 space-y-4 shadow-subtle">
            <div className="flex items-center gap-2 text-xs font-medium text-sea-blue-ink">
              <Compass className="h-4 w-4" strokeWidth={1.5} />
              <span>Live trip estimate</span>
            </div>
            <h2 className="text-xl font-semibold text-ink-navy">{region}</h2>
            <dl className="space-y-2 text-sm border-y border-hairline py-4">
              <div className="flex justify-between">
                <dt className="text-ink-muted">Duration</dt>
                <dd className="font-medium text-ink-navy tabular-nums">{days} days</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-muted">Travellers</dt>
                <dd className="font-medium text-ink-navy tabular-nums">{travellers}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-muted">Hotels</dt>
                <dd className="font-medium text-ink-navy">{tier.label}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-muted">Flights &amp; rail</dt>
                <dd className="font-medium text-ink-navy">{includeTickets ? 'Included' : 'Land only'}</dd>
              </div>
            </dl>
            <div className="tabular-nums">
              <p className="text-xs text-ink-muted">Estimated per-person guide price</p>
              <p className="text-3xl font-semibold text-ink-navy">{formatPrice(estPerPersonUsd)}</p>
              <p className="mt-1 text-xs text-ink-secondary">
                Total estimate for {travellers}: {formatPrice(estPerPersonUsd * travellers)}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
