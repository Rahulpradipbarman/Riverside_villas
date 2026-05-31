import { Variants } from 'framer-motion';

// Luxury Easing Curves
export const EASE_LUXURY: [number, number, number, number] = [0.16, 1, 0.3, 1]; // cubic-bezier(0.16, 1, 0.3, 1)
export const EASE_PHYSICS: [number, number, number, number] = [0.445, 0.05, 0.55, 0.95]; // cubic-bezier(0.445, 0.05, 0.55, 0.95)


// Standard Transition Rules
export const transitionLuxury = (duration = 1.6, delay = 0) => ({
  duration,
  ease: EASE_LUXURY,
  delay,
});

export const transitionPhysics = (duration = 5, delay = 0) => ({
  duration,
  ease: EASE_PHYSICS,
  delay,
  repeat: Infinity,
});

// Editorial Reveal Animations
export const revealFadeIn: Variants = {
  initial: {
    opacity: 0,
  },
  animate: (custom = 0) => ({
    opacity: 1,
    transition: transitionLuxury(1.6, custom),
  }),
};

export const revealFadeUp: Variants = {
  initial: {
    opacity: 0,
    y: 40,
  },
  animate: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: transitionLuxury(1.6, custom),
  }),
};

export const revealFadeDown: Variants = {
  initial: {
    opacity: 0,
    y: -40,
  },
  animate: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: transitionLuxury(1.6, custom),
  }),
};

export const revealFadeLeft: Variants = {
  initial: {
    opacity: 0,
    x: 40,
  },
  animate: (custom = 0) => ({
    opacity: 1,
    x: 0,
    transition: transitionLuxury(1.6, custom),
  }),
};

export const revealFadeRight: Variants = {
  initial: {
    opacity: 0,
    x: -40,
  },
  animate: (custom = 0) => ({
    opacity: 1,
    x: 0,
    transition: transitionLuxury(1.6, custom),
  }),
};

// Stagger Orchestration
export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0): Variants => ({
  initial: {},
  animate: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

// Subtle Parallax Scale
export const subtleScale: Variants = {
  initial: {
    scale: 1.02,
    opacity: 0.4,
  },
  animate: {
    scale: 1.08,
    opacity: 1,
    transition: transitionLuxury(3.0),
  },
};

// Interactive Micro-Hovers
export const hoverLuxury = {
  scale: 1.02,
  transition: { duration: 0.5, ease: EASE_LUXURY },
};

export const hoverBorderLuxury = {
  borderColor: 'rgba(255, 255, 255, 1)',
  transition: { duration: 0.5, ease: EASE_LUXURY },
};

// Floating Physics Animations
export const floatVariant = (yOffset = 15, duration = 5, delay = 0): Variants => ({
  animate: {
    y: [yOffset, yOffset - 15, yOffset],
    transition: {
      duration,
      ease: EASE_PHYSICS,
      repeat: Infinity,
      delay,
    },
  },
});
