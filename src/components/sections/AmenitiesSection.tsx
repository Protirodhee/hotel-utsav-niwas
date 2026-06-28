import { getIcon } from '../../utils/icons';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';
import type { AmenityGroup } from '../../types';

interface AmenitiesSectionProps {
  amenities: AmenityGroup[];
}

// Featured highlights that lead the section visually
const FEATURE_HIGHLIGHTS = [
  { icon: 'Wifi',     label: 'Free High-Speed Wi-Fi',     detail: 'All rooms & common areas' },
  { icon: 'Wind',     label: 'Air Conditioning',           detail: 'Climate-controlled rooms' },
  { icon: 'Utensils', label: 'In-House Restaurant',        detail: 'Breakfast & dinner service' },
  { icon: 'Car',      label: 'Airport Transfers',          detail: 'On-request taxi service' },
  { icon: 'Leaf',     label: 'Garden & Courtyard',         detail: 'Quiet outdoor seating' },
  { icon: 'Phone',    label: '24-Hour Front Desk',          detail: 'Always here when you need us' },
];

export default function AmenitiesSection({ amenities }: AmenitiesSectionProps) {
  // Flatten all items for the compact list
  const allItems = amenities.flatMap(group => group.items);

  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="bg-haveli-teak section-padding texture-noise"
    >
      <div className="content-container">
        <ScrollReveal className="mb-14">
          <SectionHeading
            id="amenities-heading"
            label="Facilities"
            title="Everything You Need"
            subtitle="Honest, complete, and exactly as described."
            align="center"
          />
        </ScrollReveal>

        {/* Feature highlights — 6 large cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-14">
          {FEATURE_HIGHLIGHTS.map((feat, i) => {
            const Icon = getIcon(feat.icon);
            return (
              <ScrollReveal key={feat.label} delay={i * 0.07} direction="up">
                <div
                  className="group flex flex-col gap-3 p-5 rounded-lg transition-all duration-300"
                  style={{
                    backgroundColor: '#181208',
                    border: '1px solid rgba(74,52,32,0.7)',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = '#B08840';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(74,52,32,0.7)';
                  }}
                >
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0 rounded-sm"
                    style={{
                      backgroundColor: 'rgba(176,136,64,0.1)',
                      border: '1px solid rgba(176,136,64,0.3)',
                    }}
                  >
                    <Icon size={18} strokeWidth={1.5} className="text-marigold" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-sans text-sm font-medium text-parchment leading-tight">{feat.label}</p>
                    <p className="font-sans text-label text-parchment-dim mt-1">{feat.detail}</p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Ornamental divider */}
        <ScrollReveal className="mb-10" delay={0.05}>
          <div className="divider-ornament" aria-hidden="true">
            <span className="text-brass text-[10px] tracking-[0.2em]">❖</span>
          </div>
        </ScrollReveal>

        {/* Complete amenity checklist — compact, scannable */}
        <ScrollReveal delay={0.1}>
          <div>
            <p className="font-sans text-label font-medium tracking-[0.12em] uppercase text-marigold text-center mb-6">
              Complete Amenity List
            </p>
            <ul
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-3"
              aria-label="Full amenity list"
            >
              {allItems.map(item => (
                <li key={item.label} className="flex items-center gap-2">
                  <CheckCircle2
                    size={13}
                    strokeWidth={1.5}
                    className="text-brass flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-sans text-sm" style={{ color: 'rgba(212,184,122,0.8)' }}>
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
