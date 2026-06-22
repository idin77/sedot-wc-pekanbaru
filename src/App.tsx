import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PartnerTrustStrip from './components/PartnerTrustStrip';
import Services from './components/Services';
import StatsStrip from './components/StatsStrip';
import Testimonials from './components/Testimonials';
import ServiceArea from './components/ServiceArea';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTopButton from './components/BackToTopButton';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto p-4 grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
        <main>
          <Hero />
          <PartnerTrustStrip />
          <Services />
          <StatsStrip />
          <Testimonials />
          <ServiceArea />
          <Gallery />
          <FAQ />
          <ContactForm />
        </main>
        <aside>
          <Sidebar />
        </aside>
      </div>
      <Footer />
      <WhatsAppButton />
      <BackToTopButton />
    </div>
  );
}
