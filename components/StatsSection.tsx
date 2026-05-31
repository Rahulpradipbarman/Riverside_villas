'use client';

import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useInView } from 'framer-motion';
import SectionWrapper from '@/components/SectionWrapper';
import { revealFadeUp } from '@/lib/motion';

const STATS = [
  { value: '€3.4B+', label: 'Total Assets Orchestrated' },
  { value: '140+', label: 'Custom Estates Constructed' },
  { value: '12', label: 'Global Territory Offices' },
  { value: '24+', label: 'Years of Design Continuity' },
];

// Reusable count-up counter component matching Apple editorial metrics
function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  
  // Extract number and suffix (like "€3.4B+", "140+", "12", "24+")
  const prefix = value.startsWith('€') ? '€' : '';
  const cleanValue = value.replace('€', '');
  const numericString = cleanValue.replace(/[^0-9.]/g, '');
  const suffix = cleanValue.replace(/[0-9.]/g, '');
  const numericValue = parseFloat(numericString);

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 80,
  });
  
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (isInView) {
      // Small buffer delay to align with scroll entrance fade
      const timer = setTimeout(() => {
        motionValue.set(numericValue);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isInView, numericValue, motionValue]);

  useEffect(() => {
    return springValue.on('change', (latest) => {
      if (ref.current) {
        let formatted = '';
        if (value.includes('.')) {
          formatted = latest.toFixed(1);
        } else {
          formatted = Math.floor(latest).toString();
        }
        ref.current.textContent = prefix + formatted + suffix;
      }
    });
  }, [springValue, prefix, suffix, value]);

  return <span ref={ref} className="font-light">0{suffix}</span>;
}

export default function StatsSection() {
  return (
    <div id="metrics">
      <SectionWrapper theme="dark" withPadding={true}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 w-full select-none">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: '-50px' }}
              variants={revealFadeUp}
              custom={idx * 0.1}
              className="flex flex-col space-y-2 border-l border-white/10 pl-6"
            >
              {/* Dynamic Animated Number */}
              <span className="text-4xl md:text-5xl font-light tracking-tight text-accent-champagne">
                <Counter value={stat.value} />
              </span>
              
              {/* Static Metric Label */}
              <span className="text-[9px] md:text-[10px] tracking-[0.25em] text-white/40 uppercase font-medium">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
