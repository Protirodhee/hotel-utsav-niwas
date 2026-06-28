import { Star } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';
import type { Review } from '../../types';

interface ReviewsSectionProps {
  reviews: Review[];
}

function StarRating({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <div
      className="flex items-center gap-0.5"
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={0}
          fill={i < rating ? '#E8951A' : 'rgba(74,52,32,0.7)'}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

const PLATFORM_LABELS: Record<string, string> = {
  google:      'Google',
  booking:     'Booking.com',
  tripadvisor: 'Tripadvisor',
  makemytrip:  'MakeMyTrip',
  direct:      'Direct',
};

export default function ReviewsSection({ reviews }: ReviewsSectionProps) {
  const avgRating = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;
  const rounded = Math.round(avgRating * 10) / 10;
  const fiveStarCount = reviews.filter(r => r.rating === 5).length;
  const fiveStarPct = reviews.length ? Math.round((fiveStarCount / reviews.length) * 100) : 0;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-haveli-teak section-padding texture-noise"
    >
      <div className="content-container">
        <ScrollReveal className="mb-10">
          <SectionHeading
            id="reviews-heading"
            label="Guest Reviews"
            title="What Our Guests Say"
            align="center"
          />
        </ScrollReveal>

        {/* Aggregate rating display */}
        <ScrollReveal className="mb-12" delay={0.1}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
            {/* Score */}
            <div className="flex flex-col items-center gap-2">
              <span
                className="font-serif leading-none"
                style={{ fontSize: 'clamp(3rem,6vw,4rem)', color: '#F0D060', fontWeight: 300 }}
                aria-label={`Average rating: ${rounded} out of 5`}
              >
                {rounded.toFixed(1)}
              </span>
              <StarRating rating={Math.round(avgRating)} size={16} />
              <span className="font-sans text-label tracking-[0.1em] uppercase text-parchment-dim mt-1">
                {reviews.length} Reviews
              </span>
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-16" style={{ backgroundColor: 'rgba(74,52,32,0.6)' }} aria-hidden="true" />

            {/* Star breakdown */}
            <div className="flex flex-col gap-2 min-w-[140px]" aria-label="Rating breakdown">
              {[5, 4, 3].map(stars => {
                const count = reviews.filter(r => r.rating === stars).length;
                const pct = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
                return (
                  <div key={stars} className="flex items-center gap-3">
                    <span className="font-sans text-label w-4 text-right" style={{ color: 'rgba(212,184,122,0.7)' }}>
                      {stars}
                    </span>
                    <Star size={10} strokeWidth={0} fill="#E8951A" aria-hidden="true" />
                    <div
                      className="flex-1 h-1.5 rounded-full overflow-hidden"
                      style={{ backgroundColor: 'rgba(74,52,32,0.5)' }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, backgroundColor: '#E8951A' }}
                      />
                    </div>
                    <span className="font-sans text-label w-7" style={{ color: 'rgba(212,184,122,0.6)' }}>
                      {pct}%
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-16" style={{ backgroundColor: 'rgba(74,52,32,0.6)' }} aria-hidden="true" />

            {/* Headline stat */}
            <div className="flex flex-col items-center gap-1">
              <span
                className="font-serif leading-none"
                style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: '#E8951A', fontWeight: 300 }}
                aria-label={`${fiveStarPct}% five-star reviews`}
              >
                {fiveStarPct}%
              </span>
              <span className="font-sans text-label tracking-[0.08em] text-parchment-dim text-center">
                Five-star stays
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Ornamental divider */}
        <ScrollReveal className="mb-10" delay={0.05}>
          <div className="divider-ornament" aria-hidden="true">
            <span className="text-brass text-[10px] tracking-[0.2em]">❖</span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((review, i) => (
            <ScrollReveal key={review.id} delay={i * 0.08} direction="up">
              <figure
                className="flex flex-col gap-4"
                style={{
                  backgroundColor: '#181208',
                  border: '1px solid rgba(74,52,32,0.6)',
                  borderLeft: '3px solid #B08840',
                  borderRadius: '0 6px 6px 0',
                  padding: '1.5rem 1.75rem',
                }}
                aria-label={`Review by ${review.guestName}`}
              >
                {/* Stars */}
                <StarRating rating={review.rating} />

                {/* Quote */}
                <blockquote
                  className="font-serif italic leading-relaxed"
                  style={{ fontSize: 'clamp(1.05rem,1.5vw,1.2rem)', color: '#F0D060', fontWeight: 400 }}
                >
                  &ldquo;{review.quote}&rdquo;
                </blockquote>

                {/* Attribution */}
                <figcaption
                  className="flex items-center justify-between gap-4 pt-2"
                  style={{ borderTop: '1px solid rgba(74,52,32,0.4)' }}
                >
                  <div>
                    <p className="font-sans text-sm font-medium" style={{ color: 'rgba(212,184,122,0.92)' }}>
                      {review.guestName}
                    </p>
                    <p className="font-sans text-label text-parchment-dim mt-0.5">
                      {review.origin}
                    </p>
                  </div>
                  {review.platform && (
                    <span
                      className="font-sans text-label tracking-[0.08em] flex-shrink-0"
                      style={{ color: 'rgba(176,136,64,0.75)' }}
                    >
                      via {PLATFORM_LABELS[review.platform] ?? review.platform}
                    </span>
                  )}
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
