import { useCallback } from 'react';
import { motion } from 'framer-motion';
import type { Transition } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { Clock, Instagram, Facebook, Star } from 'lucide-react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import { smoothScrollTo, generateWhatsAppEnquiry } from '../../utils/formatters';
import type { FooterConfig, HotelInfo, SocialLink, BusinessHours } from '../../types';

interface FooterProps {
  footer: FooterConfig;
  hotel: HotelInfo;
  social: SocialLink[];
  businessHours: BusinessHours;
}

const SOCIAL_ICONS: Record<string, LucideIcon> = { Instagram, Facebook, Star };
const EASE_OUT: [number, number, number, number] = [0.0, 0.0, 0.2, 1];

export default function Footer({ footer, hotel, social, businessHours }: FooterProps) {
  const [ref, isVisible] = useIntersectionObserver<HTMLElement>({ threshold: 0.05 });
  const reducedMotion = useReducedMotion();

  const handleLinkClick = useCallback((anchor?: string) => {
    if (anchor) smoothScrollTo(anchor);
  }, []);

  const handleEnquire = useCallback(() => {
    const url = generateWhatsAppEnquiry(hotel.name, hotel.whatsapp);
    window.open(url, '_blank', 'noopener,noreferrer');
  }, [hotel.name, hotel.whatsapp]);

  const transition: Transition = { duration: reducedMotion ? 0 : 0.6, ease: EASE_OUT };
  const fade = {
    initial:    { opacity: 0, y: reducedMotion ? 0 : 14 },
    animate:    isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: reducedMotion ? 0 : 14 },
    transition,
  };

  return (
    <footer
      ref={ref}
      role="contentinfo"
      aria-label="Site footer"
      style={{ backgroundColor: '#0D0905', borderTop: '1px solid rgba(74,52,32,0.5)' }}
    >
      {/* Ornamental top divider */}
      <div className="flex items-center justify-center py-7 gap-4" aria-hidden="true">
        <div className="h-px w-16 bg-[#4A3420]/60" />
        <span className="text-brass text-[10px] tracking-[0.2em]">❖</span>
        <div className="h-px w-16 bg-[#4A3420]/60" />
      </div>

      <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <motion.div
          {...fade}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8"
        >
          {/* Brand column — 5/12 on desktop */}
          <div className="lg:col-span-5">
            <div className="mb-4">
              <h2 className="font-serif text-xl font-normal leading-tight text-lantern">
                {hotel.name}
              </h2>
              <p className="font-sans text-label tracking-[0.15em] uppercase mt-1 text-marigold">
                {hotel.category}
              </p>
            </div>
            <p className="font-serif italic text-base leading-relaxed mb-6" style={{ color: 'rgba(200,174,135,0.6)' }}>
              &ldquo;{footer.tagline}&rdquo;
            </p>

            {/* Engraved plaque address */}
            <address
              className="not-italic font-sans text-sm leading-relaxed mb-6 p-4"
              style={{
                backgroundColor: '#181208',
                border: '1px solid rgba(74,52,32,0.5)',
                borderRadius: '4px',
                color: 'rgba(160,136,88,0.85)',
              }}
            >
              <a
                href={hotel.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-parchment transition-colors duration-250 focus-visible:outline-none focus-visible:shadow-brass-glow rounded-sm"
                aria-label={`Open ${hotel.address.full} in Google Maps`}
              >
                {hotel.address.street}, {hotel.address.area}<br />
                {hotel.address.city} — {hotel.address.pincode}
              </a>
              <div className="mt-2 pt-2" style={{ borderTop: '1px solid rgba(74,52,32,0.4)' }}>
                <a href={`tel:${hotel.phone.replace(/\s/g, '')}`} className="hover:text-parchment transition-colors duration-250">
                  {hotel.phone}
                </a>
              </div>
            </address>

            {/* Social coins — circular, brass bordered */}
            <div className="flex items-center gap-3" aria-label="Social media links">
              {social.map(link => {
                const Icon = SOCIAL_ICONS[link.icon];
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-250 focus-visible:outline-none focus-visible:shadow-brass-glow"
                    style={{
                      border: '1px solid rgba(176,136,64,0.4)',
                      backgroundColor: 'transparent',
                      color: 'rgba(160,136,88,0.7)',
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget;
                      el.style.borderColor = '#B08840';
                      el.style.color = '#F0D060';
                      el.style.backgroundColor = 'rgba(36,26,15,0.6)';
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget;
                      el.style.borderColor = 'rgba(176,136,64,0.4)';
                      el.style.color = 'rgba(160,136,88,0.7)';
                      el.style.backgroundColor = 'transparent';
                    }}
                    aria-label={`${link.label} (opens in new tab)`}
                  >
                    {Icon && <Icon size={13} strokeWidth={1.5} aria-hidden="true" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation columns — 7/12 on desktop */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            {footer.columns.map(col => (
              <div key={col.heading}>
                <h3
                  className="font-sans text-label font-medium tracking-[0.12em] uppercase mb-4"
                  style={{ color: 'rgba(160,136,88,0.5)' }}
                >
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-2.5" role="list">
                  {col.links.map(link => (
                    <li key={link.label}>
                      {link.anchor ? (
                        <button
                          onClick={() => handleLinkClick(link.anchor)}
                          className="font-sans text-sm text-left transition-colors duration-250 focus-visible:outline-none focus-visible:shadow-brass-glow rounded-sm"
                          style={{ color: 'rgba(200,174,135,0.65)' }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#F0D060'; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(200,174,135,0.65)'; }}
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noopener noreferrer' : undefined}
                          className="font-sans text-sm transition-colors duration-250 focus-visible:outline-none focus-visible:shadow-brass-glow rounded-sm"
                          style={{ color: 'rgba(200,174,135,0.65)' }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#F0D060'; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(200,174,135,0.65)'; }}
                        >
                          {link.label}
                          {link.external && <span className="sr-only"> (opens in new tab)</span>}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Hours mini-panel */}
            <div className="md:col-span-3 lg:col-span-1 col-span-2">
              <h3
                className="font-sans text-label font-medium tracking-[0.12em] uppercase mb-4"
                style={{ color: 'rgba(160,136,88,0.5)' }}
              >
                Hours
              </h3>
              <ul className="flex flex-col gap-1.5" role="list">
                {[
                  ['Front Desk', businessHours.frontDesk],
                  ['Check-in',   businessHours.checkIn],
                  ['Check-out',  businessHours.checkOut],
                ].map(([label, val]) => (
                  <li key={label} className="flex items-center gap-1.5">
                    <Clock size={10} strokeWidth={1.5} className="text-brass/60 flex-shrink-0" aria-hidden="true" />
                    <span className="font-sans text-label" style={{ color: 'rgba(200,174,135,0.5)' }}>
                      {label}:
                    </span>
                    <span className="font-sans text-label" style={{ color: 'rgba(200,174,135,0.75)' }}>
                      {val}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(74,52,32,0.3)' }}
        >
          <p className="font-sans text-label text-center sm:text-left" style={{ color: 'rgba(90,69,53,0.9)' }}>
            {footer.copyright}
          </p>

          <div className="flex items-center gap-5">
            {footer.legalLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                className="font-sans text-label transition-colors duration-250 focus-visible:outline-none focus-visible:shadow-brass-glow rounded-sm"
                style={{ color: 'rgba(90,69,53,0.9)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(200,174,135,0.6)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(90,69,53,0.9)'; }}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={handleEnquire}
              className="font-sans text-label transition-colors duration-250 focus-visible:outline-none focus-visible:shadow-brass-glow rounded-sm"
              style={{ color: '#E8951A' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#F4A830'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#E8951A'; }}
              aria-label="Plan your stay — open WhatsApp enquiry"
            >
              {hotel.phone}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
