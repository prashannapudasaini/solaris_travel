import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../../data/faqs';
import Button from '../ui/Button';

export default function FaqSection({ onOpenEnquire }) {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <section id="faq" className="bg-mist py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-sm font-medium text-sea-blue-ink">Common questions</p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink-navy">
              Booking, payments, and trip cover
            </h2>
            <p className="text-base text-ink-secondary leading-relaxed">
              Practical answers on deposits, 30-day cancellation rules, visa preparation, and group rates.
            </p>
            <div className="rounded-[8px] border border-hairline bg-white p-4">
              <p className="text-sm font-semibold text-ink-navy">Need specific route advice</p>
              <p className="mt-1 text-xs text-ink-secondary leading-relaxed">
                Ask about single-room supplements, e-bike availability, or private family dates.
              </p>
              <div className="mt-3">
                <Button variant="outline" size="sm" onClick={() => onOpenEnquire({})}>
                  Ask a specialist
                </Button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-[8px] border border-hairline bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-ink-navy hover:bg-sand/50 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-sea-blue-ink transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`${faq.id}-panel`}
                      className="px-5 pb-5 pt-1 text-sm sm:text-base text-ink-secondary leading-relaxed border-t border-hairline"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
