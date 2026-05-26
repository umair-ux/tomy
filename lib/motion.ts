// Shared easing + timing presets so every animation feels like one system.

export const ease = {
  // Apple-style ease — sharp out, soft in
  out: [0.16, 1, 0.3, 1] as const,
  // For entering elements
  inOut: [0.65, 0, 0.35, 1] as const,
  // Subtle linear-ish for ambient loops
  ambient: [0.4, 0, 0.6, 1] as const,
} as const;

export const duration = {
  xs: 0.25,
  sm: 0.45,
  md: 0.7,
  lg: 1.0,
  xl: 1.4,
} as const;

// --- Reusable Framer Motion variants ---

export const fadeUp = (delay = 0, distance = 28) => ({
  hidden: { opacity: 0, y: distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.md, ease: ease.out, delay },
  },
});

export const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: duration.md, ease: ease.out, delay } },
});

export const blurUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 36, filter: "blur(14px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: ease.out, delay },
  },
});

export const stagger = (gap = 0.08, delayChildren = 0.1) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: gap, delayChildren },
  },
});

export const scaleIn = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.md, ease: ease.out, delay },
  },
});

export const slideInFromRight = (delay = 0) => ({
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: duration.md, ease: ease.out, delay } },
});

export const slideInFromLeft = (delay = 0) => ({
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: duration.md, ease: ease.out, delay } },
});

export const cardFloat = {
  initial: { y: 0 },
  animate: {
    y: [-6, 6, -6],
    transition: { duration: 7, ease: ease.ambient, repeat: Infinity },
  },
};
