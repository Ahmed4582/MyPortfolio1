import { useReducedMotion, type MotionProps } from "framer-motion";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Scroll-reveal props that collapse to a plain fade when the user prefers reduced motion. */
export const useReveal = (options: { delay?: number; y?: number; amount?: number } = {}): MotionProps => {
  const reduce = useReducedMotion();
  const { delay = 0, y = 24, amount = 0.25 } = options;
  return {
    initial: reduce ? { opacity: 0 } : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount },
    transition: { duration: reduce ? 0.01 : 0.6, delay: reduce ? 0 : delay, ease: EASE_OUT },
  };
};
