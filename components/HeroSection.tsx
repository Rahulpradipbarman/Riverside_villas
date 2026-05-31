'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EASE_LUXURY, hoverLuxury } from '@/lib/motion';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of the hero section container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked background transformations
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.15]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8], [0.4, 0.1]);
  const bgBlur = useTransform(scrollYProgress, [0, 1], ['blur(0px)', 'blur(12px)']);
  
  // Parallax scroll on text block
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  // Entrance variants for text elements
  const textRevealVariants = {
    initial: { 
      opacity: 0, 
      y: 40,
      filter: 'blur(8px)'
    },
    animate: (delay: number) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 1.8,
        ease: EASE_LUXURY,
        delay,
      },
    }),
  };

  // Entrance variants for the background image
  const bgImageVariants = {
    initial: { 
      scale: 1.12, 
      opacity: 0,
      filter: 'blur(10px)'
    },
    animate: { 
      scale: 1.02, 
      opacity: 0.4,
      filter: 'blur(0px)',
      transition: { 
        duration: 2.2, 
        ease: EASE_LUXURY 
      } 
    }
  };

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen w-full overflow-hidden bg-black flex flex-col justify-between pt-36 pb-16 px-8 md:px-16 z-10"
    >
      {/* Background Media Container */}
      <motion.div 
        variants={bgImageVariants}
        initial="initial"
        animate="animate"
        style={{ scale: bgScale, opacity: bgOpacity, filter: bgBlur }}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {/* Soft, luxury gradient vignette to ground text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/70 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop" 
          alt="Villa Horizon Exterior Architecture" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Spacer to align content to bottom-left */}
      <div />

      {/* Main Narrative Area */}
      <motion.div 
        style={{ y: textY }} 
        className="relative z-20 max-w-4xl self-start space-y-6"
      >
        {/* Category Label */}
        <div className="overflow-hidden">
          <motion.span 
            variants={textRevealVariants}
            initial="initial"
            animate="animate"
            custom={0}
            className="text-[10px] md:text-xs tracking-[0.3em] text-accent-beige uppercase font-semibold block"
          >
            Exclusive Portfolio
          </motion.span>
        </div>

        {/* Heading */}
        <div className="overflow-hidden">
          <motion.h1 
            variants={textRevealVariants}
            initial="initial"
            animate="animate"
            custom={0.2}
            className="text-[10vw] sm:text-[7.5vw] md:text-[6.5vw] font-light leading-[1.05] tracking-tight text-white"
          >
            Extraordinary <br />
            <span className="font-serif italic text-accent-beige font-normal">by Design.</span>
          </motion.h1>
        </div>

        {/* Subtext */}
        <div className="overflow-hidden">
          <motion.p 
            variants={textRevealVariants}
            initial="initial"
            animate="animate"
            custom={0.4}
            className="text-sm md:text-base font-light tracking-[0.08em] leading-relaxed text-text-secondary max-w-md"
          >
            Curated luxury residences for timeless living.
          </motion.p>
        </div>

        {/* Call to Action Buttons */}
        <motion.div 
          variants={textRevealVariants}
          initial="initial"
          animate="animate"
          custom={0.6}
          className="flex flex-wrap gap-6 pt-4"
        >
          <motion.button 
            whileHover={hoverLuxury}
            className="px-8 py-3.5 bg-accent-beige text-black text-[11px] uppercase tracking-[0.2em] font-medium transition-colors duration-500 ease-luxury hover:bg-white"
          >
            Explore Properties
          </motion.button>
          
          <motion.button 
            whileHover={hoverLuxury}
            className="px-8 py-3.5 border border-white/20 text-white text-[11px] uppercase tracking-[0.2em] font-medium bg-transparent transition-all duration-500 ease-luxury hover:bg-white hover:text-black hover:border-white"
          >
            View Collection
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Flat Editorial Spec Grid */}
      <motion.div 
        variants={textRevealVariants}
        initial="initial"
        animate="animate"
        custom={0.8}
        className="relative z-20 flex flex-col sm:flex-row justify-between border-t border-white/10 pt-8 mt-16 text-white/40 text-[9px] tracking-[0.2em] uppercase gap-4 sm:gap-0"
      >
        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-beige" /> Curated Listings</span>
        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-beige" /> Private Advisory Services</span>
        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-beige" /> Global Architecture Awards</span>
      </motion.div>
    </section>
  );
}
