import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DESTINATIONS } from '../../data/destinations';
import { useCurrency } from '../../hooks/useCurrency';
import { gsap, useGSAP } from '../../lib/gsap';
import SectionHeader from '../ui/SectionHeader';

const SHARDS = [
  { key: 'tl', clip: 'inset(0% 49.5% 49.5% 0%)', x: -46, y: -38, rot: -6, mX: -22, mY: -18 },
  { key: 'tr', clip: 'inset(0% 0% 49.5% 49.5%)', x: 46, y: -32, rot: 5, mX: 22, mY: -18 },
  { key: 'bl', clip: 'inset(49.5% 49.5% 0% 0%)', x: -42, y: 38, rot: 5, mX: -22, mY: 18 },
  { key: 'br', clip: 'inset(49.5% 0% 0% 49.5%)', x: 48, y: 34, rot: -6, mX: 22, mY: 18 },
];

export default function TrendingDestinations({ onSelectRegion }) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const { formatPrice } = useCurrency();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const tiles = gridRef.current.querySelectorAll('.dest-tile');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 95%',
            end: 'center 52%',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        tiles.forEach((tile, idx) => {
          const scatter = DESTINATIONS[idx]?.scatter;
          const shards = tile.querySelectorAll('.dest-shard');
          const overlay = tile.querySelector('.dest-overlay');
          if (!scatter) return;

          tl.fromTo(
            tile,
            {
              x: scatter.x,
              y: scatter.y,
              rotation: scatter.rotation,
              scale: 0.9,
              opacity: 0.35,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: 1,
              ease: 'power2.out',
              force3D: true,
            },
            idx * 0.02
          );

          shards.forEach((shardEl, sIdx) => {
            const sh = SHARDS[sIdx];
            tl.fromTo(
              shardEl,
              {
                x: sh.x,
                y: sh.y,
                rotation: sh.rot,
                scale: 0.86,
              },
              {
                x: 0,
                y: 0,
                rotation: 0,
                scale: 1,
                duration: 1,
                ease: 'power2.out',
                force3D: true,
              },
              idx * 0.02
            );
          });

          if (overlay) {
            tl.fromTo(
              overlay,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
              0.65
            );
          }
        });
      });

      mm.add('(max-width: 767px)', () => {
        const tiles = gridRef.current.querySelectorAll('.dest-tile');

        tiles.forEach((tile, idx) => {
          const scatter = DESTINATIONS[idx]?.scatter;
          const shards = tile.querySelectorAll('.dest-shard');
          const overlay = tile.querySelector('.dest-overlay');
          if (!scatter) return;

          const tileTl = gsap.timeline({
            scrollTrigger: {
              trigger: tile,
              start: 'top 95%',
              end: 'top 55%',
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });

          tileTl.fromTo(
            tile,
            { x: scatter.mobileX, y: 24, opacity: 0.4 },
            { x: 0, y: 0, opacity: 1, duration: 1, ease: 'power2.out', force3D: true },
            0
          );

          shards.forEach((shardEl, sIdx) => {
            const sh = SHARDS[sIdx];
            tileTl.fromTo(
              shardEl,
              { x: sh.mX, y: sh.mY, rotation: sh.rot * 0.6, scale: 0.88 },
              { x: 0, y: 0, rotation: 0, scale: 1, duration: 1, ease: 'power2.out', force3D: true },
              0
            );
          });

          if (overlay) {
            tileTl.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.65);
          }
        });
      });


      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="destinations"
      aria-labelledby="heading-destinations"
      ref={sectionRef}
      className="relative z-0 bg-white py-12 lg:py-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="heading-destinations"
          kicker="Popular travel destinations"
          title="Top holiday destinations for 2027"
          subtitle="Pick a destination to view matching small-group tours and walking holidays"
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 auto-rows-[220px] md:grid-cols-2 md:auto-rows-[230px] lg:grid-cols-12 lg:grid-rows-[220px_220px_210px] gap-3"
        >
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => onSelectRegion(dest.region)}
              className={`dest-tile group relative h-full w-full overflow-visible rounded-[8px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sea-blue ${dest.gridClass}`}
            >
              {/* 4 micro-shards that fuse cleanly together into the locked mosaic */}
              <div className="absolute inset-0 rounded-[8px] overflow-hidden border border-hairline">
                {SHARDS.map((shard) => (
                  <div
                    key={shard.key}
                    className="dest-shard absolute inset-0"
                    style={{
                      clipPath: shard.clip,
                      backgroundColor: dest.placeholderColor,
                    }}
                  >
                    <img
                      src={dest.image}
                      alt={shard.key === 'tl' ? dest.alt : ''}
                      aria-hidden={shard.key !== 'tl'}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                ))}

                {/* Overlay scrim + metadata */}
                <div className="dest-overlay pointer-events-none absolute inset-0">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(15,42,67,0.06) 24%, rgba(15,42,67,0.55) 66%, rgba(15,42,67,0.92) 100%)',
                    }}
                  />

                  <span className="absolute left-4 top-4 rounded-[4px] bg-ink-navy/75 px-2.5 py-1 text-xs font-medium text-white tabular-nums">
                    {dest.tourCount} tours
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-lg sm:text-xl font-medium text-white leading-snug truncate">
                        {dest.name}
                      </h3>
                      <p className="mt-1 text-sm text-sand tabular-nums">
                        From {formatPrice(dest.fromPriceUsd)}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-white text-ink-navy transition-colors group-hover:bg-sun-gold">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

    </section>
  );
}
