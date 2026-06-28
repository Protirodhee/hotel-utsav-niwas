import { useState, useCallback } from 'react';
import type { GalleryImage } from '../types';

interface LightboxState {
  isOpen: boolean;
  currentIndex: number;
  images: GalleryImage[];
}

export function useLightbox(images: GalleryImage[]) {
  const [state, setState] = useState<LightboxState>({
    isOpen:       false,
    currentIndex: 0,
    images,
  });

  const open = useCallback((index: number) => {
    setState(s => ({ ...s, isOpen: true, currentIndex: index }));
    document.body.style.overflow = 'hidden';
  }, []);

  const close = useCallback(() => {
    setState(s => ({ ...s, isOpen: false }));
    document.body.style.overflow = '';
  }, []);

  const next = useCallback(() => {
    setState(s => ({
      ...s,
      currentIndex: (s.currentIndex + 1) % s.images.length,
    }));
  }, []);

  const prev = useCallback(() => {
    setState(s => ({
      ...s,
      currentIndex: (s.currentIndex - 1 + s.images.length) % s.images.length,
    }));
  }, []);

  return {
    isOpen:       state.isOpen,
    currentIndex: state.currentIndex,
    currentImage: state.images[state.currentIndex],
    open,
    close,
    next,
    prev,
    total: state.images.length,
  };
}
