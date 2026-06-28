import { getIcon } from '../../utils/icons';
import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';
import type { DiningConfig } from '../../types';

interface DiningSectionProps {
  dining: DiningConfig;
}

export default function DiningSection({ dining }: DiningSectionProps) {
  return (
    <section
      id="dining"
      aria-labelledby="dining-heading"
      className="bg-haveli-stone section-padding texture-noise"
    >
      <div className="content-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Copy — left on desktop */}
          <ScrollReveal direction="up" delay={0}>
            <div className="flex flex-col gap-6">
              <SectionHeading
                id="dining-heading"
                label="Dining"
                title={dining.headline}
                subtitle={dining.subheadline}
                align="left"
              />

              <p className="font-sans text-base leading-[1.75]" style={{ color: 'rgba(200,174,135,0.80)' }}>
                {dining.description}
              </p>

              {/* Highlights */}
              <ul className="grid grid-cols-2 gap-3 mt-1" aria-label="Dining highlights">
                {dining.highlights.map(item => {
                  const Icon = getIcon(item.icon);
                  return (
                    <li key={item.label} className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: '#241A0F',
                          border: '1px solid rgba(74,52,32,0.7)',
                          borderRadius: '4px',
                        }}
                      >
                        <Icon size={14} strokeWidth={1.5} className="text-marigold" aria-hidden="true" />
                      </div>
                      <span className="font-sans text-sm text-parchment-dim">{item.label}</span>
                    </li>
                  );
                })}
              </ul>

              {dining.note && (
                <p
                  className="font-sans text-sm italic leading-relaxed border-brass-left mt-1"
                  style={{ color: 'rgba(160,136,88,0.9)' }}
                >
                  {dining.note}
                </p>
              )}
            </div>
          </ScrollReveal>

          {/* Image — right on desktop */}
          <ScrollReveal direction="fade" delay={0.15} imageMode>
            <div
              className="relative rounded-lg overflow-hidden img-warm-tint"
              style={{
                aspectRatio: '4/3',
                boxShadow: '0 8px 32px rgba(13,9,5,0.75)',
              }}
            >
              <img
                src={`${dining.image.src}?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop`}
                alt={dining.image.alt}
                width={dining.image.width}
                height={dining.image.height}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[rgba(232,149,26,0.04)] mix-blend-multiply pointer-events-none" aria-hidden="true" />
              {/* Brass frame accent — bottom-left corner rule */}
              <div className="absolute bottom-0 left-0 w-12 h-px bg-brass/60 pointer-events-none" aria-hidden="true" />
              <div className="absolute bottom-0 left-0 w-px h-12 bg-brass/60 pointer-events-none" aria-hidden="true" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
