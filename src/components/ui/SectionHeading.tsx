import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  id?: string;
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  titleClassName?: string;
}

const EASE_REVEAL: [number, number, number, number] = [0.76, 0, 0.24, 1];

export default function SectionHeading({
  id,
  label,
  title,
  subtitle,
  align = 'center',
  titleClassName,
}: SectionHeadingProps) {
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.15 });
  const reducedMotion = useReducedMotion();
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div ref={ref} className={`flex flex-col gap-3 ${alignClass}`}>
      {label && (
        <motion.span
          className="section-label"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: reducedMotion ? 0 : 8 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: 0, ease: [0.0, 0.0, 0.2, 1] }}
        >
          {label}
        </motion.span>
      )}

      {/* Heading — clipPath draw-in on scroll */}
      <div className="overflow-hidden">
        <motion.h2
          id={id}
          className={`font-serif text-h2 font-medium text-lantern leading-tight ${titleClassName ?? ''}`}
          initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
          animate={isVisible
            ? { opacity: 1, clipPath: 'inset(0 0% 0 0)' }
            : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }
          }
          transition={{
            duration:  reducedMotion ? 0 : 0.85,
            delay:     label ? 0.15 : 0,
            ease:      EASE_REVEAL,
          }}
        >
          {title}
        </motion.h2>
      </div>

      {subtitle && (
        <motion.p
          className={`font-sans text-body-lg leading-relaxed max-w-xl ${align === 'center' ? 'mx-auto' : ''}`}
          style={{ color: 'rgba(212,184,122,0.80)' }}
          initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: reducedMotion ? 0 : 10 }}
          transition={{ duration: reducedMotion ? 0 : 0.6, delay: label ? 0.3 : 0.15, ease: [0.0, 0.0, 0.2, 1] }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
