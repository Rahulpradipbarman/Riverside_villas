'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import SectionWrapper from '@/components/SectionWrapper';
import { revealFadeUp } from '@/lib/motion';

export default function GlobalPresence() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.12, 1.02]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.6, 0.4]);

  return (
    <div ref={containerRef} id="global">
      <SectionWrapper 
        theme="dark" 
        withPadding={false} 
        className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center py-32 px-8 md:px-16 z-10"
      >
        <motion.div 
          style={{ scale: bgScale, opacity: bgOpacity }} 
          className="absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-1000 ease-luxury"
        >
          {/* Subtle dark overlay only where necessary for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/70 z-10" />
          <Image
            src="/luxury-riverside-estate.png"
            alt="Luxury Riverside Estate"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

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
          className="relative z-20 max-w-7xl w-full mx-auto flex flex-col items-center pt-20"
        >
          {/* Header */}
          <div className="text-center mb-20 flex flex-col items-center">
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
              <span className="font-serif italic text-accent-champagne font-normal drop-shadow-md">Timeless Presence.</span>
            </motion.h2>
          </div>

          {/* 2-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 w-full items-center">
            
            {/* Left Information Panel */}
            <motion.div variants={revealFadeUp} className="flex flex-col space-y-12 lg:col-span-6 xl:col-span-5 xl:col-start-2">
              <p className="text-sm md:text-base font-light tracking-[0.05em] leading-relaxed text-white/90">
                Schedule a private viewing and experience the riverside lifestyle firsthand. Our advisors are available to walk you through every detail.
              </p>
              
              <div className="flex flex-col space-y-8 pt-4">
                {/* Phone */}
                <div className="flex items-center space-x-6 border-b border-white/10 pb-6 group">
                  <div className="w-6 flex justify-center">
                    <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </div>
                  <a href="tel:+15552345678" className="font-sans text-sm tracking-wide text-white group-hover:text-accent-champagne transition-colors duration-500 ease-luxury">+1 (555) 234-5678</a>
                </div>

                {/* Email */}
                <div className="flex items-center space-x-6 border-b border-white/10 pb-6 group">
                  <div className="w-6 flex justify-center">
                    <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <a href="mailto:hello@villanoir.com" className="font-sans text-sm tracking-wide text-white group-hover:text-accent-champagne transition-colors duration-500 ease-luxury">hello@villanoir.com</a>
                </div>

                {/* Location */}
                <div className="flex items-center space-x-6 border-b border-white/10 pb-6 group">
                  <div className="w-6 flex justify-center">
                    <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                  <p className="font-sans text-sm tracking-wide text-white">Riverside Drive 128, Marina District</p>
                </div>
              </div>
            </motion.div>

            {/* Right Booking Panel */}
            <motion.div variants={revealFadeUp} className="w-full lg:col-span-6 xl:col-span-5">
              <div 
                className="rounded-xl p-8 md:p-10 flex flex-col space-y-8 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] relative overflow-hidden group"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(32px)',
                  WebkitBackdropFilter: 'blur(32px)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  boxShadow: 'inset 0 0 20px rgba(255,255,255,0.02), 0 20px 40px rgba(0,0,0,0.4)'
                }}
              >
                {/* Subtle light reflection on top edge */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-50" />
                
                <h3 className="font-serif text-3xl text-white mb-2 font-normal drop-shadow-sm">Book a Viewing</h3>
                
                <form className="flex flex-col space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="flex flex-col space-y-2">
                    <label className="text-[9px] tracking-[0.2em] text-white/50 uppercase">Your Name</label>
                    <input 
                      type="text" 
                      placeholder="Full name" 
                      className="w-full bg-transparent border-b border-white/20 pb-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-beige transition-colors duration-300"
                    />
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <label className="text-[9px] tracking-[0.2em] text-white/50 uppercase">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+1 (___) ___-____" 
                      className="w-full bg-transparent border-b border-white/20 pb-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-beige transition-colors duration-300 tracking-wider"
                    />
                  </div>
                  
                  <div className="flex flex-col space-y-2 relative">
                    <label className="text-[9px] tracking-[0.2em] text-white/50 uppercase">Preferred Date</label>
                    <input 
                      type="text" 
                      placeholder="dd-mm-yyyy" 
                      className="w-full bg-transparent border-b border-white/20 pb-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-beige transition-colors duration-300"
                    />
                    <svg className="absolute right-0 bottom-4 w-4 h-4 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <label className="text-[9px] tracking-[0.2em] text-white/50 uppercase">Message</label>
                    <textarea 
                      placeholder="Tell us what you're looking for..." 
                      rows={1}
                      className="w-full bg-transparent border-b border-white/20 pb-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-beige transition-colors duration-300 resize-none"
                    />
                  </div>
                  
                  <button 
                    type="submit" 
                    className="w-full py-4 mt-6 bg-[#F5EFEB] text-[#0A0A0A] text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-white transition-colors duration-500 ease-luxury"
                  >
                    Book a Viewing
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
          
        </motion.div>
      </SectionWrapper>
    </div>
  );
}

