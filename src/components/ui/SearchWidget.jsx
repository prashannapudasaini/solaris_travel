import { useState } from 'react';
import { Calendar, Compass, MapPin, Search, Users, Minus, Plus } from 'lucide-react';
import Button from './Button';

const TABS = ['Tours', 'Packages', 'Day trips', 'Custom trip'];

const DESTINATION_OPTIONS = [
  'All destinations',
  'Italy',
  'Japan',
  'Greece',
  'Switzerland',
  'Spain',
  'Patagonia',
  'Croatia',
  'Morocco',
];

const STYLE_OPTIONS = [
  'All styles',
  'Adventure',
  'Culture and heritage',
  'Beach and islands',
  'Family',
  'Honeymoon',
  'Group and corporate',
];

export default function SearchWidget({ onSearch, onCustomTrip }) {
  const [activeTab, setActiveTab] = useState('Tours');
  const [destination, setDestination] = useState('All destinations');
  const [dateRange, setDateRange] = useState('May 2027 – Sep 2027');
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [travellersOpen, setTravellersOpen] = useState(false);
  const [style, setStyle] = useState('All styles');

  const handleSubmit = (e) => {
    e.preventDefault();
    setTravellersOpen(false);
    if (activeTab === 'Custom trip') {
      onCustomTrip({
        destination: destination === 'All destinations' ? '' : destination,
        dates: dateRange,
        travellers: adults + childrenCount,
        style: style === 'All styles' ? '' : style,
      });
      return;
    }
    onSearch({
      tripType: activeTab,
      region: destination === 'All destinations' ? 'All' : destination,
      style: style === 'All styles' ? 'All' : style,
    });
  };

  return (
    <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-12 lg:-mt-16">
      <div className="rounded-[8px] border-2 border-sun-gold bg-white shadow-widget">
        {/* Tab bar */}
        <div
          role="tablist"
          aria-label="Trip search type"
          className="no-scrollbar flex overflow-x-auto gap-1 border-b border-hairline px-3 sm:px-4 pt-3"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab)}
                className={`min-h-[44px] shrink-0 px-3.5 sm:px-4 py-2 text-sm font-medium rounded-t-[8px] border-b-2 transition-colors ${
                  isSelected
                    ? 'border-sea-blue text-ink-navy bg-mist/70'
                    : 'border-transparent text-ink-muted hover:text-ink-navy hover:bg-sand'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Form fields */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-3 p-3 sm:p-4 md:grid-cols-2 lg:grid-cols-12 lg:items-end"
        >
          {/* Destination */}
          <div className="lg:col-span-3">
            <label
              htmlFor="search-destination"
              className="block text-xs font-medium text-ink-muted mb-1"
            >
              Destination
            </label>
            <div className="relative">
              <MapPin
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-sea-blue-ink"
                strokeWidth={1.5}
              />
              <select
                id="search-destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="h-11 w-full rounded-[8px] border border-hairline bg-sand/50 pl-9 pr-3 text-base sm:text-sm text-ink-navy hover:border-sea-blue/40 focus:border-sea-blue focus:bg-white focus:outline-none"
              >
                {DESTINATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Dates */}
          <div className="lg:col-span-3">
            <label
              htmlFor="search-dates"
              className="block text-xs font-medium text-ink-muted mb-1"
            >
              Dates
            </label>
            <div className="relative">
              <Calendar
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-sea-blue-ink"
                strokeWidth={1.5}
              />
              <select
                id="search-dates"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="h-11 w-full rounded-[8px] border border-hairline bg-sand/50 pl-9 pr-3 text-base sm:text-sm text-ink-navy hover:border-sea-blue/40 focus:border-sea-blue focus:bg-white focus:outline-none"
              >
                <option value="May 2027 – Sep 2027">May 2027 – Sep 2027</option>
                <option value="Sep 2027 – Nov 2027">Sep 2027 – Nov 2027</option>
                <option value="Dec 2027 – Mar 2028">Dec 2027 – Mar 2028</option>
                <option value="Flexible dates">Flexible dates</option>
              </select>
            </div>
          </div>

          {/* Travellers */}
          <div className="relative lg:col-span-2">
            <span className="block text-xs font-medium text-ink-muted mb-1">
              Travellers
            </span>
            <button
              type="button"
              aria-expanded={travellersOpen}
              onClick={() => setTravellersOpen((prev) => !prev)}
              className="flex h-11 w-full items-center gap-2 rounded-[8px] border border-hairline bg-sand/50 px-3 text-left text-base sm:text-sm text-ink-navy hover:border-sea-blue/40 focus:border-sea-blue focus:bg-white"
            >
              <Users className="h-4 w-4 shrink-0 text-sea-blue-ink" strokeWidth={1.5} />
              <span className="truncate tabular-nums">
                {adults} {adults === 1 ? 'adult' : 'adults'}
                {childrenCount > 0 ? `, ${childrenCount} child` : ''}
              </span>
            </button>

            {travellersOpen && (
              <div className="absolute left-0 right-0 sm:w-64 top-full z-30 mt-2 rounded-[8px] border border-hairline bg-white p-4 shadow-modal">
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-medium text-ink-navy">Adults</p>
                    <p className="text-xs text-ink-muted">Age 18+</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease adults"
                      onClick={() => setAdults((v) => Math.max(1, v - 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-hairline hover:bg-mist"
                    >
                      <Minus className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <span className="w-6 text-center text-sm font-medium tabular-nums">
                      {adults}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase adults"
                      onClick={() => setAdults((v) => Math.min(14, v + 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-hairline hover:bg-mist"
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2 border-t border-hairline mt-2 pt-3">
                  <div>
                    <p className="text-sm font-medium text-ink-navy">Children</p>
                    <p className="text-xs text-ink-muted">Ages 6–17</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease children"
                      onClick={() => setChildrenCount((v) => Math.max(0, v - 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-hairline hover:bg-mist"
                    >
                      <Minus className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <span className="w-6 text-center text-sm font-medium tabular-nums">
                      {childrenCount}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase children"
                      onClick={() => setChildrenCount((v) => Math.min(8, v + 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-hairline hover:bg-mist"
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setTravellersOpen(false)}
                  className="mt-3 min-h-[44px] w-full rounded-[8px] bg-mist py-2 text-sm font-medium text-sea-blue-ink hover:bg-sea-blue-tint"
                >
                  Apply
                </button>
              </div>
            )}
          </div>

          {/* Trip style */}
          <div className="lg:col-span-2">
            <label
              htmlFor="search-style"
              className="block text-xs font-medium text-ink-muted mb-1"
            >
              Trip style
            </label>
            <div className="relative">
              <Compass
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-sea-blue-ink"
                strokeWidth={1.5}
              />
              <select
                id="search-style"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="h-11 w-full rounded-[8px] border border-hairline bg-sand/50 pl-9 pr-3 text-base sm:text-sm text-ink-navy hover:border-sea-blue/40 focus:border-sea-blue focus:bg-white focus:outline-none"
              >
                {STYLE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit */}
          <div className="lg:col-span-2">
            <Button type="submit" variant="primary" className="w-full h-11">
              <Search className="h-4 w-4" strokeWidth={1.5} />
              <span>{activeTab === 'Custom trip' ? 'Plan trip' : 'Search'}</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
