import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ScrollTrigger } from './lib/gsap';
import { MotionProvider } from './hooks/useMotion';
import { LenisProvider } from './hooks/useLenis';
import { CurrencyProvider } from './hooks/useCurrency';
import Preloader from './components/ui/Preloader';
import UtilityBar from './components/layout/UtilityBar';
import Header from './components/layout/Header';
import MobileMenu from './components/layout/MobileMenu';
import Footer from './components/layout/Footer';
import EnquireModal from './components/ui/EnquireModal';
import ManageBookingModal from './components/ui/ManageBookingModal';
import SignInModal from './components/ui/SignInModal';
import ArticleModal from './components/ui/ArticleModal';
import HomePage from './pages/HomePage';
import ToursPage from './pages/ToursPage';
import TripDetailPage from './pages/TripDetailPage';
import DestinationsPage from './pages/DestinationsPage';
import DealsPage from './pages/DealsPage';
import GroupTravelPage from './pages/GroupTravelPage';
import PlanTripPage from './pages/PlanTripPage';
import AboutPage from './pages/AboutPage';

function ScrollReset() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
      }
    } else {
      window.scrollTo(0, 0);
    }
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const [language, setLanguage] = useState('English');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [manageBookingOpen, setManageBookingOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [enquireContext, setEnquireContext] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    let timer = null;
    const refresh = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh);
    }

    const onImageLoad = (e) => {
      if (e.target && e.target.tagName === 'IMG') {
        refresh();
      }
    };

    window.addEventListener('load', refresh);
    document.addEventListener('load', onImageLoad, true);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', refresh);
      document.removeEventListener('load', onImageLoad, true);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-cream-gradient text-ink-navy">
      <ScrollReset />
      <Preloader />

      <UtilityBar
        language={language}
        onLanguageChange={setLanguage}
        onOpenManageBooking={() => setManageBookingOpen(true)}
      />

      <Header
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onOpenSignIn={() => setSignInOpen(true)}
        onOpenEnquire={(ctx) => setEnquireContext(ctx)}
      />

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenSignIn={() => setSignInOpen(true)}
        onOpenEnquire={(ctx) => setEnquireContext(ctx)}
        onOpenManageBooking={() => setManageBookingOpen(true)}
        language={language}
        onLanguageChange={setLanguage}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenEnquire={(ctx) => setEnquireContext(ctx)}
                onSelectArticle={(article) => setSelectedArticle(article)}
              />
            }
          />
          <Route path="/tours" element={<ToursPage />} />
          <Route
            path="/tours/:slug"
            element={<TripDetailPage onOpenEnquire={(ctx) => setEnquireContext(ctx)} />}
          />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/deals" element={<DealsPage />} />
          <Route
            path="/group-travel"
            element={<GroupTravelPage onOpenEnquire={(ctx) => setEnquireContext(ctx)} />}
          />
          <Route path="/plan-a-trip" element={<PlanTripPage />} />
          <Route
            path="/about"
            element={<AboutPage onOpenEnquire={(ctx) => setEnquireContext(ctx)} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer
        onOpenManageBooking={() => setManageBookingOpen(true)}
        onOpenEnquire={(ctx) => setEnquireContext(ctx)}
      />

      <EnquireModal
        isOpen={Boolean(enquireContext)}
        onClose={() => setEnquireContext(null)}
        initialContext={enquireContext || {}}
      />
      <ManageBookingModal
        isOpen={manageBookingOpen}
        onClose={() => setManageBookingOpen(false)}
      />
      <SignInModal
        isOpen={signInOpen}
        onClose={() => setSignInOpen(false)}
      />
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onEnquire={(ctx) => setEnquireContext(ctx)}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionProvider>
        <CurrencyProvider>
          <LenisProvider>
            <AppShell />
          </LenisProvider>
        </CurrencyProvider>
      </MotionProvider>
    </BrowserRouter>
  );
}
