import { getIcon } from '../../utils/icons';
import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';
import type { WhyStayFeature } from '../../types';

interface WhyStaySectionProps {
  features: WhyStayFeature[];
}

export default function WhyStaySection({ features }: WhyStaySectionProps) {
  return (
    <section
      id="why-stay"
      aria-labelledby="why-stay-heading"
      className="bg-haveli-stone section-padding texture-noise"
    >
      <div className="content-container">
        <ScrollReveal className="mb-14">
          <SectionHeading
            label="Why Utsav Niwas"
            title="A Different Kind of Stay"
            subtitle="Not a chain. Not a resort. A genuine home in Jaipur — where every guest is remembered by name."
            align="center"
          />
        </ScrollReveal>

        {/* Ornamental divider */}
        <ScrollReveal className="mb-14" delay={0.05}>
          <div className="divider-ornament" aria-hidden="true">
            <span className="text-brass text-[10px] tracking-[0.2em]">❖</span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const Icon = getIcon(feature.icon);
            return (
              <ScrollReveal key={feature.title} delay={i * 0.1} direction="up">
                <div
                  className="card-haveli group p-7 flex flex-col gap-5"
                  aria-label={feature.title}
                >
                  {/* Large unboxed icon with brass rule beneath */}
                  <div>
                    <Icon
                      size={28}
                      strokeWidth={1}
                      className="text-brass transition-colors duration-250 group-hover:text-marigold"
                      aria-hidden="true"
                    />
                    <div className="mt-4 h-px w-8 bg-brass/50 transition-all duration-250 group-hover:w-12 group-hover:bg-brass" />
                  </div>

                  <div>
                    <h3 className="font-serif text-h4 text-lantern mb-2">
                      {feature.title}
                    </h3>
                    <p className="font-sans text-sm leading-relaxed text-parchment-dim">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
