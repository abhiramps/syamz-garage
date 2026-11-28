import { useCallback, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { LanguageProvider } from './i18n/LanguageContext';
import type { PrimaryServiceId, SelectableServiceId } from './i18n/types';

function SyamzGarageContent() {
  const [selectedServices, setSelectedServices] = useState<SelectableServiceId[]>([
    'mechanical',
  ]);

  const handleToggleService = useCallback(
    (id: SelectableServiceId, scrollToBooking = false) => {
      setSelectedServices((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      );

      if (scrollToBooking) {
        const el = document.getElementById('booking');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [],
  );

  const handleQuickSelectPrimary = useCallback((id: PrimaryServiceId) => {
    setSelectedServices((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  return (
    <div className="min-h-dvh flex flex-col bg-[#0B0C0E]">
      <Header />
      <main className="flex-1">
        <Hero onQuickSelectService={handleQuickSelectPrimary} />
        <ServicesSection
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
        />
        <WhyChooseSection />
        <BookingSection
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          onSetServices={setSelectedServices}
        />
        <LocationSection />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <SyamzGarageContent />
    </LanguageProvider>
  );
}

export default App;
