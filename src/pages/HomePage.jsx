import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { useLenis } from '../hooks/useLenis';
import { usePageMeta } from '../hooks/usePageMeta';
import Hero from '../components/sections/Hero';
import TrustStrip from '../components/sections/TrustStrip';
import TrendingDestinations from '../components/sections/TrendingDestinations';
import FeaturedTours from '../components/sections/FeaturedTours';
import TravelStyles from '../components/sections/TravelStyles';
import SolarisHorizonInteractive from '../components/sections/SolarisHorizonInteractive';
import OffersBand from '../components/sections/OffersBand';
import PlanYourTrip from '../components/sections/PlanYourTrip';
import WhySolaris from '../components/sections/WhySolaris';
import Reviews from '../components/sections/Reviews';
import Inspiration from '../components/sections/Inspiration';
import FaqSection from '../components/sections/FaqSection';
import NewsletterStrip from '../components/sections/NewsletterStrip';

export default function HomePage({ onOpenEnquire, onSelectArticle }) {
  usePageMeta(
    'Solaris Holidays | Guided Tours, Holiday Packages & Custom Trips',
    'Book small-group guided tours, walking holidays, island boat trips, and custom travel packages across Europe, Japan, Morocco, and Patagonia with Solaris Holidays.'
  );

  const [tourFilter, setTourFilter] = useState(null);
  const { scrollTo } = useLenis();
  const navigate = useNavigate();
  const destOverlapRef = useRef(null);
  const destPinRef = useRef(null);
  const destInnerRef = useRef(null);
  const toursWrapRef = useRef(null);

  useGSAP(
    () => {
      if (!destPinRef.current || !destInnerRef.current || !toursWrapRef.current) return;

      ScrollTrigger.create({
        trigger: destPinRef.current,
        start: 'bottom bottom',
        end: () => '+=' + Math.round(window.innerHeight * 0.95),
        pin: true,
        pinSpacing: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });

      gsap.fromTo(
        destInnerRef.current,
        { scale: 1, opacity: 1 },
        {
          scale: 0.97,
          opacity: 0.65,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: toursWrapRef.current,
            start: 'top 95%',
            end: 'top 15%',
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        }
      );
    },
    { scope: destOverlapRef }
  );

  const handleFilterToTours = (nextFilter) => {
    setTourFilter(nextFilter);
    scrollTo('#tours');
  };

  const handleExploreStyle = (styleTitle) => {
    navigate(`/tours?style=${encodeURIComponent(styleTitle)}`);
  };

  return (
    <>
      <Hero
        onSearch={handleFilterToTours}
        onCustomTrip={(ctx) => onOpenEnquire(ctx)}
      />
      <TrustStrip />
      <div ref={destOverlapRef} className="relative">
        <div ref={destPinRef} className="relative z-0">
          <div ref={destInnerRef}>
            <TrendingDestinations
              onSelectRegion={(region) => handleFilterToTours({ region })}
            />
          </div>
        </div>
        <div ref={toursWrapRef} className="relative z-20">
          <FeaturedTours
            activeFilter={tourFilter}
            onClearFilter={() => setTourFilter(null)}
          />
        </div>
      </div>
      <TravelStyles onSelectStyle={handleExploreStyle} />
      <SolarisHorizonInteractive onOpenEnquire={(ctx) => onOpenEnquire(ctx)} />
      <OffersBand
        onExploreOffer={(offer) => navigate(`/tours?region=${encodeURIComponent(offer.targetRegion)}`)}
      />
      <PlanYourTrip onOpenEnquire={(ctx) => onOpenEnquire(ctx)} />
      <WhySolaris onOpenEnquire={(ctx) => onOpenEnquire(ctx)} />
      <Reviews />
      <Inspiration onSelectArticle={(article) => onSelectArticle(article)} />
      <FaqSection onOpenEnquire={(ctx) => onOpenEnquire(ctx)} />
      <NewsletterStrip />
    </>
  );
}
