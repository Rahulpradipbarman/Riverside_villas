'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionWrapper from '@/components/SectionWrapper';
import { revealFadeUp } from '@/lib/motion';

export default function GlobalPresence() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1.12, 1.02]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.45, 0.3]);

  const videoSrc = 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c054e0c45155f69a19c5208f4305c74e&profile_id=139&oauth2_token_id=57447761';
  const fallbackImg = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2064&auto=format&fit=crop';

  return (
    <div ref={containerRef} id="global">
      <SectionWrapper 
        theme="dark" 
        withPadding={false} 
        className="relative h-screen w-full overflow-hidden flex flex-col justify-center items-center text-center px-8 z-10"
      >
        <motion.div 
          style={{ scale: videoScale, opacity: videoOpacity }} 
          className="absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-1000 ease-luxury"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black z-10" />
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            poster={fallbackImg}
            className="w-full h-full object-cover"
            src={videoSrc}
          />
        </motion.div>

        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            animate: {
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          className="relative z-20 max-w-2xl flex flex-col items-center select-none mx-auto"
        >
          <motion.span 
            variants={revealFadeUp}
            className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-accent-beige font-semibold mb-6 block"
          >
            Worldwide Operations
          </motion.span>
          
          <motion.h2 
            variants={revealFadeUp}
            className="text-4xl md:text-6xl font-light tracking-tight text-white leading-tight mb-8"
          >
            Global Reach. <br />
            <span className="font-serif italic text-accent-champagne font-normal">Timeless Presence.</span>
          </motion.h2>
          
          <motion.div 
            variants={revealFadeUp}
            className="w-16 h-[1px] bg-accent-beige/60" 
          />
        </motion.div>
      </SectionWrapper>
    </div>
  );
}
