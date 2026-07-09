'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import SectionWrapper from '@/components/SectionWrapper';

interface SlideData {
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  imageUrl: string;
}

const slides: SlideData[] = [
  {
    title: 'Cliffside Sanctuary',
    subtitle: 'Oceanfront Collection',
    description: 'A contemporary oceanfront residence designed to merge panoramic sea views with timeless architectural precision.',
    accent: '#8BA7B8',
    imageUrl: '/images/featured/oceanfront.png',
  },
  {
    title: 'The Glass Pavilion',
    subtitle: 'Modern Minimalism',
    description: 'Uninterrupted transparency surrounded by ancient forests. A structural marvel that lives in perfect harmony with its environment.',
    accent: '#7A9E7E',
    imageUrl: '/images/featured/glass.png',
  },
  {
    title: 'Alpine Retreat',
    subtitle: 'Woodland Seclusion',
    description: 'A masterclass in timber and stone architecture, offering private sanctuary away from the world.',
    accent: '#4A5D23',
    imageUrl: '/images/featured/forest.png',
  },
  {
    title: 'Summit Chalet',
    subtitle: 'Winter Exclusivity',
    description: 'Pristine snowscapes meet warm, luxurious interiors in this ultimate high-altitude escape.',
    accent: '#B0C4DE',
    imageUrl: '/images/featured/snow.png',
  },
  {
    title: 'Dune House',
    subtitle: 'Desert Modernism',
    description: 'Sculptural concrete rising gracefully from shifting sands, honoring the vastness of the arid landscape.',
    accent: '#D4A955',
    imageUrl: '/images/featured/desert.png',
  },
  {
    title: 'Lakeside Manor',
    subtitle: 'Waterfront Serenity',
    description: 'Reflective architecture blending seamlessly with calm waters, creating a meditative luxury experience.',
    accent: '#5F9EA0',
    imageUrl: '/images/featured/lake.png',
  },
  {
    title: 'Villa Terra',
    subtitle: 'Mediterranean Heritage',
    description: 'Classic terracotta and sweeping arches updated with contemporary elegance for the modern connoisseur.',
    accent: '#C4956A',
    imageUrl: '/images/featured/mediterranean.png',
  },
  {
    title: 'Palm Residence',
    subtitle: 'Tropical Contemporary',
    description: 'Open-air pavilions connected by lush water features, redefining barefoot luxury.',
    accent: '#2E8B57',
    imageUrl: '/images/featured/tropical.png',
  },
];

export default function FeaturedProperty() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchEndX = useRef(0);
  const touchEndY = useRef(0);

  const SLIDE_DURATION = 6000;
  const TRANSITION_DURATION = 800;

  const goToSlide = useCallback(
    (index: number) => {
      if (isTransitioning || index === currentIndex) return;
      setIsTransitioning(true);
      setProgress(0);

      setTimeout(() => {
        setCurrentIndex(index);
        setTimeout(() => {
          setIsTransitioning(false);
        }, 50);
      }, TRANSITION_DURATION / 2);
    },
    [isTransitioning, currentIndex]
  );

  const goNext = useCallback(() => {
    const nextIndex = (currentIndex + 1) % slides.length;
    goToSlide(nextIndex);
  }, [currentIndex, goToSlide]);

  const goPrev = useCallback(() => {
    const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
    goToSlide(prevIndex);
  }, [currentIndex, goToSlide]);

  useEffect(() => {
    if (isPaused) return;

    progressRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 100 / (SLIDE_DURATION / 50);
      });
    }, 50);

    intervalRef.current = setInterval(() => {
      goNext();
    }, SLIDE_DURATION);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [currentIndex, isPaused, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchStartY.current = e.targetTouches[0].clientY;
    touchEndX.current = touchStartX.current;
    touchEndY.current = touchStartY.current;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
    touchEndY.current = e.targetTouches[0].clientY;
  };

  const handleTouchEnd = () => {
    const diffX = touchStartX.current - touchEndX.current;
    const diffY = touchStartY.current - touchEndY.current;
    
    if (Math.abs(diffX) > 60 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) goNext();
      else goPrev();
    }
  };

  const currentSlide = slides[currentIndex];

  return (
    <div id="featured" className="relative w-full bg-[#050505]">
      {/* Cinematic Top Fade Transition from Interiors section */}
      <div 
        className="absolute top-0 left-0 w-full h-[150px] md:h-[250px] pointer-events-none z-10"
        style={{
          background: 'linear-gradient(to bottom, #000000 0%, rgba(0,0,0,0.6) 40%, transparent 100%)'
        }}
      />
      
      <SectionWrapper 
        theme="secondary" 
        withPadding={false} 
        className="min-h-screen lg:h-screen w-full relative z-20 !bg-transparent overflow-hidden"
      >
        <div
          className="w-full min-h-full flex flex-col"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Background accent wash */}
          <div
            className="absolute inset-0 z-0 transition-colors duration-[800ms] ease-in-out pointer-events-none opacity-40"
            style={{
              background: `radial-gradient(ellipse at 75% 50%, ${currentSlide.accent}33 0%, transparent 70%)`,
            }}
          />

          <div className="flex-1 w-full flex flex-col lg:flex-row items-center relative z-10 px-8 md:px-16 lg:px-24 pt-20 pb-8 lg:pb-0">
            {/* Left: Text Content */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center pr-0 lg:pr-16 mb-12 lg:mb-0 h-full">
              <div className="max-w-xl">
                {/* Section Header */}
                <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-accent-beige font-semibold mb-12 block">
                  Featured Masterpiece
                </span>

                {/* Collection number */}
                <div
                  className={`flex items-center gap-4 mb-6 transition-all duration-[400ms] ${
                    isTransitioning ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
                  }`}
                >
                  <span className="w-12 h-[1px] bg-white/30" />
                  <span className="text-xs tracking-widest text-white/50 font-mono">
                    {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Title */}
                <h2
                  className={`text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-tight mb-4 transition-all duration-[400ms] delay-75 ${
                    isTransitioning ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
                  }`}
                >
                  {currentSlide.title}
                </h2>

                {/* Subtitle */}
                <p
                  className={`text-sm md:text-base tracking-[0.2em] uppercase font-semibold mb-6 transition-all duration-[400ms] delay-100 ${
                    isTransitioning ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
                  }`}
                  style={{ color: currentSlide.accent }}
                >
                  {currentSlide.subtitle}
                </p>

                {/* Description */}
                <p
                  className={`text-base md:text-lg text-white/70 font-light leading-relaxed mb-12 transition-all duration-[400ms] delay-150 ${
                    isTransitioning ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
                  }`}
                >
                  {currentSlide.description}
                </p>

                {/* Navigation Arrows */}
                <div className="hidden md:flex items-center gap-4">
                  <button
                    onClick={goPrev}
                    className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors duration-300"
                    aria-label="Previous slide"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={goNext}
                    className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors duration-300"
                    aria-label="Next slide"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Image */}
            <div className="w-full lg:w-1/2 h-[50vh] lg:h-[70vh] relative">
              <div
                className={`w-full h-full relative overflow-hidden transition-all duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${
                  isTransitioning ? 'scale-[0.98] opacity-0' : 'scale-100 opacity-100'
                }`}
              >
                <img
                  src={currentSlide.imageUrl}
                  alt={currentSlide.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${currentSlide.accent}22 0%, transparent 50%)`,
                  }}
                />
              </div>

              {/* Decorative frame corners */}
              <div 
                className={`absolute top-0 left-0 w-8 h-8 border-t border-l transition-colors duration-[800ms] ${isTransitioning ? 'opacity-0' : 'opacity-100'}`} 
                style={{ borderColor: currentSlide.accent }} 
              />
              <div 
                className={`absolute bottom-0 right-0 w-8 h-8 border-b border-r transition-colors duration-[800ms] ${isTransitioning ? 'opacity-0' : 'opacity-100'}`} 
                style={{ borderColor: currentSlide.accent }} 
              />
            </div>
          </div>

          {/* Progress Indicators */}
          <div className="relative lg:absolute bottom-0 left-0 w-full h-auto lg:h-24 flex items-center px-8 md:px-16 lg:px-24 py-8 lg:py-0 gap-4 z-20 overflow-x-auto flex-nowrap [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className="flex-none w-32 md:w-40 lg:flex-1 lg:w-auto flex flex-col gap-2 group"
                aria-label={`Go to slide ${index + 1}`}
              >
                <div className="w-full h-[2px] bg-white/10 relative overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full transition-all duration-[50ms] ease-linear"
                    style={{
                      width: index === currentIndex ? `${progress}%` : index < currentIndex ? '100%' : '0%',
                      backgroundColor: index === currentIndex ? currentSlide.accent : 'rgba(255,255,255,0.4)',
                    }}
                  />
                </div>
                <span 
                  className={`text-[8px] md:text-[10px] uppercase tracking-widest text-left transition-colors duration-300 ${
                    index === currentIndex ? 'text-white' : 'text-white/30 group-hover:text-white/60'
                  }`}
                >
                  {slide.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
