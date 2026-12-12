import { useCallback, useState } from 'react';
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
import { isShutterPreloaderEnabled } from './data/siteConfig';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import type { PrimaryServiceId, SelectableServiceId } from './i18n/types';
import { ThemeProvider } from './theme/ThemeContext';

function CinematicShowroomApp() {
  const { t } = useLanguage();
  const { scrollToTarget } = useSmoothScroll();
  const [preloaderActive, setPreloaderActive] = useState(isShutterPreloaderEnabled);
  const [selectedServices, setSelectedServices] = useState<SelectableServiceId[]>([
    'mechanical',
  ]);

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

  const handleSelectStoryDivision = useCallback(
    (id: PrimaryServiceId) => {
      setSelectedServices((prev) => (prev.includes(id) ? prev : [...prev, id]));
      scrollToTarget('#booking');
    },
    [scrollToTarget],
  );

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setPreloaderActive(true);
  }, []);

  const handlePreloaderDone = useCallback(() => {
    setPreloaderActive(false);
  }, []);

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
