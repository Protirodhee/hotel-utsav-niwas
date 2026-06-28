import { useCallback } from 'react';
import { motion } from 'framer-motion';
import type { Variants, Transition } from 'framer-motion';
import { MapPin, ChevronDown, CheckCircle } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import { smoothScrollTo, generateWhatsAppEnquiry } from '../../utils/formatters';
import type { HeroConfig, HotelInfo } from '../../types';

interface HeroSectionProps {
  hero: HeroConfig;
  hotel: HotelInfo;
}

const EASE_OUT: [number, number, number, number] = [0.0, 0.0, 0.2, 1];
const EASE_REVEAL: [number, number, number, number] = [0.76, 0, 0.24, 1];

const makeVariants = (delay: number, y = 0, duration = 0.8): Variants => ({
  hidden:  { opacity: 0, y },
  visible: { opacity: 1, y: 0, transition: { duration, delay, ease: EASE_OUT } },
});

const fadeTrans = (delay: number, duration = 0.8): Transition => ({
  duration, delay, ease: EASE_OUT,
});

export default function HeroSection({ hero, hotel }: HeroSectionProps) {
  const reducedMotion = useReducedMotion();

  const handlePrimaryClick = useCallback(() => {
    const url = generateWhatsAppEnquiry(hotel.name, hotel.whatsapp);
    window.open(url, '_blank', 'noopener,noreferrer');
  }, [hotel.name, hotel.whatsapp]);

  const handleSecondaryClick = useCallback(() => {
    smoothScrollTo(hero.secondaryCtaAnchor);
  }, [hero.secondaryCtaAnchor]);

  const handleScrollIndicator = useCallback(() => {
    smoothScrollTo('#why-stay');
  }, []);

  return (
    <section
      id="hero"
      aria-label="Hotel hero — welcome"
      className="relative w-full h-screen min-h-[640px] max-h-[1000px] md:min-h-[700px] flex flex-col"
    >
      {/* Background image */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={`${hero.backgroundImage.src}?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop`}
          alt={hero.backgroundImage.alt}
          width={hero.backgroundImage.width}
          height={hero.backgroundImage.height}
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover object-center"
          style={{ filter: 'brightness(0.72) saturate(0.85)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0905]/94 via-[#0D0905]/48 to-[#0D0905]/14" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(13,9,5,0.55)_100%)]" />
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#0D0905]/55 to-transparent" />
      </div>

      {/* Hero content — bottom-aligned */}
      <div className="relative z-above flex-1 flex flex-col justify-end pb-16 md:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto w-full">

          {/* Ornamental heading above headline */}
          <motion.div
            variants={makeVariants(0.1)}
            initial="hidden"
            animate="visible"
            className="mb-5"
            aria-hidden="true"
          >
            <span
              className="text-[#B08840] font-sans tracking-[0.2em] text-[10px] leading-none"
            >
              ✦ HOTEL UTSAV NIWAS ✦
            </span>
          </motion.div>

          {/* Location badge */}
          <motion.div
            variants={makeVariants(0.15)}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-1.5 mb-5"
          >
            <MapPin size={12} strokeWidth={1.5} className="text-brass flex-shrink-0" aria-hidden="true" />
            <span className="font-sans text-label font-medium tracking-[0.15em] uppercase" style={{ color: 'rgba(212,184,122,0.85)' }}>
              {hotel.address.area}, {hotel.address.city}
            </span>
          </motion.div>

          {/* Headline — clipPath reveal */}
          <div className="overflow-hidden mb-5">
            <motion.h1
              initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
              animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
              transition={reducedMotion
                ? { duration: 0 }
                : { duration: 1.1, delay: 0.35, ease: EASE_REVEAL }
              }
              className="font-serif text-display font-light leading-[1.05] tracking-tight"
              style={{ color: '#F0D060' }}
            >
              {hero.headline}
            </motion.h1>
          </div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reducedMotion ? { duration: 0 } : fadeTrans(0.9)}
            className="font-sans text-body-lg max-w-lg leading-relaxed mb-10"
            style={{ color: 'rgba(212,184,122,0.82)' }}
          >
            {hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reducedMotion ? { duration: 0 } : fadeTrans(1.05)}
            className="flex flex-col sm:flex-row gap-3 mb-12"
          >
            <button
              onClick={handlePrimaryClick}
              className="btn-primary focus-visible:outline-none focus-visible:shadow-brass-glow"
              aria-label="Plan your stay at Hotel Utsav Niwas"
            >
              {hero.ctaLabel}
            </button>
            <button
              onClick={handleSecondaryClick}
              className="btn-ghost focus-visible:outline-none focus-visible:shadow-brass-glow"
              aria-label="Explore our rooms"
            >
              {hero.secondaryCtaLabel}
            </button>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reducedMotion ? { duration: 0 } : fadeTrans(1.2)}
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
            aria-label="Guest trust indicators"
          >
            <div className="flex items-center gap-1.5">
              <CheckCircle size={13} strokeWidth={1.5} className="text-brass flex-shrink-0" aria-hidden="true" />
              <span className="font-sans text-label font-medium tracking-[0.05em]" style={{ color: 'rgba(240,208,96,0.85)' }}>
                Reviewed on Google
              </span>
            </div>
            <span className="hidden sm:block w-px h-3" style={{ backgroundColor: 'rgba(74,52,32,0.9)' }} aria-hidden="true" />
            <span className="font-sans text-label tracking-[0.05em]" style={{ color: 'rgba(212,184,122,0.75)' }}>
              Check-in from {hotel.checkIn}
            </span>
            <span className="hidden sm:block w-px h-3" style={{ backgroundColor: 'rgba(74,52,32,0.9)' }} aria-hidden="true" />
            <span className="font-sans text-label tracking-[0.05em]" style={{ color: 'rgba(212,184,122,0.75)' }}>
              {hotel.totalRooms} rooms · Family-run
            </span>
          </motion.div>
        </div>
      </div>

      {/* Flame scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reducedMotion ? { duration: 0 } : { duration: 0.6, delay: 1.6 }}
        onClick={handleScrollIndicator}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-above flex flex-col items-center gap-2.5 text-parchment/40 hover:text-parchment/70 transition-colors duration-250 focus-visible:outline-none"
        aria-label="Scroll down to explore"
      >
        <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-parchment/40">Discover</span>
        {reducedMotion ? (
          <ChevronDown size={14} strokeWidth={1.5} className="text-brass/60" aria-hidden="true" />
        ) : (
          <div className="flame-line" aria-hidden="true" />
        )}
      </motion.button>
    </section>
  );
}
