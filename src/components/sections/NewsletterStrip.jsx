import { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import Button from '../ui/Button';

export default function NewsletterStrip() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section aria-label="Newsletter signup" className="bg-white py-12 lg:py-14 border-t border-hairline">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[8px] border border-hairline bg-sand p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-script text-xl text-sea-blue-ink mb-1">
              Seasonal dispatch
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em] text-ink-navy">
              New departure dates and shoulder-season guides once a month
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Zero daily promotions. Unsubscribe with a single click.
            </p>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-[8px] border border-pine/25 bg-pine-tint px-4 py-3 text-sm font-medium text-pine">
              <CheckCircle2 className="h-5 w-5 shrink-0" strokeWidth={1.5} />
              <span>Subscribed to the monthly dispatch (demo mockup)</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:min-w-[420px]"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="relative flex-1">
                <Mail
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <input
                  id="newsletter-email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-11 w-full rounded-[8px] border border-hairline bg-white pl-9 pr-3 text-base sm:text-sm text-ink-navy focus:border-sea-blue focus:outline-none"
                />
              </div>
              <Button type="submit" variant="primary" className="h-11 shrink-0">
                Subscribe
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
