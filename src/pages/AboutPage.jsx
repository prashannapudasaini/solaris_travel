import { ShieldCheck, MapPin, Users, Compass } from 'lucide-react';
import { WHY_GUARANTEES } from '../data/whySolaris';
import { usePageMeta } from '../hooks/usePageMeta';
import LazyImage from '../components/ui/LazyImage';
import Button from '../components/ui/Button';

const HUBS = [
  { city: 'London', role: 'Headquarters & 24/7 Operations Desk' },
  { city: 'Naples & Split', role: 'Mediterranean Walking & Boat Hub' },
  { city: 'Kyoto', role: 'Kansai Rail & Ryokan Logistics' },
  { city: 'Kathmandu', role: 'Himalayan & South Asia Partner Office' },
];

export default function AboutPage({ onOpenEnquire }) {
  usePageMeta(
    'About Solaris Holidays | Local Guides & Travel Standards',
    'Founded in 2012, Solaris Holidays runs small-group walking, cycling, and cultural tours led directly by local regional guides.'
  );

  return (
    <div className="bg-cream-gradient py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-sm font-medium text-sea-blue-ink">About Solaris Holidays</p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-ink-navy tracking-[-0.02em]">
              Built around daylight walks, local inns, and honest pacing
            </h1>
            <p className="text-base text-ink-secondary leading-relaxed">
              Started in 2012 by coastal trail leaders, Solaris Holidays replaces coach-bus checklists with small-group routes capped at 14 guests. Every path, boat skipper, and innkeeper is vetted directly by our regional teams.
            </p>
            <div className="pt-2">
              <Button variant="primary" onClick={() => onOpenEnquire({})}>
                Speak with a route planner
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <LazyImage
              src="/images/review-traveller.webp"
              alt="Solaris Holidays guests smiling near a stone coastal harbour"
              aspectClass="aspect-[4/3]"
              className="rounded-[8px] border border-hairline"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HUBS.map((hub) => (
            <div key={hub.city} className="rounded-[8px] border border-hairline bg-white p-5">
              <MapPin className="h-5 w-5 text-sea-blue-ink mb-2" strokeWidth={1.5} />
              <h2 className="text-lg font-semibold text-ink-navy">{hub.city}</h2>
              <p className="mt-1 text-sm text-ink-secondary">{hub.role}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[8px] border border-hairline bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-ink-navy mb-6">
            Our four booking guarantees
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_GUARANTEES.map((item) => (
              <div key={item.id} className="rounded-[8px] border border-hairline bg-sand/50 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-sea-blue-ink tabular-nums">
                  {item.number === '01' && <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />}
                  {item.number === '02' && <Users className="h-4 w-4" strokeWidth={1.5} />}
                  {item.number === '03' && <Compass className="h-4 w-4" strokeWidth={1.5} />}
                  {item.number === '04' && <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />}
                  <span>{item.number}</span>
                </div>
                <h3 className="mt-2 text-lg font-medium text-ink-navy">{item.title}</h3>
                <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
