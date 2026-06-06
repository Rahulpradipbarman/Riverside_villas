'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useImagePreloader } from '@/hooks/useImagePreloader';
import { EASE_LUXURY } from '@/lib/motion';

// Generate URLs for sequence: 120 frames (index 000 to 119)
const frameUrls = Array.from({ length: 120 }, (_, i) => {
  const numString = String(i).padStart(3, '0');
  return `/sequence-2/frame_${numString}.webp`;
});

const TEXT_PHASES = [
  { 
    start: 0.0, 
    end: 0.22, 
    titleSans: "ARCHITECTURE", 
    titleSerif: "Reimagined.",
    desc: "A structural fusion of raw elements and expansive ocean views." 
  },
  { 
    start: 0.26, 
    end: 0.48, 
    titleSans: "DESIGNED WITH", 
    titleSerif: "Precision.",
    desc: "Formulated through rigorous alignments and spatial balancing." 
  },
  { 
    start: 0.52, 
    end: 0.74, 
    titleSans: "WHERE SPACE BECOMES", 
    titleSerif: "Emotion.",
    desc: "Dynamic volume expansions sculpted by natural daylight cycles." 
  },
  { 
    start: 0.78, 
    end: 1.0, 
    titleSans: "LUXURY IN EVERY", 
    titleSerif: "Detail.",
    desc: "Artisanal hand-selected materials crafted to stand for generations." 
  }
];

export default function ScrollSequenceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { images, isLoaded, progress } = useImagePreloader(frameUrls);
  const [currentPhase, setCurrentPhase] = useState<typeof TEXT_PHASES[0] | null>(null);
  const [wrapperHeight, setWrapperHeight] = useState('500vh');

  // Dynamically calculate wrapper height based on frame count and pacing
  useEffect(() => {
    const updateHeight = () => {
      // 35px of scroll per frame is an extremely elegant, premium pacing
      const scrollPerFrame = 35;
      const totalScrollDistance = frameUrls.length * scrollPerFrame;
      const calculatedHeight = totalScrollDistance + window.innerHeight;
      setWrapperHeight(`${calculatedHeight}px`);
    };

    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  // Handle setting high-resolution canvas size to match the viewport
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Core Scroll and Render Sync loop
  useEffect(() => {
    if (!isLoaded || images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawFrame = (index: number) => {
      const activeImg = images[index];
      if (!activeImg) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // High-performance cover ratio calculation
      const imgRatio = activeImg.width / activeImg.height;
      const canvasRatio = canvas.width / canvas.height;
      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let startX = 0;
      let startY = 0;

      if (imgRatio > canvasRatio) {
        drawWidth = canvas.height * imgRatio;
        startX = (canvas.width - drawWidth) / 2;
      } else {
        drawHeight = canvas.width / imgRatio;
        startY = (canvas.height - drawHeight) / 2;
      }

      ctx.drawImage(activeImg, startX, startY, drawWidth, drawHeight);
    };

    let animationFrameId: number | null = null;

    const handleScrollOrResize = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }

      // Throttling frame drawing using requestAnimationFrame for 60fps performance
      animationFrameId = requestAnimationFrame(() => {
        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        
        // Pinning scroll range is parent height minus viewport height
        const totalScrollRange = rect.height - window.innerHeight;
        
        // Current scroll amount inside the parent section
        const currentScroll = -rect.top;
        
        // Calculate clamped progress strictly mapped between 0 and 1
        const rawProgress = totalScrollRange > 0 ? currentScroll / totalScrollRange : 0;
        const clampedProgress = Math.min(1, Math.max(0, rawProgress));
        
        // Map clamped progress directly to frames 0 through 119
        const idx = Math.min(119, Math.max(0, Math.floor(clampedProgress * 119)));
        drawFrame(idx);

        // Map clamped progress to current storytelling text phase
        const match = TEXT_PHASES.find(p => clampedProgress >= p.start && clampedProgress <= p.end);
        setCurrentPhase(match || null);
      });
    };

    // Initial paint
    handleScrollOrResize();

    // Bind listeners
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize);

    return () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [isLoaded, images]);

  return (
    <div 
      ref={containerRef} 
      style={{ height: wrapperHeight }} 
      className="relative w-full bg-[#F5EFEB] overflow-visible"
    >
      {/* Preloading Screen */}
      {!isLoaded && (
        <div className="fixed inset-0 bg-[#050505] z-50 flex flex-col justify-center items-center select-none">
          <span className="font-light tracking-[0.5em] uppercase text-[11px] text-[#E8DDD0]/60 mb-4">
            VILLA NOIR RENDER SEQUENCE
          </span>
          <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-accent-beige transition-all duration-300 ease-out" 
              style={{ width: `${progress}%` }} 
            />
          </div>
          <span className="text-[11px] tracking-[0.2em] font-light text-[#E8DDD0]/40 mt-2">{progress}%</span>
        </div>
      )}

      {/* Sticky Fullscreen Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden z-20">
        
        {/* Fullscreen Canvas Layer */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover opacity-90 z-10" />

        {/* Ambient Editorial Gradients for Depth (Dark left-to-right fade for champagne typography contrast) */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-transparent pointer-events-none z-20" />

        {/* Dynamic Dark High-Contrast Editorial Typography Overlays */}
        <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-24 z-30 select-none pointer-events-none">
          <AnimatePresence mode="wait">
            {currentPhase && (
              <motion.div
                key={currentPhase.titleSans}
                initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
                transition={{ duration: 0.8, ease: EASE_LUXURY }}
                className="max-w-[700px]"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-[10px] md:text-xs tracking-[0.4em] text-accent-beige uppercase font-semibold block drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
                    Design Narrative
                  </span>
                  <div className="h-[1px] w-10 bg-accent-beige/35" />
                </div>
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-[-0.02em] text-[#F5F1EB] leading-[0.9] mb-6 select-none flex flex-col drop-shadow-[0_8px_25px_rgba(0,0,0,0.6)]">
                  <span className="opacity-95">
                    {currentPhase.titleSans}
                  </span>
                  <span className="font-serif italic text-accent-beige font-light normal-case block mt-2 ml-6 sm:ml-12 md:ml-16 lg:ml-20 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-normal">
                    {currentPhase.titleSerif}
                  </span>
                </h2>
                <div className="flex gap-4 items-start pl-1 md:pl-2">
                  <div className="w-[1px] h-10 bg-accent-beige/40 shrink-0 mt-1" />
                  <p className="text-sm md:text-base tracking-wide text-[#E8DDD0] leading-relaxed max-w-[400px] font-sans font-light drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                    {currentPhase.desc}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Editorial Phase Timeline indicators on the right side */}
        <div className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 flex flex-col gap-8 z-30 hidden sm:flex pointer-events-auto">
          {TEXT_PHASES.map((ph, idx) => {
            const active = currentPhase?.titleSans === ph.titleSans;
            return (
              <div 
                key={idx} 
                className="flex items-center justify-end gap-4 group cursor-pointer"
                onClick={() => {
                  if (containerRef.current) {
                    const rect = containerRef.current.getBoundingClientRect();
                    const absoluteTop = window.scrollY + rect.top;
                    const scrollPosition = absoluteTop + (ph.start * (rect.height - window.innerHeight));
                    window.scrollTo({ top: scrollPosition, behavior: 'smooth' });
                  }
                }}
              >
                <span className={`text-[11px] tracking-[0.3em] font-semibold transition-colors duration-500 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] ${active ? 'text-[#F5F1EB]' : 'text-[#F5F1EB]/35 group-hover:text-[#F5F1EB]/85'}`}>
                  {`0${idx + 1}`}
                </span>
                <div className={`h-[1px] transition-all duration-500 ${active ? 'w-10 bg-accent-beige' : 'w-5 bg-[#F5F1EB]/20 group-hover:w-8 group-hover:bg-[#F5F1EB]/50'}`} />
              </div>
            );
          })}
        </div>

        {/* Ambient bottom spec sheet indicating scroll direction */}
        <div className="absolute bottom-8 left-8 md:left-24 z-30 flex items-center gap-3 text-[#E8DDD0]/50 text-[10px] tracking-[0.3em] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-beige animate-pulse" />
          <span>Interactive Sequence Scrubbing</span>
        </div>
      </div>
    </div>
  );
}
