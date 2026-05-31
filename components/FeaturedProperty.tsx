'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionWrapper from '@/components/SectionWrapper';
import { revealFadeUp, hoverLuxury } from '@/lib/motion';

export default function FeaturedProperty() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progression relative to viewport bounds
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  // Parallax translation for the showcasing image
  const imageY = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  return (
    <div ref={containerRef} id="featured">
      <SectionWrapper theme="secondary" withPadding={true} className="min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full">
          
          {/* Left Narrative Column */}
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={{
              animate: {
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="lg:col-span-5 flex flex-col justify-center space-y-8 z-20"
          >
            <motion.div variants={revealFadeUp}>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-accent-beige font-semibold">
                Featured Masterpiece
              </span>
              <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mt-4 leading-tight">
                Villa Horizon
              </h2>
              <p className="text-[9px] tracking-[0.2em] text-white/40 uppercase mt-2 font-mono">
                Costa D’en Blanes, Mallorca
              </p>
            </motion.div>

            <motion.p 
              variants={revealFadeUp}
              className="text-xs md:text-sm font-light leading-relaxed tracking-wide text-text-secondary"
            >
              A stunning contemporary villa offering panoramic sea views, infinity pool, and refined Mediterranean living. Thoughtfully shaped layout elements deliver effortless continuity between internal lounge halls and sunlit exterior vistas.
            </motion.p>

            {/* Metrics List Grid */}
            <motion.div 
              variants={revealFadeUp}
              className="grid grid-cols-4 gap-4 border-t border-b border-white/10 py-6 my-4 select-none"
            >
              {[
                { metric: '5', label: 'Bedrooms' },
                { metric: '7', label: 'Bathrooms' },
                { metric: '820', label: 'Sqm Area' },
                { metric: '2.1k', label: 'Plot Sqm' },
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <span className="text-xl md:text-2xl font-light text-white block">{item.metric}</span>
                  <span className="text-[8px] md:text-[9px] tracking-widest text-white/40 uppercase block mt-1">
                    {item.label}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={revealFadeUp}>
              <motion.button 
                whileHover={hoverLuxury}
                className="px-8 py-3.5 border border-white/20 text-white text-[11px] uppercase tracking-[0.2em] font-medium bg-transparent transition-all duration-500 ease-luxury hover:bg-white hover:text-black hover:border-white"
              >
                View Property
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Image Frame Column */}
          <div className="lg:col-span-7 h-[50vh] lg:h-[70vh] w-full overflow-hidden relative group rounded-sm select-none">
            {/* Visual depth shadow vignette */}
            <div className="absolute inset-0 bg-black/30 z-10 transition-opacity duration-700 group-hover:opacity-15 pointer-events-none" />
            
            <motion.img 
              style={{ y: imageY }}
              src="https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070&auto=format&fit=crop" 
              alt="Villa Horizon Exterior Landscape View" 
              className="absolute inset-0 w-full h-[125%] object-cover scale-105"
            />
            
            {/* Floating Editorial Accent watermark */}
            <div className="absolute bottom-8 right-8 z-20 hidden md:block select-none pointer-events-none">
              <span className="text-[6vw] font-serif italic text-white/[0.03] uppercase leading-none">
                HORIZON
              </span>
            </div>
          </div>
          
        </div>
      </SectionWrapper>
    </div>
  );
}
