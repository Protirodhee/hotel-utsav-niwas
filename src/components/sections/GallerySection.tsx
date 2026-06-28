import { useState, useCallback } from 'react';
import { useLightbox } from '../../hooks/useLightbox';
import GalleryLightbox from '../ui/GalleryLightbox';
import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';
import type { GalleryImage } from '../../types';

interface GallerySectionProps {
  images: GalleryImage[];
}

const CATEGORY_LABELS: Record<string, string> = {
  all:                    'All',
  room:                   'Rooms',
  courtyard:              'Courtyard',
  exterior:               'Exterior',
  'architectural-detail': 'Details',
  garden:                 'Garden',
  dining:                 'Dining',
};

export default function GallerySection({ images }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { isOpen, currentImage, currentIndex, total, open, close, next, prev } = useLightbox(images);

  const categories = ['all', ...Array.from(new Set(images.map(img => img.category)))];
  const filtered = activeCategory === 'all' ? images : images.filter(img => img.category === activeCategory);
  const featured = images.filter(img => img.featured).slice(0, 3);

  const handleImageClick = useCallback((index: number) => {
    const globalIndex = images.indexOf(filtered[index]);
    open(globalIndex);
  }, [images, filtered, open]);

  const handleFeaturedClick = useCallback((img: GalleryImage) => {
    open(images.indexOf(img));
  }, [images, open]);

  return (
    <>
      <section
        id="gallery"
        aria-labelledby="gallery-heading"
        className="bg-haveli-night section-padding texture-noise"
      >
        <div className="content-container">
          <ScrollReveal className="mb-10">
            <SectionHeading
              id="gallery-heading"
              label="Gallery"
              title="See the Space"
              subtitle="Every corner, exactly as it is."
              align="center"
            />
          </ScrollReveal>

          {/* Cinematic featured strip — 3 hero images */}
          {featured.length > 0 && (
            <ScrollReveal className="mb-10" delay={0.08} imageMode>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" style={{ height: 'clamp(200px,28vw,340px)' }}>
                {featured.map((img, i) => (
                  <button
                    key={img.src}
                    onClick={() => handleFeaturedClick(img)}
                    className={`group relative overflow-hidden focus-visible:outline-none focus-visible:shadow-brass-glow ${
                      i === 0 ? 'sm:col-span-2' : ''
                    }`}
                    style={{ borderRadius: '6px', border: '1px solid rgba(74,52,32,0.6)' }}
                    aria-label={`View featured photo: ${img.alt}`}
                  >
                    <img
                      src={`${img.src}?auto=compress&cs=tinysrgb&w=1200&h=700&fit=crop`}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      style={{ filter: 'brightness(0.78) saturate(0.85)' }}
                    />
                    {/* Bottom text strip */}
                    <div
                      className="absolute inset-x-0 bottom-0 py-3 px-4"
                      style={{ background: 'linear-gradient(to top, rgba(13,9,5,0.85) 0%, transparent 100%)' }}
                    >
                      <p className="font-sans text-label tracking-[0.08em] uppercase" style={{ color: 'rgba(176,136,64,0.85)' }}>
                        {CATEGORY_LABELS[img.category] ?? img.category}
                      </p>
                    </div>
                    {/* Hover overlay */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                      style={{ backgroundColor: 'rgba(13,9,5,0.18)' }}
                      aria-hidden="true"
                    >
                      <span className="font-sans text-2xl leading-none" style={{ color: '#F0D060', textShadow: '0 0 16px rgba(240,208,96,0.7)' }}>⊕</span>
                    </div>
                    {/* Brass border accent on hover */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{ border: '1px solid rgba(176,136,64,0.5)', borderRadius: '6px' }}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </ScrollReveal>
          )}

          {/* Filter tabs — brass door-marker labels */}
          <ScrollReveal className="mb-8" delay={0.05}>
            <div
              role="tablist"
              aria-label="Filter gallery by category"
              className="flex flex-wrap justify-center gap-2"
            >
              {categories.map(cat => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className="font-sans text-label font-medium tracking-[0.1em] uppercase px-4 py-2 transition-all duration-250 focus-visible:outline-none focus-visible:shadow-brass-glow"
                    style={{
                      backgroundColor: isActive ? '#E8951A' : 'transparent',
                      color:           isActive ? '#0D0905' : 'rgba(160,136,88,0.9)',
                      border:          isActive ? '1px solid #E8951A' : '1px solid rgba(176,136,64,0.5)',
                      borderRadius:    '4px',
                    }}
                  >
                    {CATEGORY_LABELS[cat] ?? cat}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Grid */}
          <div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
            role="list"
            aria-label="Hotel photo gallery"
          >
            {filtered.map((image, i) => (
              <ScrollReveal key={`${image.src}-${i}`} delay={i * 0.05} direction="up" threshold={0.05}>
                <button
                  role="listitem"
                  onClick={() => handleImageClick(i)}
                  className={`group relative w-full overflow-hidden focus-visible:outline-none focus-visible:shadow-brass-glow ${
                    image.aspectRatio === '1:1' ? 'aspect-square' : 'aspect-[4/3]'
                  } ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                  style={{ borderRadius: '6px', border: '1px solid rgba(74,52,32,0.6)' }}
                  aria-label={`View full size: ${image.alt}`}
                >
                  <img
                    src={`${image.src}?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop`}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.04]"
                    style={{ filter: 'brightness(0.82) saturate(0.88)' }}
                  />
                  {/* Dark overlay — clears on hover */}
                  <div
                    className="absolute inset-0 transition-opacity duration-250"
                    style={{ backgroundColor: 'rgba(13,9,5,0.32)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '0'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
                    aria-hidden="true"
                  />
                  {/* Hover reveal icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-250" aria-hidden="true">
                    <span
                      className="font-sans text-xl leading-none"
                      style={{ color: '#F0D060', textShadow: '0 0 14px rgba(240,208,96,0.7)' }}
                    >
                      ⊕
                    </span>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {isOpen && (
        <GalleryLightbox
          isOpen={isOpen}
          currentImage={currentImage}
          currentIndex={currentIndex}
          total={total}
          onClose={close}
          onNext={next}
          onPrev={prev}
        />
      )}
    </>
  );
}
