import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ScrollSequenceSection from '@/components/ScrollSequenceSection';
import FeaturedProperty from '@/components/FeaturedProperty';
import PropertyGrid from '@/components/PropertyGrid';
import MobileShowcase from '@/components/MobileShowcase';
import StatsSection from '@/components/StatsSection';
import GlobalPresence from '@/components/GlobalPresence';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black">
        <HeroSection />
        <ScrollSequenceSection />
        <FeaturedProperty />
        <PropertyGrid />
        <MobileShowcase />
        <StatsSection />
        <GlobalPresence />
        <Footer />
      </main>
    </>
  );
}



