import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Transition } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import type { GalleryImage } from '../../types';

interface GalleryLightboxProps {
  isOpen: boolean;
  currentImage: GalleryImage;
  currentIndex: number;
  total: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const EASE_OUT: [number, number, number, number] = [0.0, 0.0, 0.2, 1];

export default function GalleryLightbox({
  isOpen,
  currentImage,
  currentIndex,
  total,
  onClose,
  onNext,
  onPrev,
}: GalleryLightboxProps) {
  const reducedMotion = useReducedMotion();

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape')      onClose();
    if (e.key === 'ArrowRight')  onNext();
    if (e.key === 'ArrowLeft')   onPrev();
  }, [onClose, onNext, onPrev]);

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleKeyDown]);

  const overlayTransition: Transition = { duration: reducedMotion ? 0 : 0.25, ease: EASE_OUT };
  const contentTransition: Transition = { duration: reducedMotion ? 0 : 0.3, ease: EASE_OUT };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer: ${currentImage.alt}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={overlayTransition}
          className="fixed inset-0 z-modal flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(13,9,5,0.97)' }}
          onClick={onClose}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-above flex items-center justify-center w-10 h-10 transition-all duration-250 focus-visible:outline-none focus-visible:shadow-brass-glow"
            style={{
              backgroundColor: 'rgba(36,26,15,0.6)',
              border: '1px solid rgba(176,136,64,0.3)',
              borderRadius: '4px',
              color: 'rgba(200,174,135,0.7)',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget;
              el.style.borderColor = '#B08840';
              el.style.color = '#F0D060';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget;
              el.style.borderColor = 'rgba(176,136,64,0.3)';
              el.style.color = 'rgba(200,174,135,0.7)';
            }}
            aria-label="Close image viewer"
          >
            <X size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>

          {/* Counter */}
          <div
            className="absolute top-5 left-1/2 -translate-x-1/2 font-sans text-label tracking-[0.1em]"
            style={{ color: 'rgba(160,136,88,0.6)' }}
            aria-live="polite"
            aria-atomic="true"
          >
            {currentIndex + 1} / {total}
          </div>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-above flex items-center justify-center w-10 h-10 transition-all duration-250 focus-visible:outline-none focus-visible:shadow-brass-glow"
            style={{
              backgroundColor: 'rgba(36,26,15,0.6)',
              border: '1px solid rgba(176,136,64,0.3)',
              borderRadius: '4px',
              color: 'rgba(200,174,135,0.7)',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget;
              el.style.borderColor = '#B08840';
              el.style.color = '#F0D060';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget;
              el.style.borderColor = 'rgba(176,136,64,0.3)';
              el.style.color = 'rgba(200,174,135,0.7)';
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-above flex items-center justify-center w-10 h-10 transition-all duration-250 focus-visible:outline-none focus-visible:shadow-brass-glow"
            style={{
              backgroundColor: 'rgba(36,26,15,0.6)',
              border: '1px solid rgba(176,136,64,0.3)',
              borderRadius: '4px',
              color: 'rgba(200,174,135,0.7)',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget;
              el.style.borderColor = '#B08840';
              el.style.color = '#F0D060';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget;
              el.style.borderColor = 'rgba(176,136,64,0.3)';
              el.style.color = 'rgba(200,174,135,0.7)';
            }}
            aria-label="Next image"
          >
            <ChevronRight size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>

          {/* Image */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.97 }}
            transition={contentTransition}
            className="relative max-w-5xl max-h-[85vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={`${currentImage.src}?auto=compress&cs=tinysrgb&w=1400&fit=max`}
              alt={currentImage.alt}
              width={currentImage.width}
              height={currentImage.height}
              loading="eager"
              decoding="async"
              className="max-h-[80vh] max-w-full mx-auto object-contain"
              style={{
                borderRadius: '6px',
                boxShadow: '0 8px 48px rgba(13,9,5,0.8)',
                border: '1px solid rgba(74,52,32,0.5)',
              }}
            />
            {currentImage.caption && (
              <p
                className="text-center font-sans text-label mt-3"
                style={{ color: 'rgba(160,136,88,0.7)' }}
              >
                {currentImage.caption}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
