import { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageSquare } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import { generateWhatsAppEnquiry } from '../../utils/formatters';
import type { HotelInfo } from '../../types';

interface StickyMobileCTAProps {
  hotel: HotelInfo;
}

export default function StickyMobileCTA({ hotel }: StickyMobileCTAProps) {
  const { isScrolled } = useScrollPosition();
  const reducedMotion = useReducedMotion();

  const handleEnquire = useCallback(() => {
    const url = generateWhatsAppEnquiry(hotel.name, hotel.whatsapp);
    window.open(url, '_blank', 'noopener,noreferrer');
  }, [hotel.name, hotel.whatsapp]);

  return (
    <AnimatePresence>
      {isScrolled && (
        <motion.div
          key="sticky-cta"
          initial={{ y: reducedMotion ? 0 : 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: reducedMotion ? 0 : 80, opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.0, 0.0, 0.2, 1] }}
          className="fixed bottom-0 left-0 right-0 z-sticky lg:hidden"
          role="region"
          aria-label="Quick contact actions"
        >
          {/* Top fade */}
          <div
            className="h-6 pointer-events-none"
            style={{ background: 'linear-gradient(to top, #0D0905, transparent)' }}
            aria-hidden="true"
          />
          <div
            className="px-4 py-3 pb-[env(safe-area-inset-bottom,0.75rem)]"
            style={{
              backgroundColor: '#0D0905',
              borderTop: '1px solid rgba(74,52,32,0.5)',
            }}
          >
            <div className="flex gap-3 max-w-sm mx-auto">
              {/* Call */}
              <a
                href={`tel:${hotel.phone.replace(/\s/g, '')}`}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 font-sans text-sm font-medium transition-all duration-250 focus-visible:outline-none focus-visible:shadow-brass-glow"
                style={{
                  backgroundColor: 'transparent',
                  border: '1px solid rgba(176,136,64,0.5)',
                  borderRadius: '4px',
                  color: 'rgba(200,174,135,0.8)',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget;
                  el.style.borderColor = '#B08840';
                  el.style.color = '#F0D060';
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget;
                  el.style.borderColor = 'rgba(176,136,64,0.5)';
                  el.style.color = 'rgba(200,174,135,0.8)';
                }}
                aria-label={`Call reception at ${hotel.phone}`}
              >
                <Phone size={14} strokeWidth={1.5} aria-hidden="true" />
                <span>Call</span>
              </a>

              {/* Enquire */}
              <button
                onClick={handleEnquire}
                className="btn-primary flex-1 text-sm py-3 focus-visible:outline-none focus-visible:shadow-brass-glow"
                aria-label="Send a WhatsApp enquiry for your stay"
              >
                <MessageSquare size={14} strokeWidth={1.5} aria-hidden="true" />
                <span>Enquire</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
