'use client';

import { motion } from 'framer-motion';
import { EASE_LUXURY, hoverLuxury } from '@/lib/motion';

export default function Navbar() {
  return (
    <motion.header 
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.8, ease: EASE_LUXURY }}
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 md:px-16 py-6 backdrop-blur-[12px] border-b border-white/[0.04] bg-black/10 select-none"
    >
      {/* Brand Logo */}
      <div className="flex items-center space-x-2">
        <span className="font-semibold tracking-[0.25em] text-sm md:text-lg uppercase text-white">AVANTÉ</span>
        <span className="hidden sm:inline-block w-1 h-1 bg-accent-beige rounded-full" />
        <span className="hidden sm:inline-block text-[9px] tracking-[0.3em] uppercase text-white/40">Properties</span>
      </div>
      
      {/* Nav Menu Links */}
      <nav className="hidden md:flex space-x-12">
        {['Collection', 'Featured', 'Bespoke', 'Metrics', 'Global'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            className="text-[10px] uppercase tracking-[0.2em] text-white/70 hover:text-white transition-colors duration-500 ease-luxury relative group"
          >
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent-beige transition-all duration-500 ease-luxury group-hover:w-full" />
          </a>
        ))}
      </nav>

      {/* Action Button */}
      <motion.button 
        whileHover={hoverLuxury}
        className="px-6 py-2 border border-white/20 hover:border-white text-[10px] uppercase tracking-[0.18em] text-white bg-transparent transition-all duration-500 ease-luxury font-medium"
      >
        Inquire
      </motion.button>
    </motion.header>
  );
}
