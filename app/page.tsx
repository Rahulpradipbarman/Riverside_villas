import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ScrollSequenceSection from '@/components/ScrollSequenceSection';

import FeaturedProperty from '@/components/FeaturedProperty';
import PropertyGrid from '@/components/PropertyGrid';
import MobileShowcase from '@/components/MobileShowcase';
import StatsSection from '@/components/StatsSection';
import GlobalPresence from '@/components/GlobalPresence';
import Footer from '@/components/Footer';
import InteriorsExperience from '@/components/InteriorsExperience';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black">
        <HeroSection />

        {/* Cinematic Atmospheric Transition Zone */}
        <div className="relative w-full h-[80px] md:h-[120px] bg-black z-30 pointer-events-none">
          {/* Atmospheric blur and gradient fade overlay blending into the next section */}
          <div 
            className="absolute top-full left-0 w-full h-[120px] md:h-[160px] pointer-events-none"
            style={{
              background: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 40%, rgba(0,0,0,0) 100%)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              maskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)'
            }}
          />
        </div>

        <ScrollSequenceSection />
        <InteriorsExperience />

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
