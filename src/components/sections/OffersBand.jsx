import { useRef, useState } from 'react';
import { Calendar, Check, Copy } from 'lucide-react';
import { OFFERS } from '../../data/offers';
import { useCurrency } from '../../hooks/useCurrency';
import { useMotion } from '../../hooks/useMotion';
import { gsap, useGSAP } from '../../lib/gsap';
import SectionHeader from '../ui/SectionHeader';
import LazyImage from '../ui/LazyImage';
import Button from '../ui/Button';

export default function OffersBand({ onExploreOffer }) {
  const sectionRef = useRef(null);
  const [copiedId, setCopiedId] = useState(null);
  const { formatPrice } = useCurrency();
  const { reducedMotion } = useMotion();

  useGSAP(
    () => {
      const cards = sectionRef.current.querySelectorAll('.offer-card');
      if (reducedMotion) {
        gsap.set(cards, { clearProps: 'transform,opacity' });
        return;
      }

      gsap.fromTo(
        cards,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  const handleCopy = async (offer) => {
    try {
      await navigator.clipboard.writeText(offer.code);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    setCopiedId(offer.id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === offer.id ? null : prev));
    }, 2200);
  };

  return (
    <section id="deals" ref={sectionRef} className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Shared SVG wave clip path for the signature horizon detail */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <clipPath id="solaris-wave-edge" clipPathUnits="objectBoundingBox">
              <path d="M0,0 L1,0 L1,0.92 C0.78,0.85 0.56,1 0.34,0.94 C0.18,0.89 0.08,0.94 0,0.98 Z" />
            </clipPath>
          </defs>
        </svg>

        <SectionHeader
          kicker="Seasonal offers"
          title="Early booking savings and group credits"
          subtitle="Apply either code during an enquiry or departure reservation before the listed closing date"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {OFFERS.map((offer) => {
            const isCopied = copiedId === offer.id;
            return (
              <article
                key={offer.id}
                className="offer-card group flex flex-col sm:flex-row overflow-hidden rounded-[8px] border border-hairline bg-sand"
              >
                <div
                  className="sm:w-5/12 shrink-0 bg-ink-navy/5"
                  style={
                    offer.useWaveMask
                      ? { clipPath: 'url(#solaris-wave-edge)' }
                      : undefined
                  }
                >
                  <LazyImage
                    src={offer.image}
                    alt={offer.alt}
                    placeholderColor={offer.placeholderColor}
                    aspectClass="aspect-[16/10] sm:aspect-auto sm:h-full"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="rounded-[4px] bg-sun-gold-tint px-2 py-1 font-medium text-ink-navy">
                        {offer.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-ink-muted tabular-nums">
                        <Calendar className="h-4 w-4" strokeWidth={1.5} />
                        {offer.endsLabel}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-medium text-ink-navy leading-snug">
                      {offer.creditUsd
                        ? `Receive ${formatPrice(offer.creditUsd)} trip credit per group on custom departures`
                        : offer.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                      {offer.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopy(offer)}
                      aria-label={`Copy promo code ${offer.code}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-dashed border-sea-blue/60 bg-white px-3 py-2 text-xs font-medium text-ink-navy hover:bg-mist transition-colors tabular-nums"
                    >
                      <span>{offer.code}</span>
                      {isCopied ? (
                        <Check className="h-4 w-4 text-pine" strokeWidth={1.5} />
                      ) : (
                        <Copy className="h-4 w-4 text-sea-blue-ink" strokeWidth={1.5} />
                      )}
                      <span className="font-normal text-ink-muted">
                        {isCopied ? 'Copied' : 'Copy'}
                      </span>
                    </button>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onExploreOffer(offer)}
                      className="min-h-[44px]"
                    >
                      View eligible tours
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
