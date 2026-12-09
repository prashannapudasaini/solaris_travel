import { useRef } from 'react';
import { WHY_GUARANTEES } from '../../data/whySolaris';
import { gsap, useGSAP } from '../../lib/gsap';
import { useMotion } from '../../hooks/useMotion';
import { HorizonMark } from '../ui/HorizonMark';
import Button from '../ui/Button';

export default function WhySolaris({ onOpenEnquire }) {
  const sectionRef = useRef(null);
  const { reducedMotion } = useMotion();

  useGSAP(
    () => {
      const rules = sectionRef.current.querySelectorAll('.guarantee-rule');
      const rows = sectionRef.current.querySelectorAll('.guarantee-row');

      if (reducedMotion) {
        gsap.set(rules, { scaleX: 1 });
        gsap.set(rows, { clearProps: 'transform,opacity' });
        return;
      }

      gsap.set(rules, { scaleX: 0, transformOrigin: 'left center' });
      rules.forEach((rule) => {
        gsap.to(rule, {
          scaleX: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rule,
            start: 'top 90%',
            once: true,
          },
        });
      });

      gsap.fromTo(
        rows,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section id="why-solaris" ref={sectionRef} className="bg-mist py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <HorizonMark />
            <p className="text-sm font-medium text-sea-blue-ink">Why Solaris Holidays</p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink-navy">
              Four commitments written into every booking
            </h2>
            <p className="text-base text-ink-secondary leading-relaxed">
              Clear cancellation windows, small group limits, and regional guides who stay reachable from airport pickup to final ferry.
            </p>
            <div className="pt-2">
              <Button variant="secondary" onClick={() => onOpenEnquire({})}>
                Speak with a route planner
              </Button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y-0">
              {WHY_GUARANTEES.map((item) => (
                <li key={item.id} className="guarantee-row py-5 first:pt-0">
                  <div
                    aria-hidden="true"
                    className="guarantee-rule h-px w-full bg-ink-navy/15 mb-5"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="text-sm font-medium text-sea-blue-ink tabular-nums">
                        {item.number}
                      </span>
                      <h3 className="text-lg font-medium text-ink-navy leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <div className="sm:col-span-7">
                      <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                        {item.description}
                      </p>
                      <p className="mt-2 text-xs font-medium text-sea-blue-ink">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div aria-hidden="true" className="guarantee-rule h-px w-full bg-ink-navy/15 mt-1" />
          </div>
        </div>
      </div>
    </section>
  );
}
