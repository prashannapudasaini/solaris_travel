import { useRef } from 'react';
import { SITE } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { useMotion } from '../../hooks/useMotion';

export default function TrustStrip() {
  const stripRef = useRef(null);
  const { reducedMotion } = useMotion();

  useGSAP(
    () => {
      const counters = stripRef.current.querySelectorAll('[data-counter]');

      if (reducedMotion) {
        counters.forEach((el) => {
          const target = Number(el.dataset.target);
          const decimals = Number(el.dataset.decimals || 0);
          const suffix = el.dataset.suffix || '';
          const formatted =
            decimals > 0
              ? target.toFixed(decimals)
              : target.toLocaleString('en-US');
          el.textContent = `${formatted}${suffix}`;
        });
        return;
      }

      counters.forEach((el) => {
        const target = Number(el.dataset.target);
        const decimals = Number(el.dataset.decimals || 0);
        const suffix = el.dataset.suffix || '';
        const state = { val: 0 };

        gsap.to(state, {
          val: target,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stripRef.current,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            const formatted =
              decimals > 0
                ? state.val.toFixed(decimals)
                : Math.round(state.val).toLocaleString('en-US');
            el.textContent = `${formatted}${suffix}`;
          },
        });
      });
    },
    { scope: stripRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      ref={stripRef}
      aria-label="Trust metrics"
      className="bg-sand pb-12 lg:pb-14 border-b border-hairline"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pt-2">
          {SITE.trustStats.map((stat) => {
            const initialFormatted =
              stat.decimals > 0
                ? stat.value.toFixed(stat.decimals)
                : stat.value.toLocaleString('en-US');
            return (
              <div
                key={stat.id}
                className="border-l-2 border-sea-blue/35 pl-4 py-1"
              >
                <p
                  data-counter="true"
                  data-target={stat.value}
                  data-decimals={stat.decimals}
                  data-suffix={stat.suffix}
                  className="text-2xl sm:text-3xl font-semibold text-ink-navy tabular-nums leading-none"
                >
                  {initialFormatted}
                  {stat.suffix}
                </p>
                <p className="mt-2 text-sm font-medium text-ink-navy">{stat.label}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{stat.note}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
