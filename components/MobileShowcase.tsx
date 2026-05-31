'use client';

import { motion } from 'framer-motion';
import SectionWrapper from '@/components/SectionWrapper';
import { EASE_PHYSICS, EASE_LUXURY } from '@/lib/motion';

export default function MobileShowcase() {
  return (
    <div id="bespoke">
      <SectionWrapper theme="dark" withPadding={true} className="flex flex-col items-center justify-center">
        
        {/* Header Block */}
        <div className="text-center mb-24 max-w-xl mx-auto z-20 select-none">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-accent-beige font-semibold">
            Bespoke Digital Experience
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white mt-4 leading-tight">
            Your Portfolio. Anywhere.
          </h2>
          <p className="text-xs md:text-sm tracking-wide text-text-secondary font-light mt-4 leading-relaxed">
            Gain private tracking access to current investment listings, real-time negotiation steps, and project design status logs directly from our proprietary portal.
          </p>
        </div>

        {/* Floating Phones Showcase Container */}
        <div className="flex flex-wrap justify-center gap-12 md:gap-20 relative z-20 w-full select-none">
          {[
            { img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=500', delay: 0, yOffset: -20 },
            { img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=500', delay: 0.3, yOffset: 15 },
            { img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=500', delay: 0.6, yOffset: -5 }
          ].map((device, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1.5, ease: EASE_LUXURY, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Infinite Continuous Floating Motion Wrapper */}
              <motion.div
                animate={{
                  y: [device.yOffset, device.yOffset - 15, device.yOffset],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: EASE_PHYSICS,
                  delay: device.delay,
                }}
                className="w-[260px] h-[540px] bg-[#0A0A0A] rounded-[38px] p-3 border-2 border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between"
                style={{ boxShadow: '0 25px 50px -12px rgba(212, 197, 185, 0.03)' }}
              >
                {/* iPhone notch mock */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-4.5 bg-black rounded-full z-30" />
                
                {/* Simulated Screen */}
                <div className="relative w-full h-full rounded-[28px] overflow-hidden">
                  <img 
                    src={device.img} 
                    alt="App Visual Mockup Portfolio View" 
                    className="w-full h-full object-cover scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
                  
                  {/* Internal Labels */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-[8px] tracking-[0.2em] text-accent-beige uppercase font-mono">
                      Collection Listing
                    </span>
                    <p className="text-xs font-light text-white tracking-wide mt-1">
                      Previewing Private Estate
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
