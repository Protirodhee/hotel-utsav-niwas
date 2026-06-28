import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';
import type { HotelStoryConfig } from '../../types';

interface HotelStorySectionProps {
  story: HotelStoryConfig;
}

export default function HotelStorySection({ story }: HotelStorySectionProps) {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="bg-haveli-night section-padding texture-noise"
    >
      <div className="content-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image with warm halo */}
          <ScrollReveal direction="fade" delay={0} threshold={0.1} imageMode>
            <div
              className="relative rounded-lg overflow-hidden img-warm-tint"
              style={{
                aspectRatio: '3/4',
                boxShadow: '0 8px 48px rgba(13,9,5,0.75), 0 2px 8px rgba(13,9,5,0.5)',
              }}
            >
              {/* Atmospheric halo — radial warm glow behind image */}
              <div
                className="absolute -inset-6 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(36,26,15,0.6) 0%, transparent 70%)',
                  zIndex: -1,
                }}
                aria-hidden="true"
              />
              <img
                src={`${story.image.src}?auto=compress&cs=tinysrgb&w=900&h=1200&fit=crop`}
                alt={story.image.alt}
                width={story.image.width}
                height={story.image.height}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              {/* Warm amber tint overlay */}
              <div className="absolute inset-0 bg-[rgba(232,149,26,0.05)] pointer-events-none mix-blend-multiply" aria-hidden="true" />
            </div>
          </ScrollReveal>

          {/* Copy */}
          <ScrollReveal direction="up" delay={0.15} threshold={0.1}>
            <div className="flex flex-col gap-7">
              <SectionHeading
                id="story-heading"
                label="Our Story"
                title={story.headline}
                align="left"
              />

              <div className="flex flex-col gap-5 mt-2">
                {story.paragraphs.map((para, i) => (
                  <p key={i} className="font-sans text-base leading-[1.75]" style={{ color: 'rgba(200,174,135,0.8)' }}>
                    {para}
                  </p>
                ))}
              </div>

              {story.signature && (
                <p className="font-serif text-h4 italic mt-2" style={{ color: '#D4AC58' }}>
                  — {story.signature}
                </p>
              )}

              {/* Ornamental brass ruled separator */}
              <div className="flex items-center gap-4 mt-2" aria-hidden="true">
                <div className="h-px flex-1 bg-[#4A3420]/60" />
                <span className="text-brass text-[10px] tracking-[0.2em]">❖</span>
                <div className="h-px w-12 bg-[#4A3420]/60" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
