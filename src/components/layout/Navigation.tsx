import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import { smoothScrollTo, generateWhatsAppEnquiry } from '../../utils/formatters';
import type { NavigationItem, HotelInfo } from '../../types';

interface NavigationProps {
  items: NavigationItem[];
  hotel: HotelInfo;
}

export default function Navigation({ items, hotel }: NavigationProps) {
  const { isScrolled } = useScrollPosition();
  const reducedMotion = useReducedMotion();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstFocusableRef = useRef<HTMLButtonElement>(null);

  const handleNavClick = useCallback((anchor: string) => {
    setIsMenuOpen(false);
    smoothScrollTo(anchor);
  }, []);

  const handleEnquire = useCallback(() => {
    const url = generateWhatsAppEnquiry(hotel.name, hotel.whatsapp);
    window.open(url, '_blank', 'noopener,noreferrer');
  }, [hotel.name, hotel.whatsapp]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setIsMenuOpen(false); menuButtonRef.current?.focus(); }
      if (e.key === 'Tab') {
        const focusable = drawerRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    firstFocusableRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handleKeyDown); document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  useEffect(() => {
    const sectionIds = items.map(i => i.anchor.replace('#', ''));
    const observers: IntersectionObserver[] = [];
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach(o => o.disconnect());
  }, [items]);

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-sticky transition-all duration-350 ease-out ${
          isScrolled
            ? 'bg-[#0D0905]/93 backdrop-blur-md border-b border-[#4A3420]/45 shadow-haveli-sm'
            : 'bg-transparent'
        }`}
      >
        <nav
          className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-18 lg:h-20"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <button
            onClick={() => smoothScrollTo('#hero')}
            className="flex flex-col items-start leading-tight focus-visible:outline-none focus-visible:shadow-brass-glow rounded-sm transition-opacity duration-250 hover:opacity-80"
            aria-label={`${hotel.name} — scroll to top`}
          >
            <span className="font-serif text-lg font-normal tracking-wide leading-none text-lantern">
              {hotel.name}
            </span>
            <span className="font-sans text-label font-medium tracking-[0.15em] uppercase mt-0.5 text-marigold">
              {hotel.category}
            </span>
          </button>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-8" role="list">
            {items.map(item => {
              const sectionId = item.anchor.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <li key={item.label}>
                  <button
                    onClick={() => handleNavClick(item.anchor)}
                    className={`font-sans text-sm font-medium transition-colors duration-250 relative py-1.5 flex items-center gap-1.5 focus-visible:outline-none focus-visible:shadow-brass-glow rounded-sm ${
                      isActive ? 'text-lantern' : 'text-parchment/75 hover:text-parchment'
                    }`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {isActive && (
                      <span className="w-1 h-1 rounded-full bg-brass flex-shrink-0" aria-hidden="true" />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${hotel.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-1.5 font-sans text-sm font-medium text-parchment/70 hover:text-parchment transition-colors duration-250"
              aria-label={`Call reception: ${hotel.phone}`}
            >
              <Phone size={13} strokeWidth={1.5} aria-hidden="true" />
              <span>Call Reception</span>
            </a>
            <button
              onClick={handleEnquire}
              className="btn-primary text-xs px-5 py-2.5 focus-visible:outline-none focus-visible:shadow-brass-glow"
              aria-label="Plan your stay — send an enquiry"
            >
              Plan Your Stay
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            ref={menuButtonRef}
            onClick={() => setIsMenuOpen(v => !v)}
            className="lg:hidden p-2 -mr-2 rounded-sm text-parchment hover:text-lantern transition-colors duration-250 focus-visible:outline-none focus-visible:shadow-brass-glow"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-drawer"
          >
            {isMenuOpen
              ? <X size={22} strokeWidth={1.5} aria-hidden="true" />
              : <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
            }
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.25 }}
              className="fixed inset-0 z-overlay bg-[#0D0905]/75 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              key="drawer"
              id="mobile-drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.0, 0.0, 0.2, 1] }}
              className="fixed top-0 right-0 bottom-0 z-modal w-72 flex flex-col lg:hidden"
              style={{ backgroundColor: '#181208', borderLeft: '1px solid rgba(74,52,32,0.7)' }}
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-[#4A3420]/55">
                <div>
                  <p className="font-serif text-base text-lantern leading-tight">{hotel.name}</p>
                  <p className="font-sans text-label text-marigold tracking-[0.15em] uppercase mt-0.5">{hotel.category}</p>
                </div>
                <button
                  ref={firstFocusableRef}
                  onClick={() => { setIsMenuOpen(false); menuButtonRef.current?.focus(); }}
                  className="p-2 -mr-2 text-parchment/60 hover:text-parchment transition-colors duration-250 focus-visible:outline-none focus-visible:shadow-brass-glow rounded-sm"
                  aria-label="Close navigation menu"
                >
                  <X size={20} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex-1 px-6 py-6 overflow-y-auto" aria-label="Mobile navigation">
                <ul className="flex flex-col gap-1" role="list">
                  {items.map(item => {
                    const sectionId = item.anchor.replace('#', '');
                    const isActive = activeSection === sectionId;
                    return (
                      <li key={item.label}>
                        <button
                          onClick={() => handleNavClick(item.anchor)}
                          className={`w-full text-left px-3 py-3 rounded-sm font-sans text-base font-medium transition-colors duration-250 flex items-center gap-2 ${
                            isActive
                              ? 'text-lantern bg-[#241A0F]'
                              : 'text-parchment/80 hover:text-parchment hover:bg-[#241A0F]/60'
                          }`}
                          aria-current={isActive ? 'true' : undefined}
                        >
                          {isActive && <span className="w-1 h-1 rounded-full bg-brass flex-shrink-0" aria-hidden="true" />}
                          {item.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Drawer CTAs */}
              <div className="px-6 py-6 border-t border-[#4A3420]/55 flex flex-col gap-3">
                <button
                  onClick={handleEnquire}
                  className="btn-primary w-full justify-center focus-visible:outline-none focus-visible:shadow-brass-glow"
                  aria-label="Plan your stay"
                >
                  Plan Your Stay
                </button>
                <a
                  href={`tel:${hotel.phone.replace(/\s/g, '')}`}
                  className="btn-ghost w-full justify-center focus-visible:outline-none focus-visible:shadow-brass-glow"
                  aria-label={`Call reception: ${hotel.phone}`}
                >
                  <Phone size={14} strokeWidth={1.5} aria-hidden="true" />
                  <span>Call Reception</span>
                </a>
                <p className="text-center font-sans text-label text-parchment/40 mt-1">{hotel.phone}</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
