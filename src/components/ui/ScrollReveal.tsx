import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { Transition } from 'framer-motion';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { useReducedMotion } from '../../hooks/useMediaQuery';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'fade';
  threshold?: number;
  imageMode?: boolean; // images fade only — no translation
}

const EASE_OUT: [number, number, number, number] = [0.0, 0.0, 0.2, 1];

export default function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  threshold = 0.08,
  imageMode = false,
}: ScrollRevealProps) {
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold });
  const reducedMotion = useReducedMotion();

  // Images are heavy — they appear, not float
  const yOffset = imageMode ? 0 : (direction === 'up' ? 14 : 0);
  const duration = imageMode ? 0.85 : 0.65;

  const transition: Transition = {
    duration: reducedMotion ? 0 : duration,
    delay:    reducedMotion ? 0 : delay,
    ease:     EASE_OUT,
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: reducedMotion ? 0 : yOffset }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: reducedMotion ? 0 : yOffset }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
