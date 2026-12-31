import { useState } from 'react';
import { PROGRAMS, WHATSAPP_NUMBER } from './data/nutritionData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProgramsSection from './components/ProgramsSection';
import FocusAreas from './components/FocusAreas';
import PhilosophyBand from './components/PhilosophyBand';
import FounderSection from './components/FounderSection';
import WhyChooseUs from './components/WhyChooseUs';
import OliveFeatureBand from './components/OliveFeatureBand';
import MealGallery from './components/MealGallery';
import BookingSection from './components/BookingSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';
import WhatsAppButton from './components/WhatsAppButton';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ServicesPage from './pages/ServicesPage';
import PackagesPage from './pages/PackagesPage';

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const serviceMatch = pathname.match(/^\/services\/([^/]+)$/);
  const currentService = serviceMatch
    ? PROGRAMS.find((program) => program.slug === serviceMatch[1])
    : null;
  const requestedService = new URLSearchParams(window.location.search).get('service');
  const requestedProgram = PROGRAMS.find(
    (program) => program.slug === requestedService || program.title === requestedService
  );
  const [selectedProgram, setSelectedProgram] = useState(requestedProgram?.title || '');
  const [lightboxItem, setLightboxItem] = useState(null);

  const handleSelectProgram = (programTitle) => {
    setSelectedProgram(programTitle);
    const el = document.getElementById('book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWhatsApp = (customMessage) => {
    const msg =
      customMessage ||
      'Hi Nutrition with Care! I would like to book a nutrition consultation.';
    if (WHATSAPP_NUMBER) {
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else {
      const el = document.getElementById('book');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-blush text-ink">
      <Navbar />
      <main>
        {pathname === '/' ? (
          <>
            <Hero />
            <ProgramsSection onSelectProgram={handleSelectProgram} />
            <FocusAreas />
            <PhilosophyBand />
            <FounderSection />
            <WhyChooseUs />
            <OliveFeatureBand />
            <MealGallery onOpenLightbox={setLightboxItem} />
            <BookingSection
              selectedProgram={selectedProgram}
              onWhatsApp={handleWhatsApp}
            />
            <TestimonialsSection />
          </>
        ) : pathname === '/about' ? (
          <AboutPage />
        ) : pathname === '/services' ? (
          <ServicesPage />
        ) : pathname === '/packages' ? (
          <PackagesPage />
        ) : pathname === '/contact' ? (
          <ContactPage selectedProgram={selectedProgram} onWhatsApp={handleWhatsApp} />
        ) : serviceMatch && currentService ? (
          <ServiceDetailPage program={currentService} />
        ) : (
          <NotFoundPage />
        )}
      </main>
      <Footer />
      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
      <WhatsAppButton onClick={() => handleWhatsApp()} />
    </div>
  );
}
