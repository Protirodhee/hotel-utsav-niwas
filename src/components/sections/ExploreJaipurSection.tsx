import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';
import type { Attraction } from '../../types';

interface ExploreJaipurSectionProps {
  attractions: Attraction[];
}

const CATEGORY_LABELS: Record<string, string> = {
  monument:   'Monument',
  market:     'Market',
  temple:     'Temple',
  garden:     'Garden',
  museum:     'Museum',
  experience: 'Experience',
  restaurant: 'Restaurant',
};

export default function ExploreJaipurSection({ attractions }: ExploreJaipurSectionProps) {
  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="bg-haveli-stone section-padding texture-noise"
    >
      <div className="content-container">
        <ScrollReveal className="mb-14">
          <SectionHeading
            id="explore-heading"
            label="Explore"
            title="Jaipur at Your Door"
            subtitle="The city's finest landmarks are a short ride away. We can arrange transport, suggest timings, and share the routes worth taking."
            align="center"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {attractions.map((attraction, i) => (
            <ScrollReveal key={attraction.id} delay={i * 0.07} direction="up">
              <article
                className="group card-haveli overflow-hidden"
                aria-label={attraction.name}
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ aspectRatio: '3/2' }}>
                  <img
                    src={`${attraction.image.src}?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop`}
                    alt={attraction.image.alt}
                    width={attraction.image.width}
                    height={attraction.image.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.04]"
                    style={{ filter: 'brightness(0.8) saturate(0.85)' }}
                  />
                  {/* Bottom gradient */}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0D0905]/80 to-transparent pointer-events-none" aria-hidden="true" />
                  {/* Category badge — bottom left, brass-framed */}
                  <div className="absolute bottom-2 left-2">
                    <span
                      className="font-sans text-label font-medium tracking-[0.1em] uppercase px-2 py-1 block"
                      style={{
                        backgroundColor: 'rgba(36,26,15,0.85)',
                        border: '1px solid rgba(176,136,64,0.5)',
                        borderRadius: '4px',
                        color: 'rgba(200,174,135,0.85)',
                        backdropFilter: 'blur(4px)',
                      }}
                    >
                      {CATEGORY_LABELS[attraction.category] ?? attraction.category}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-serif text-h4 text-lantern mb-1.5">
                    {attraction.name}
                  </h3>
                  <p className="font-sans text-sm text-parchment-dim leading-relaxed line-clamp-2 mb-3">
                    {attraction.description}
                  </p>
                  <div
                    className="flex items-center justify-between pt-2.5"
                    style={{ borderTop: '1px solid rgba(74,52,32,0.5)' }}
                  >
                    <span className="font-sans text-label text-parchment-dim">
                      {attraction.distance} away
                    </span>
                    <span className="font-sans text-label text-brass">
                      ~{attraction.travelTime}
                    </span>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
