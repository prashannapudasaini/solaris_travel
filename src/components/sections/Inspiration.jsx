import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARTICLES } from '../../data/articles';
import { gsap, useGSAP } from '../../lib/gsap';
import { useMotion } from '../../hooks/useMotion';
import SectionHeader from '../ui/SectionHeader';
import LazyImage from '../ui/LazyImage';

export default function Inspiration({ onSelectArticle }) {
  const sectionRef = useRef(null);
  const { reducedMotion } = useMotion();

  useGSAP(
    () => {
      const cards = sectionRef.current.querySelectorAll('.article-card');
      if (reducedMotion) {
        gsap.set(cards, { clearProps: 'transform,opacity' });
        return;
      }

      gsap.fromTo(
        cards,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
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

  return (
    <section id="inspiration" ref={sectionRef} className="bg-sand py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Field notes"
          title="Practical guides before you pack"
          subtitle="Seasonal weather windows, luggage limits, and route elevation notes written by our trip leaders"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              className="article-card group flex flex-col justify-between rounded-[8px] border border-hairline bg-white overflow-hidden transition-colors hover:border-sea-blue/40"
            >
              <div>
                <LazyImage
                  src={article.image}
                  alt={article.alt}
                  placeholderColor={article.placeholderColor}
                  aspectClass="aspect-[16/10]"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-ink-muted">
                    <span className="rounded-[4px] bg-mist px-2 py-0.5 font-medium text-sea-blue-ink">
                      {article.category}
                    </span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-medium text-ink-navy leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-sea-blue-ink hover:text-ink-navy transition-colors"
                >
                  <span className="link-underline">Read guide</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
