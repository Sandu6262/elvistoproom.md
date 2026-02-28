import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import BeersSection from '@/components/BeersSection';
import FoodSection from '@/components/FoodSection';
import EventsSection from '@/components/EventsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <BeersSection />
      <FoodSection />
      <EventsSection />
      <Footer />
    </>
  );
}
