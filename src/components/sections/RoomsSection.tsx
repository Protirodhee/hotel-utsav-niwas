import { useCallback } from 'react';
import { getIcon } from '../../utils/icons';
import { Users, Maximize2 } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';
import type { Room, HotelInfo } from '../../types';

interface RoomsSectionProps {
  rooms: Room[];
  hotel: HotelInfo;
}

interface RoomCardProps {
  room: Room;
  hotel: HotelInfo;
  index: number;
}

function RoomCard({ room, hotel, index }: RoomCardProps) {
  const handleEnquire = useCallback(() => {
    const msg = `Hello, I am interested in the ${room.name} at ${hotel.name}. Could you please share availability and rates?`;
    const url = `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, [room.name, hotel.name, hotel.whatsapp]);

  const img = room.images[0];

  return (
    <ScrollReveal delay={index * 0.1} direction="up">
      <article
        className="group flex flex-col overflow-hidden rounded-lg"
        style={{
          backgroundColor: '#241A0F',
          border: '1px solid rgba(74,52,32,0.9)',
          boxShadow: '0 1px 4px rgba(13,9,5,0.6)',
          transition: 'border-color 300ms cubic-bezier(0.34,1.2,0.64,1), box-shadow 300ms cubic-bezier(0.34,1.2,0.64,1), transform 300ms cubic-bezier(0.34,1.2,0.64,1)',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = '#B08840';
          el.style.boxShadow = '0 6px 24px rgba(13,9,5,0.7), 0 0 24px rgba(176,136,64,0.18)';
          el.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = 'rgba(74,52,32,0.9)';
          el.style.boxShadow = '0 1px 4px rgba(13,9,5,0.6)';
          el.style.transform = 'translateY(0)';
        }}
        aria-label={`${room.name} details`}
      >
        {/* Room image — name overlaid on photo */}
        <div className="relative overflow-hidden" style={{ aspectRatio: '3/2' }}>
          <img
            src={`${img.src}?auto=compress&cs=tinysrgb&w=800&h=533&fit=crop`}
            alt={img.alt}
            width={img.width}
            height={img.height}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-[rgba(232,149,26,0.05)] mix-blend-multiply pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D0905]/95 to-transparent pointer-events-none" aria-hidden="true" />

        {/* Room name + bed type + price overlaid on image */}
          <div className="absolute bottom-0 left-0 right-0 px-5 pb-4">
            <h3 className="font-serif text-h3 font-medium leading-tight" style={{ color: '#F0D060' }}>
              {room.name}
            </h3>
            <div className="flex items-center justify-between mt-1">
              <span className="font-sans text-label tracking-[0.08em]" style={{ color: 'rgba(212,184,122,0.72)' }}>
                {room.bedType}
              </span>
              {room.priceFromLabel && (
                <span className="font-sans text-label font-medium tracking-[0.04em]" style={{ color: '#E8951A', textShadow: '0 0 12px rgba(232,149,26,0.5)' }}>
                  {room.priceFromLabel}
                </span>
              )}
            </div>
          </div>

          {/* Featured brass diamond badge */}
          {room.featured && (
            <div className="absolute top-3 right-3">
              <div
                className="w-7 h-7 flex items-center justify-center"
                title="Popular choice"
                aria-label="Popular choice"
                style={{
                  border: '1px solid #B08840',
                  borderRadius: '4px',
                  backgroundColor: 'rgba(36,26,15,0.8)',
                  backdropFilter: 'blur(4px)',
                }}
              >
                <span className="text-brass text-[9px]">◆</span>
              </div>
            </div>
          )}
        </div>

        {/* Room details below image */}
        <div className="flex flex-col flex-1">
          {/* Short description */}
          <div className="px-5 pt-4 pb-3 flex-1">
            <p className="font-sans text-sm leading-relaxed text-parchment-dim">
              {room.shortDescription}
            </p>
          </div>

          {/* Specs row */}
          <div
            className="px-5 py-3 flex items-center gap-4"
            style={{ borderTop: '1px solid rgba(74,52,32,0.55)', borderBottom: '1px solid rgba(74,52,32,0.55)' }}
          >
            <div className="flex items-center gap-1.5">
              <Maximize2 size={12} strokeWidth={1.5} className="text-brass" aria-hidden="true" />
              <span className="font-sans text-label text-parchment-dim tracking-[0.04em]">{room.size}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users size={12} strokeWidth={1.5} className="text-brass" aria-hidden="true" />
              <span className="font-sans text-label text-parchment-dim tracking-[0.04em]">Up to {room.maxOccupancy}</span>
            </div>
          </div>

          {/* Amenity tags */}
          <div className="px-5 py-3.5">
            <ul className="flex flex-wrap gap-1.5" aria-label={`${room.name} amenities`}>
              {room.features.slice(0, 4).map(feature => {
                const Icon = getIcon(feature.icon);
                return (
                  <li
                    key={feature.label}
                    className="flex items-center gap-1 px-2 py-1"
                    style={{
                      backgroundColor: '#181208',
                      border: '1px solid rgba(74,52,32,0.65)',
                      borderRadius: '4px',
                    }}
                  >
                    <Icon size={10} strokeWidth={1.5} className="text-brass" aria-hidden="true" />
                    <span className="font-sans text-label text-parchment-dim">{feature.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* CTA — flush to card bottom */}
          <button
            onClick={handleEnquire}
            className="w-full py-3.5 font-sans text-sm font-medium tracking-[0.04em] transition-all duration-200 focus-visible:outline-none focus-visible:shadow-brass-glow"
            style={{
              backgroundColor: '#E8951A',
              color: '#0D0905',
              borderRadius: '0 0 6px 6px',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#F4A830'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#E8951A'; }}
            aria-label={`Enquire about the ${room.name}`}
          >
            Check Availability
          </button>
        </div>
      </article>
    </ScrollReveal>
  );
}

export default function RoomsSection({ rooms, hotel }: RoomsSectionProps) {
  return (
    <section
      id="rooms"
      aria-labelledby="rooms-heading"
      className="bg-haveli-teak section-padding texture-noise"
    >
      <div className="content-container">
        <ScrollReveal className="mb-14">
          <SectionHeading
            id="rooms-heading"
            label="Accommodations"
            title="Rooms Built for Rest"
            subtitle="Clean, comfortable, and honestly described. Every room is exactly what you see."
            align="center"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room, i) => (
            <RoomCard key={room.id} room={room} hotel={hotel} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
