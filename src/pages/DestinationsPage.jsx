import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Compass, Sun } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { TOURS } from '../data/tours';
import { useCurrency } from '../hooks/useCurrency';
import { usePageMeta } from '../hooks/usePageMeta';
import LazyImage from '../components/ui/LazyImage';

const REGION_DETAILS = {
  Italy: {
    bestMonths: 'April – June, September – October',
    climate: '20°C – 26°C sunny coastal afternoons',
    terrain: 'Ancient limestone mule paths, terraced stairways, and ferry links',
  },
  Japan: {
    bestMonths: 'March – May, October – November',
    climate: '16°C – 22°C crisp air and clear foliage views',
    terrain: 'Cedar forest trails, temple towns, high-speed rail, and Seto island paths',
  },
  Greece: {
    bestMonths: 'May – October',
    climate: '23°C – 29°C warm sea swimming and Meltemi breezes',
    terrain: 'Sheltered island channels, marble village footpaths, volcanic caldera rims',
  },
  Switzerland: {
    bestMonths: 'June – October',
    climate: '14°C – 21°C clear alpine visibility',
    terrain: 'Car-free railway valleys, gentle meadow trails, high mountain cable cars',
  },
  Patagonia: {
    bestMonths: 'November – March',
    climate: '8°C – 17°C bright southern sun and bracing gusts',
    terrain: 'Granite mountain valleys, suspension bridges, moraine trails',
  },
  Morocco: {
    bestMonths: 'March – May, September – November',
    climate: '21°C – 27°C dry foothills and cool evenings',
    terrain: 'Shaded walnut valleys, earthen Berber villages, stone desert plateau',
  },
};

export default function DestinationsPage() {
  usePageMeta(
    'Travel Destinations | Amalfi, Japan, Greece, Alps, Patagonia | Solaris Holidays',
    'Explore regional travel seasons, walking conditions, local climate, and starting prices across Solaris Holidays destinations.'
  );

  const { formatPrice } = useCurrency();

  return (
    <div className="bg-cream-gradient py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-sea-blue-ink">Regional guides</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-semibold text-ink-navy tracking-[-0.02em]">
            Where we lead guided tours and coastal holidays
          </h1>
          <p className="mt-2 text-base text-ink-secondary leading-relaxed">
            Every region is scouted by our local route teams for walkable distances, clean family inns, and reliable shoulder-season weather.
          </p>
        </div>

        <div className="space-y-6">
          {DESTINATIONS.map((dest) => {
            const info = REGION_DETAILS[dest.region] || REGION_DETAILS.Italy;
            const matchingTours = TOURS.filter((t) => t.region === dest.region);

            return (
              <article
                key={dest.id}
                className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[8px] border border-hairline bg-white shadow-subtle"
              >
                <div className="lg:col-span-5">
                  <LazyImage
                    src={dest.image}
                    alt={dest.alt}
                    placeholderColor={dest.placeholderColor}
                    aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-[4px] bg-sun-gold-tint px-2.5 py-1 text-xs font-medium text-ink-navy tabular-nums">
                        {dest.tourCount} active routes
                      </span>
                      <span className="text-sm font-semibold text-ink-navy tabular-nums">
                        From {formatPrice(dest.fromPriceUsd)} per person
                      </span>
                    </div>

                    <h2 className="mt-3 text-2xl font-semibold text-ink-navy">{dest.name}</h2>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                      <div className="rounded-[8px] bg-sand/70 border border-hairline p-3">
                        <p className="inline-flex items-center gap-1.5 font-medium text-sea-blue-ink mb-1">
                          <Calendar className="h-4 w-4" strokeWidth={1.5} />
                          Best months
                        </p>
                        <p className="text-ink-navy">{info.bestMonths}</p>
                      </div>
                      <div className="rounded-[8px] bg-sand/70 border border-hairline p-3">
                        <p className="inline-flex items-center gap-1.5 font-medium text-sea-blue-ink mb-1">
                          <Sun className="h-4 w-4" strokeWidth={1.5} />
                          Typical weather
                        </p>
                        <p className="text-ink-navy">{info.climate}</p>
                      </div>
                      <div className="rounded-[8px] bg-sand/70 border border-hairline p-3">
                        <p className="inline-flex items-center gap-1.5 font-medium text-sea-blue-ink mb-1">
                          <Compass className="h-4 w-4" strokeWidth={1.5} />
                          Terrain
                        </p>
                        <p className="text-ink-navy">{info.terrain}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {matchingTours.map((t) => (
                        <Link
                          key={t.id}
                          to={`/tours/${t.slug}`}
                          className="rounded-[4px] border border-hairline bg-mist/60 px-3 py-1.5 text-xs font-medium text-ink-navy hover:bg-sun-gold transition-colors"
                        >
                          {t.title} ({t.durationDays}d)
                        </Link>
                      ))}
                    </div>

                    <Link
                      to={`/tours?region=${encodeURIComponent(dest.region)}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-sea-blue-ink hover:text-ink-navy"
                    >
                      <span>Browse {dest.region}</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
