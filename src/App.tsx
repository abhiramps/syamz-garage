import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { CinematicHeader } from './components/CinematicHeader';
import { CinematicLocationFooter } from './components/CinematicLocationFooter';
import { FaqSection } from './components/FaqSection';
import { GlassBookingSection } from './components/GlassBookingSection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { ParallaxHero } from './components/ParallaxHero';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ShutterPreloader } from './components/ShutterPreloader';
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from './components/SmoothScrollProvider';
import { StandardStorySection } from './components/StandardStorySection';
import { VisualServicesShowcase } from './components/VisualServicesShowcase';
import {
  ARABIC_PREFIX,
  PRIVACY_POLICY_PATH,
  stripLocalePrefix,
} from './data/seoRoutes';
import {
  isShutterPreloaderEnabled,
  markShutterPreloaderSeen,
} from './data/siteConfig';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import type { PrimaryServiceId, SelectableServiceId } from './i18n/types';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ThemeProvider } from './theme/ThemeContext';
import { applyClientSeoMeta } from './utils/seo';

const subscribeNoop = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function CinematicShowroomApp() {
  const { language, t } = useLanguage();
  const { scrollToTarget } = useSmoothScroll();
  const location = useLocation();
  const isClient = useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [preloaderDismissed, setPreloaderDismissed] = useState(false);
  const [preloaderReplayRequested, setPreloaderReplayRequested] = useState(false);
  const [selectedServices, setSelectedServices] = useState<SelectableServiceId[]>([
    'mechanical',
  ]);

  const basePath = stripLocalePrefix(location.pathname);
  const prevBasePathRef = useRef(basePath);

  const preloaderActive =
    isClient &&
    !preloaderDismissed &&
    (preloaderReplayRequested ||
      (basePath === '/' && isShutterPreloaderEnabled()));

  useEffect(() => {
    applyClientSeoMeta(location.pathname, language);
  }, [location.pathname, language]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const baseChanged = prevBasePathRef.current !== basePath;
    prevBasePathRef.current = basePath;

    if (location.hash) {
      const targetId = location.hash;
      const timer = window.setTimeout(() => {
        scrollToTarget(targetId);
      }, 60);
      return () => window.clearTimeout(timer);
    }
    if (baseChanged) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [basePath, location.hash, scrollToTarget]);

  const handleToggleService = useCallback(
    (id: SelectableServiceId, scrollToBooking = false) => {
      setSelectedServices((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      );
      if (scrollToBooking) {
        scrollToTarget('#booking');
      }
    },
    [scrollToTarget],
  );

  const handleBookSpecificService = useCallback(
    (id: SelectableServiceId) => {
      setSelectedServices((prev) => (prev.includes(id) ? prev : [...prev, id]));
      scrollToTarget('#booking');
    },
    [scrollToTarget],
  );

  const handleSelectServiceForBooking = useCallback((id: SelectableServiceId) => {
    setSelectedServices((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleSelectStoryDivision = useCallback(
    (id: PrimaryServiceId) => {
      setSelectedServices((prev) => (prev.includes(id) ? prev : [...prev, id]));
      scrollToTarget('#booking');
    },
    [scrollToTarget],
  );

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setPreloaderDismissed(false);
    setPreloaderReplayRequested(true);
  }, []);

  const handlePreloaderDone = useCallback(() => {
    markShutterPreloaderSeen();
    setPreloaderDismissed(true);
    setPreloaderReplayRequested(false);
  }, []);

  const homePageContent = (
    <>
      <ParallaxHero introDone={!preloaderActive} />
      <StandardStorySection onSelectDivision={handleSelectStoryDivision} />
      <VisualServicesShowcase
        selectedServices={selectedServices}
        onToggleService={handleToggleService}
        onBookSpecificService={handleBookSpecificService}
      />
      <BeforeAfterSlider onBookService={handleBookSpecificService} />
      <GlassBookingSection
        selectedServices={selectedServices}
        onToggleService={handleToggleService}
        onSetServices={setSelectedServices}
      />
      <FaqSection />
    </>
  );

  return (
    <div className="min-h-dvh flex flex-col bg-[#F8F9FA] text-[#0B0C0E] dark:bg-[#07080A] dark:text-white transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-full focus:bg-[#E11D2A] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white focus:shadow-lg"
      >
        {t.meta.skipToContent}
      </a>
      <ScrollProgressBar />
      <ShutterPreloader active={preloaderActive} onComplete={handlePreloaderDone} />
      <CinematicHeader />
      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={homePageContent} />
          <Route path={ARABIC_PREFIX} element={homePageContent} />
          <Route
            path="/services/:slug"
            element={
              <ServiceDetailPage
                onSelectServiceForBooking={handleSelectServiceForBooking}
              />
            }
          />
          <Route
            path={`${ARABIC_PREFIX}/services/:slug`}
            element={
              <ServiceDetailPage
                onSelectServiceForBooking={handleSelectServiceForBooking}
              />
            }
          />
          <Route path={PRIVACY_POLICY_PATH} element={<PrivacyPolicyPage />} />
          <Route
            path={`${ARABIC_PREFIX}${PRIVACY_POLICY_PATH}`}
            element={<PrivacyPolicyPage />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <CinematicLocationFooter onReplayIntro={handleReplayIntro} />
      </main>
      <MobileStickyBar />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <SmoothScrollProvider>
          <CinematicShowroomApp />
        </SmoothScrollProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
