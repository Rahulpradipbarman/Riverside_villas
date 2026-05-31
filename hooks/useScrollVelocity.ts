'use client';

import { useScroll, useVelocity, useSpring } from 'framer-motion';

export function useScrollVelocity(springConfig = { damping: 50, stiffness: 400 }) {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  
  // Smooth out velocity values using a spring to prevent frame jittering
  const smoothedVelocity = useSpring(scrollVelocity, springConfig);

  return smoothedVelocity;
}
