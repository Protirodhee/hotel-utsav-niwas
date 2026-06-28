import { getIcon } from '../../utils/icons';
import { ExternalLink } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';
import type { LocationConfig, HotelInfo } from '../../types';

interface LocationSectionProps {
  location: LocationConfig;
  hotel: HotelInfo;
}

export default function LocationSection({ location, hotel }: LocationSectionProps) {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-haveli-stone section-padding texture-noise"
    >
      <div className="content-container">
        <ScrollReveal className="mb-14">
          <SectionHeading
            id="location-heading"
            label="Location"
            title={location.headline}
            subtitle={location.subtext}
            align="center"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start">
          {/* Map embed */}
          <ScrollReveal className="lg:col-span-3" direction="fade" delay={0} imageMode>
            <div
              className="overflow-hidden"
              style={{
                borderRadius: '6px',
                border: '1px solid rgba(74,52,32,0.7)',
                boxShadow: '0 4px 24px rgba(13,9,5,0.6)',
                aspectRatio: '4/3',
              }}
            >
              <iframe
                title={`Map showing ${hotel.name} location in ${hotel.address.city}`}
                src={location.mapEmbedUrl}
                width="100%"
                height="100%"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label={`Interactive map: ${hotel.name}, ${hotel.address.full}`}
                style={{ filter: 'invert(90%) hue-rotate(185deg) brightness(0.85) saturate(0.7)' }}
              />
            </div>
          </ScrollReveal>

          {/* Info panel */}
          <ScrollReveal className="lg:col-span-2" direction="up" delay={0.15}>
            <div className="flex flex-col gap-6">

              {/* Nearby landmarks */}
              <div>
                <h3 className="font-sans text-label font-medium tracking-[0.12em] uppercase text-marigold mb-4">
                  Nearby
                </h3>
                <ul className="flex flex-col gap-3" role="list">
                  {location.landmarks.map(lm => {
                    const Icon = getIcon(lm.icon);
                    return (
                      <li key={lm.name} className="flex items-center gap-3">
                        <div
                          className="w-7 h-7 flex items-center justify-center flex-shrink-0"
                          style={{
                            backgroundColor: '#241A0F',
                            border: '1px solid rgba(74,52,32,0.7)',
                            borderRadius: '4px',
                          }}
                        >
                          <Icon size={12} strokeWidth={1.5} className="text-brass" aria-hidden="true" />
                        </div>
                        <div className="flex items-center justify-between flex-1 min-w-0">
                          <span className="font-sans text-sm text-parchment-dim truncate">
                            {lm.name}
                          </span>
                          <span className="font-sans text-label text-brass/80 ml-2 flex-shrink-0">
                            {lm.distance}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Directions note */}
              <div
                className="p-4 font-sans text-sm text-parchment-dim leading-relaxed"
                style={{
                  backgroundColor: '#241A0F',
                  border: '1px solid rgba(74,52,32,0.6)',
                  borderRadius: '4px',
                }}
              >
                {location.directions}
              </div>

              {/* CTAs */}
              <div className="flex flex-col gap-2.5">
                <a
                  href={hotel.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary justify-center focus-visible:outline-none focus-visible:shadow-brass-glow"
                  aria-label={`Get directions to ${hotel.name} (opens Google Maps)`}
                >
                  <ExternalLink size={13} strokeWidth={1.5} aria-hidden="true" />
                  Get Directions
                </a>
                <a
                  href={`tel:${hotel.phone.replace(/\s/g, '')}`}
                  className="btn-ghost justify-center focus-visible:outline-none focus-visible:shadow-brass-glow"
                  aria-label={`Call reception at ${hotel.phone}`}
                >
                  {hotel.phone}
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
