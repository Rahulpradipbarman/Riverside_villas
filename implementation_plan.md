IMPLEMENTATION BLUEPRINT: CINEMATIC LUXURY REAL ESTATE EXPERIENCE
This technical blueprint outlines the architecture, layout system, styling, and motion mechanics required to build a premium, publication-grade digital experience matching the design specifications.
1. SYSTEM ARCHITECTURE & FILE DIRECTORY
code
Text
/
├── app/
│   ├── layout.tsx                # Global layout, Lenis integration, Font injection, Smooth-scroll wrapper
│   ├── page.tsx                  # Core layout orchestration holding sections 1 to 9
│   └── globals.css               # Global baseline variables, typography styles, and custom easing definitions
├── components/
│   ├── Navbar.tsx                # Floating minimal luxury glassmorphism header
│   ├── HeroSection.tsx           # Fullscreen hero with atmospheric scaling & subtle depth
│   ├── ScrollSequenceSection.tsx # Apple-style canvas frame sequence renderer (Main visual anchor)
│   ├── ScrollStorytelling.tsx    # Sticky multi-layer editorial slide transitions
│   ├── FeaturedProperty.tsx      # Split-screen asymmetrical presentation grid with overlay typography
│   ├── PropertyGrid.tsx          # Cinematic interactive cards with micro-lighting effects
│   ├── MobileShowcase.tsx        # Responsive 3D-angled mobile phone presentation
│   ├── StatsSection.tsx          # Counter-based performance metrics with stagger entries
│   ├── GlobalPresence.tsx        # High-definition video loop display with grid layout
│   └── Footer.tsx                # Quiet minimalist luxury footer with fine details
├── hooks/
│   ├── useImagePreloader.ts      # Multi-threaded image cacher & state reporter
│   └── useScrollVelocity.ts      # Physics-interpolated velocity calculations for dynamic filters
├── lib/
│   └── utils.ts                  # Tailwind class merge utility
└── public/
    ├── sequence-2/               # Sequential cinematic rendering frames (000.webp to 120.webp)
    └── globe-loop.mp4            # Cinematic ambient high-contrast background loop
2. BASE SYSTEM SETUP
Global CSS (app/globals.css)
Configure custom CSS variables, custom font utilities, smooth scrolling parameters, and custom easing profiles here.
code
CSS
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --bg-primary: #050505;
    --bg-secondary: #0A0A0A;
    --text-primary: #FFFFFF;
    --text-secondary: rgba(255, 255, 255, 0.6);
    --accent-beige: #D4C5B9;
    --accent-champagne: #F5EFEB;
    --border-subtle: rgba(255, 255, 255, 0.08);
    --font-sans: 'Geist', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  }

  body {
    background-color: var(--bg-primary);
    color: var(--text-primary);
    font-family: var(--font-sans);
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }
}

/* Custom Easing for luxury motion */
@layer utilities {
  .ease-luxury {
    transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  /* Background subtle grain overlay */
  .grain-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    opacity: 0.015;
    pointer-events: none;
    z-index: 9999;
  }
}
Next.js Layout Configuration (app/layout.tsx)
This setup integrates global layouts, font overrides, and Lenis smooth scrolling inside a Client Component wrapper.
code
Tsx
import type { Metadata } from 'next';
import { Geist_Sans } from 'next/font/google';
import './globals.css';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';

const geistSans = Geist_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Avanté Properties | Extraordinary by Design',
  description: 'Curated luxury residences designed for timeless living.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} bg-black`}>
      <body className="antialiased select-none">
        <div className="grain-overlay" />
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
Smooth Scroll Provider (components/SmoothScrollProvider.tsx)
Initialize Lenis client-side for momentum-preserved scrolling.
code
Tsx
'use client';

import { ReactNode, useEffect, useRef } from 'react';
import Lenis from 'lenis';

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
3. CORE HOOKS
Image Sequence Preloader (hooks/useImagePreloader.ts)
This preloader caches high-resolution frames, optimizes memory usage, and updates initialization routines to prevent frame flickering during scroll-scrubbing.
code
TypeScript
'use client';

import { useState, useEffect } from 'react';

export function useImagePreloader(imageUrls: string[]) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (imageUrls.length === 0) {
      setIsLoaded(true);
      return;
    }

    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const handleImageLoad = (img: HTMLImageElement, index: number) => {
      loadedImages[index] = img;
      loadedCount++;
      const currentProgress = Math.round((loadedCount / imageUrls.length) * 100);
      setProgress(currentProgress);

      if (loadedCount === imageUrls.length) {
        setImages(loadedImages);
        setIsLoaded(true);
      }
    };

    imageUrls.forEach((url, index) => {
      const img = new Image();
      img.src = url;
      // Opt-in to high-performance decoding profiles
      img.decode()
        .then(() => handleImageLoad(img, index))
        .catch(() => {
          // Fallback image loading behavior
          img.onload = () => handleImageLoad(img, index);
        });
    });
  }, [imageUrls]);

  return { images, progress, isLoaded };
}
4. DETAILED COMPONENT SPECIFICATIONS
4.1 Navbar (components/Navbar.tsx)
Floating minimal structural menu.
Purpose: Provides brand anchor points and utility actions.
Layout: Centered horizontal header inside a container wrapper, leveraging an absolute split structure.
Tailwind CSS Structure: fixed top-0 left-0 w-full z-50 flex justify-between items-center px-12 py-6 backdrop-blur-md border-b border-white/[0.03] bg-[#050505]/30
Animation Logic: Entrance on load using a Framer Motion Y-offset slide-down with a long easing curve.
code
Tsx
'use client';

import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.header 
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 md:px-16 py-6 backdrop-blur-[12px] border-b border-white/[0.04] bg-black/10"
    >
      <div className="flex items-center space-x-2">
        <span className="font-semibold tracking-[0.25em] text-lg uppercase text-white">AVANTÉ</span>
        <span className="hidden sm:inline-block w-1 h-1 bg-accent-beige rounded-full" />
        <span className="hidden sm:inline-block text-[10px] tracking-[0.3em] uppercase text-white/40">Properties</span>
      </div>
      
      <nav className="hidden md:flex space-x-12">
        {['Properties', 'About Us', 'Services', 'Journal', 'Contact'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            className="text-xs uppercase tracking-[0.18em] text-white/70 hover:text-white transition-colors duration-500 ease-luxury relative group"
          >
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent-beige transition-all duration-500 ease-luxury group-hover:w-full" />
          </a>
        ))}
      </nav>

      <button className="px-6 py-2.5 border border-white/20 hover:border-white text-xs uppercase tracking-[0.15em] text-white bg-transparent transition-all duration-700 ease-luxury">
        Inquire
      </button>
    </motion.header>
  );
}
4.2 Hero Section (components/HeroSection.tsx)
A cinematic opening viewport featuring atmospheric scale transitions and slow micro-zooms on background media.
Purpose: First visual hook conveying luxury and architectural elegance.
Layout: Fullscreen relative container with vertically centered elements.
Tailwind CSS Structure: relative h-screen w-full overflow-hidden bg-black flex flex-col justify-end pb-24 px-8 md:px-16
Animation Logic: Staggered, decoupled overlay animations for texts. The background image uses a slow Framer Motion CSS transform zoom to add depth.
code
Tsx
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.15]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8], [0.4, 0.1]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black flex flex-col justify-between pt-36 pb-16 px-8 md:px-16 z-10">
      {/* Dynamic Cinematic Background */}
      <motion.div 
        style={{ scale: bgScale, opacity: bgOpacity }}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/80 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop" 
          alt="Luxury Architecture" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div />

      {/* Hero Narrative Overlay */}
      <motion.div style={{ y: textY }} className="relative z-20 max-w-4xl self-start">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <h1 className="text-[10vw] sm:text-[7.5vw] md:text-[6.5vw] font-light leading-[1.05] tracking-tight text-white mb-6">
            Extraordinary <br />
            <span className="font-serif italic text-accent-beige font-normal">by Design.</span>
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm md:text-base font-light tracking-[0.08em] leading-relaxed text-white/60 mb-10 max-w-lg"
        >
          Curated luxury properties designed to harmonize light, shadow, and structural form. Timeless living experiences, orchestrated globally.
        </motion.p>

        {/* Call to Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap gap-6"
        >
          <button className="px-8 py-3.5 bg-accent-beige text-black text-xs uppercase tracking-[0.2em] hover:bg-white transition-colors duration-500 ease-luxury">
            Explore Properties
          </button>
          <button className="px-8 py-3.5 border border-white/20 text-white text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500 ease-luxury">
            View Collection
          </button>
        </motion.div>
      </motion.div>

      {/* Ambient Quick Spec List */}
      <div className="relative z-20 flex flex-col sm:flex-row justify-between border-t border-white/10 pt-8 mt-16 text-white/50 text-[10px] tracking-[0.2em] uppercase gap-4 sm:gap-0">
        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-beige" /> Exclusive Listings</span>
        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-beige" /> Private Concierge Services</span>
        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-beige" /> Global Portfolio Reach</span>
      </div>
    </section>
  );
}
4.3 Scroll Sequence Section (components/ScrollSequenceSection.tsx)
A performance-optimized, canvas-based animation sequence using preloaded high-fidelity design frames.
Purpose: Displays technical/blueprint-style transformations on scroll.
Layout: A 500vh scroll container wrapper containing an absolutely positioned full-screen element.
Tailwind CSS Structure: relative h-[500vh] w-full wrapper holding an absolute inset-0 h-screen w-full sticky top-0 overflow-hidden canvas frame container.
Animation Logic: Maps scrolling progress directly to frames (index 0 through 120). Text screens display layout metrics at target scroll-index intervals.
code
Tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, motion, AnimatePresence } from 'framer-motion';
import { useImagePreloader } from '@/hooks/useImagePreloader';

// Generate URLs for sequence: 121 frames
const frameUrls = Array.from({ length: 121 }, (_, i) => {
  const numString = String(i).padStart(3, '0');
  return `/sequence-2/frame_${numString}.webp`;
});

const TEXT_PHASES = [
  { start: 0, end: 0.25, title: "ARCHITECTURE REIMAGINED", desc: "A structural fusion of raw elements and expansive ocean views." },
  { start: 0.28, end: 0.53, title: "DESIGNED WITH PRECISION", desc: "Formulated through rigorous alignments and spatial balancing." },
  { start: 0.56, end: 0.81, title: "WHERE SPACE BECOMES EMOTION", desc: "Dynamic volume expansions sculpted by natural daylight cycles." },
  { start: 0.84, end: 1.0, title: "LUXURY IN EVERY DETAIL", desc: "Artisanal hand-selected materials crafted to stand for generations." }
];

export default function ScrollSequenceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { images, isLoaded, progress } = useImagePreloader(frameUrls);
  const [currentPhase, setCurrentPhase] = useState<typeof TEXT_PHASES[0] | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Map progress directly to frame index
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, 120]);

  useEffect(() => {
    // Canvas context bindings
    const handleScroll = () => {
      const idx = Math.floor(frameIndex.get());
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      const activeImg = images[idx];

      if (canvas && ctx && activeImg) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // High performance cover ratio calculation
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
      }

      // Track the active storytelling context overlay
      const progVal = scrollYProgress.get();
      const match = TEXT_PHASES.find(p => progVal >= p.start && progVal <= p.end);
      setCurrentPhase(match || null);
    };

    if (isLoaded && images.length > 0) {
      handleScroll(); // Initial paint
      const unsubscribe = scrollYProgress.on("change", handleScroll);
      window.addEventListener('resize', handleScroll);
      return () => {
        unsubscribe();
        window.removeEventListener('resize', handleScroll);
      };
    }
  }, [isLoaded, images, scrollYProgress, frameIndex]);

  // Handle Resize of the canvas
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

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#050505]">
      {/* Preloading Layer */}
      {!isLoaded && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col justify-center items-center">
          <span className="font-light tracking-[0.4em] uppercase text-xs text-white mb-4">AVANTÉ SEQUENCE INITIALIZING</span>
          <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 h-full bg-accent-beige transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-[10px] tracking-wider text-white/40 mt-2">{progress}%</span>
        </div>
      )}

      {/* Main Sticky Screen container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden z-20">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80 pointer-events-none z-10" />

        {/* Dynamic Typography Overlays */}
        <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-24 z-30">
          <AnimatePresence mode="wait">
            {currentPhase && (
              <motion.div
                key={currentPhase.title}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-xl"
              >
                <span className="text-[11px] tracking-[0.3em] text-accent-beige font-semibold uppercase mb-3 block">
                  Design Narrative
                </span>
                <h2 className="text-4xl md:text-5xl font-light tracking-wide text-white leading-tight mb-4">
                  {currentPhase.title}
                </h2>
                <p className="text-sm tracking-wide text-white/50 leading-relaxed max-w-sm">
                  {currentPhase.desc}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Phase Timeline indicator on the side */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-30 hidden sm:flex">
          {TEXT_PHASES.map((ph, idx) => {
            const active = currentPhase?.title === ph.title;
            return (
              <div key={idx} className="flex items-center gap-4 group cursor-pointer">
                <span className={`text-[9px] tracking-widest transition-colors duration-500 ${active ? 'text-white' : 'text-white/30'}`}>
                  {`0${idx + 1}`}
                </span>
                <div className={`h-[1px] transition-all duration-500 ${active ? 'w-8 bg-accent-beige' : 'w-4 bg-white/20'}`} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
4.4 Scroll Storytelling Section (components/ScrollStorytelling.tsx)
A text-focused, content-driven editorial section designed to deliver narrative messaging as the user scrolls.
Purpose: Communicates brand values using high-contrast typography overlays.
Layout: Sticky panels stacked horizontally.
Tailwind CSS Structure: relative min-h-[300vh] w-full bg-[#050505] py-24 px-8 md:px-24 flex flex-col justify-start
Animation Logic: Pin containers along scrolling bounds and orchestrate horizontal translation shifts on nested items.
code
Tsx
'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';

export default function ScrollStorytelling() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  const slideX1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const slideX2 = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={targetRef} className="relative w-full bg-black py-40 overflow-hidden z-30">
      <div className="flex flex-col gap-16 select-none">
        
        {/* Banner Segment 1 */}
        <div className="w-full overflow-hidden whitespace-nowrap">
          <motion.div style={{ x: slideX1 }} className="flex text-[11vw] font-light tracking-tighter uppercase leading-none text-white/10 gap-12">
            <span>RESIDENCES ARCHITECTURAL RESIDENCES ARCHITECTURAL RESIDENCES</span>
          </motion.div>
        </div>

        {/* Core Paragraph Section */}
        <div className="max-w-4xl mx-auto px-6 text-center py-12">
          <motion.p 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl md:text-4xl font-light leading-relaxed tracking-wide text-[#F5EFEB]/90"
          >
            We believe that a dwelling should be more than structure. It is a dialogue with the horizon, a sculpture capturing light, and an intimate stage for modern living.
          </motion.p>
        </div>

        {/* Banner Segment 2 */}
        <div className="w-full overflow-hidden whitespace-nowrap">
          <motion.div style={{ x: slideX2 }} className="flex text-[11vw] font-light tracking-tighter uppercase leading-none text-accent-beige/10 gap-12">
            <span>MEDITERRANEAN MINIMALISM MEDITERRANEAN MINIMALISM</span>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
4.5 Featured Property (components/FeaturedProperty.tsx)
A split-screen asymmetrical grid layout featuring architectural details and clean editorial layout frames.
Purpose: Showcases a high-value core asset, drawing visual cues from modern physical magazines.
Layout: Left section contains vertical architectural stats; right section hosts high-fidelity feature imagery.
Tailwind CSS Structure: relative min-h-screen w-full bg-[#0A0A0A] py-32 px-8 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center
Animation Logic: Parallax translation of the showcase preview image inside a bounding crop box.
code
Tsx
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function FeaturedProperty() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  return (
    <section ref={containerRef} className="relative min-h-screen w-full bg-[#0A0A0A] py-32 px-8 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center z-10 overflow-hidden">
      
      {/* Left Info Columns */}
      <div className="lg:col-span-5 flex flex-col justify-center space-y-8 z-20">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-accent-beige font-semibold">Featured Property</span>
          <h2 className="text-5xl font-light tracking-tight text-white mt-4 leading-tight">Villa Horizon</h2>
          <p className="text-[11px] tracking-widest text-white/40 uppercase mt-2">Costa D’en Blanes, Mallorca</p>
        </div>

        <p className="text-sm font-light leading-relaxed tracking-wide text-white/60">
          A stunning contemporary villa offering panoramic sea views, infinity pool, and refined Mediterranean living. Thoughtfully shaped layout elements deliver effortless continuity between internal lounge halls and sunlit exterior vistas.
        </p>

        {/* Physical Asset Specs Grid */}
        <div className="grid grid-cols-4 gap-4 border-t border-b border-white/10 py-6 my-4">
          {[
            { metric: "5", label: "Bedrooms" },
            { metric: "7", label: "Bathrooms" },
            { metric: "820", label: "Sqm" },
            { metric: "2.1k", label: "Plot Sqm" },
          ].map((item, idx) => (
            <div key={idx} className="text-center">
              <span className="text-2xl font-light text-white block">{item.metric}</span>
              <span className="text-[9px] tracking-widest text-white/40 uppercase block mt-1">{item.label}</span>
            </div>
          ))}
        </div>

        <button className="self-start px-8 py-3.5 border border-white/20 text-white text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500 ease-luxury">
          View Property
        </button>
      </div>

      {/* Right Media Frame */}
      <div className="lg:col-span-7 h-[70vh] w-full overflow-hidden relative group rounded-sm">
        <div className="absolute inset-0 bg-black/25 z-10 transition-opacity duration-700 group-hover:opacity-10 pointer-events-none" />
        <motion.img 
          style={{ y: imageY }}
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070&auto=format&fit=crop" 
          alt="Villa Horizon Exterior View" 
          className="absolute inset-0 w-full h-[120%] object-cover scale-105"
        />
        
        {/* Floating Typography Accent overlay */}
        <div className="absolute bottom-8 right-8 z-20 hidden md:block select-none pointer-events-none">
          <span className="text-[7vw] font-serif italic text-white/5 uppercase leading-none">HORIZON</span>
        </div>
      </div>
    </section>
  );
}
4.6 Property Grid (components/PropertyGrid.tsx)
A structural matrix displaying curated options, optimized with grid item offsets and hover-driven glassmorphism highlights.
Purpose: Lists secondary assets cleanly with structured access.
Layout: Multi-column responsive layout configured to auto-flow cards into visual columns.
Tailwind CSS Structure: relative w-full bg-[#050505] py-32 px-8 md:px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
Animation Logic: Staggered container animations combined with continuous scaling on hover.
code
Tsx
'use client';

import { motion } from 'framer-motion';

const PROPERTIES = [
  { id: 1, title: 'Casa del Acantilado', loc: 'Andalusia, Spain', price: '€8,900,000', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop' },
  { id: 2, title: 'Serenity Cove Villa', loc: 'Amalfi Coast, Italy', price: '€12,500,000', img: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2074&auto=format&fit=crop' },
  { id: 3, title: 'The Brutalist Monolith', loc: 'Alentejo, Portugal', price: '€6,200,000', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop' },
];

export default function PropertyGrid() {
  return (
    <section className="relative w-full bg-[#050505] py-32 px-8 md:px-16 z-20">
      <div className="flex justify-between items-end mb-20">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-accent-beige font-semibold">The Collection</span>
          <h2 className="text-4xl font-light tracking-tight text-white mt-4">Curated Residences</h2>
        </div>
        <button className="text-[11px] uppercase tracking-[0.2em] text-white/60 hover:text-white border-b border-white/20 pb-1 transition-all">
          Browse All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {PROPERTIES.map((prop, idx) => (
          <motion.div 
            key={prop.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="group cursor-pointer relative"
          >
            {/* Aspect Ratio Box with zoom effect */}
            <div className="aspect-[4/5] w-full overflow-hidden relative bg-black/40 rounded-sm">
              <img 
                src={prop.img} 
                alt={prop.title} 
                className="w-full h-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-80" />
              
              {/* Asset quick details block inside card */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-end">
                <span className="text-xs text-accent-beige tracking-wider mb-1">{prop.price}</span>
                <h3 className="text-xl font-light tracking-wide text-white mb-1">{prop.title}</h3>
                <p className="text-[10px] tracking-widest text-white/50 uppercase">{prop.loc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
4.7 Mobile Showcase (components/MobileShowcase.tsx)
A minimal grid displaying device mockups with smooth floating motion offsets.
Purpose: Showcases client services and the mobile application interface.
Layout: Three angled interactive frames styled to resemble real glass mobile devices.
Tailwind CSS Structure: relative w-full bg-black py-32 px-8 md:px-16 flex flex-col items-center justify-center overflow-hidden
Animation Logic: Floating continuous physics loop via Framer Motion's animate={{ y: [0, -15, 0] }} parameters.
code
Tsx
'use client';

import { motion } from 'framer-motion';

export default function MobileShowcase() {
  return (
    <section className="relative w-full bg-black py-40 px-8 md:px-16 flex flex-col items-center justify-center overflow-hidden z-20">
      
      {/* Decorative branding elements */}
      <div className="text-center mb-24 max-w-xl z-20">
        <span className="text-xs uppercase tracking-[0.2em] text-accent-beige font-semibold">Bespoke Experience</span>
        <h2 className="text-4xl font-light tracking-tight text-white mt-4 leading-tight">Your Portfolio. Anywhere.</h2>
        <p className="text-sm tracking-wide text-white/50 font-light mt-4">
          Gain private tracking access to current investment listings, real-time negotiation steps, and project design status logs directly from our proprietary portal.
        </p>
      </div>

      {/* Floating Devices Grid */}
      <div className="flex flex-wrap justify-center gap-12 md:gap-24 relative z-20">
        {[
          { img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=500", delay: 0, yOffset: -20 },
          { img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=500", delay: 0.3, yOffset: 15 },
          { img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=500", delay: 0.6, yOffset: -5 }
        ].map((device, idx) => (
          <motion.div
            key={idx}
            animate={{
              y: [device.yOffset, device.yOffset - 15, device.yOffset],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: device.delay,
            }}
            className="w-[280px] h-[580px] bg-[#0A0A0A] rounded-[40px] p-3 border-4 border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between"
            style={{ boxShadow: '0 25px 50px -12px rgba(212, 197, 185, 0.05)' }}
          >
            {/* Simulated iPhone notch */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30" />
            
            <div className="relative w-full h-full rounded-[30px] overflow-hidden">
              <img src={device.img} alt="App UI mockup content" className="w-full h-full object-cover scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
              
              {/* Context text labels on display container */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] tracking-widest text-accent-beige uppercase">Collection Listing</span>
                <p className="text-sm font-light text-white tracking-wide mt-1">Previewing Private Res</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
4.8 Stats Section (components/StatsSection.tsx)
A minimal typography grid featuring animated counters and performance metrics.
Purpose: Solidifies credibility using financial and structural milestones.
Layout: Multi-column linear grid layout with generous vertical spacing.
Tailwind CSS Structure: relative w-full bg-[#050505] py-24 px-8 md:px-24 border-t border-b border-white/[0.05]
Animation Logic: Entrance on target view using a spring transition, animating counter values from zero.
code
Tsx
'use client';

import { motion } from 'framer-motion';

const STATS = [
  { value: "€3.4B+", label: "Total Assets Orchestrated" },
  { value: "140+", label: "Custom Estates Constructed" },
  { value: "12", label: "Global Territory Offices" },
  { value: "24+", label: "Years of Design Continuity" },
];

export default function StatsSection() {
  return (
    <section className="relative w-full bg-[#050505] py-28 px-8 md:px-16 z-20">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
        {STATS.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col space-y-2 border-l border-white/10 pl-6"
          >
            <span className="text-4xl md:text-5xl font-light tracking-tight text-[#F5EFEB]">
              {stat.value}
            </span>
            <span className="text-[10px] tracking-[0.25em] text-white/40 uppercase">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
4.9 Global Presence (components/GlobalPresence.tsx)
A dynamic video loop block that scales behind structural layouts to present a cohesive brand message.
Purpose: Reinforces the brand's international presence with an ambient video loop.
Layout: Full-screen video container overlaying centered typographical text frames.
Tailwind CSS Structure: relative h-screen w-full overflow-hidden flex flex-col justify-center items-center text-center px-6
Animation Logic: Background video scales down slowly while scroll values map to text layers.
code
Tsx
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function GlobalPresence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.0]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex flex-col justify-center items-center text-center px-8 z-10 bg-black">
      {/* Dynamic Looping Render Media */}
      <motion.div style={{ scale: videoScale }} className="absolute inset-0 w-full h-full pointer-events-none opacity-50">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover"
          src="/globe-loop.mp4"
        />
      </motion.div>

      <div className="relative z-20 max-w-2xl flex flex-col items-center">
        <span className="text-xs uppercase tracking-[0.3em] text-accent-beige font-semibold mb-6 block">
          Worldwide Operations
        </span>
        <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white leading-tight mb-8">
          Global Reach. <br />
          <span className="font-serif italic text-[#F5EFEB]/80">Timeless Presence.</span>
        </h2>
        <div className="w-16 h-[1px] bg-accent-beige" />
      </div>
    </section>
  );
}
4.10 Footer (components/Footer.tsx)
A minimalist, publication-inspired editorial footer with fine structural rules and subtle text weights.
Purpose: Anchor link indexes and minimal copyright compliance declarations.
Layout: High-contrast, multi-column vertical lists built with an absolute flat bottom bar.
Tailwind CSS Structure: relative bg-black pt-32 pb-16 px-8 md:px-16 border-t border-white/5
Animation Logic: Simple, clean inline micro-fades.
code
Tsx
'use client';

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] pt-32 pb-12 px-8 md:px-16 border-t border-white/[0.04] z-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto mb-20">
        
        {/* Brand column block */}
        <div className="flex flex-col space-y-4">
          <span className="font-semibold tracking-[0.3em] text-lg uppercase text-white">AVANTÉ</span>
          <p className="text-xs tracking-wide text-white/40 font-light max-w-xs leading-relaxed">
            Curated architectural structures designed to deliver custom, immersive living experiences.
          </p>
        </div>

        {/* Directory links lists */}
        {['Collection', 'Firm', 'Inquiries'].map((section, idx) => (
          <div key={idx} className="flex flex-col space-y-4">
            <span className="text-[10px] tracking-[0.25em] text-accent-beige font-bold uppercase">{section}</span>
            <ul className="space-y-2">
              {['Mediterranean', 'Americas', 'Design Process', 'Advisors', 'Press Room', 'Contact'].slice(idx*2, idx*2+3).map((link) => (
                <li key={link}>
                  <a href={`#${link}`} className="text-xs text-white/50 hover:text-white transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Flat baseline info strip */}
      <div className="border-t border-white/[0.04] pt-12 flex flex-col sm:flex-row justify-between text-white/30 text-[9px] tracking-[0.2em] uppercase gap-4 sm:gap-0 max-w-7xl mx-auto">
        <span>© {new Date().getFullYear()} AVANTÉ Properties. All rights reserved.</span>
        <div className="flex gap-8">
          <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#terms" className="hover:text-white transition-colors">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}
5. ANIMATION CHOREOGRAPHY & GSAP SYSTEM
To maintain consistent timing curves and cohesive pacing across the experience, the visual system uses a standardized motion system:
code
Text
========================================================================
TIMING SCHEMA: LUXURY RESTRAINT
========================================================================
Motion Weight   | Duration (s) | Easing Curve (CSS Equivalent)
------------------------------------------------------------------------
Micro-Hover     | 0.5s         | cubic-bezier(0.16, 1, 0.3, 1) [Luxury]
Reveal Fade/Y   | 1.6s         | cubic-bezier(0.16, 1, 0.3, 1)
Sequence Frame  | Scroll-Bound | Direct Canvas Scrub
Physics Floating| 5.0s (Loop)  | cubic-bezier(0.445, 0.05, 0.55, 0.95)
========================================================================
GSAP Alternate Sequence scrubbing configuration (Opt-in alternate)
If you choose to use GSAP instead of native Framer Motion transforms for Section 2, use the ScrollTrigger driver configuration below:
code
TypeScript
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initGSAPScrollSequence(canvas: HTMLCanvasElement, images: HTMLImageElement[]) {
  const context = canvas.getContext('2d');
  const frameCount = images.length;
  const sequenceObj = { frame: 0 };

  const trigger = gsap.to(sequenceObj, {
    frame: frameCount - 1,
    snap: 'frame',
    ease: 'none',
    scrollTrigger: {
      trigger: canvas.parentElement,
      start: 'top top',
      end: '+=500%',
      scrub: 0.5,
      pin: true,
    },
    onUpdate: () => {
      const img = images[sequenceObj.frame];
      if (context && img) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
    }
  });

  return () => {
    trigger.scrollTrigger?.kill();
    trigger.kill();
  };
}
6. RESPONSIVENESS & PERFORMANCE STRATEGY
Responsive Framework Layout Guidelines
Adaptive Spacing Scale: All spacing uses viewport-proportional definitions (py-16 md:py-32, gap-8 md:gap-16) to maintain structural balance across varying monitor resolutions.
Dynamic Canvas Bounds: On small mobile devices, the WebP canvas automatically scales to cover the aspect ratios, shifting its focal area coordinates to the center and reducing image frame sizes.
Motion Simplification on Touch Screens: Touch-based interactions bypass heavy transform animations. On touch screens, Framer Motion properties default to simpler CSS transitions, maintaining smooth scrolling.
Mobile Device CSS Settings
code
CSS
@media (max-width: 768px) {
  /* Deactivate complex tracking shadows */
  * {
    text-shadow: none !important;
    box-shadow: none !important;
  }
}
Digital asset preparation checklist
Ensure individual sequence images inside /public/sequence-2/ are under 55 KB each by encoding them in WebP format with an 85% compression quality rating.
Compress loop backdrops, like /public/globe-loop.mp4, to a maximum bitrate of 1200 kbps using a H.264 profile to prevent performance bottlenecking on slow mobile networks.
Use font-display: swap for global typography styles to keep performance layout scores high during initialization.