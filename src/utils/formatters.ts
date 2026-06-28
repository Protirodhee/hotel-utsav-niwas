// ─── General Formatters ──────────────────────────────────────────────────────

export function formatPhone(phone: string): string {
  return phone.replace(/(\+91)\s?(\d{5})\s?(\d{5})/, '$1 $2 $3');
}

export function generateWhatsAppUrl(number: string, message?: string): string {
  const base = `https://wa.me/${number}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function generateWhatsAppEnquiry(hotelName: string, whatsappNumber: string): string {
  const message = `Hello, I would like to enquire about a stay at ${hotelName}. Could you please share availability and rates?`;
  return generateWhatsAppUrl(whatsappNumber, message);
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    day:   'numeric',
    month: 'long',
    year:  'numeric',
  });
}

export function formatPrice(amount: number, currency = '₹'): string {
  return `${currency}${amount.toLocaleString('en-IN')}`;
}

// ─── Smooth Scroll ───────────────────────────────────────────────────────────

export function smoothScrollTo(anchor: string): void {
  const id = anchor.startsWith('#') ? anchor.slice(1) : anchor;
  const element = document.getElementById(id);
  if (!element) return;

  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ─── SEO Helpers ─────────────────────────────────────────────────────────────

export function buildPageTitle(title: string, siteName: string): string {
  return `${title} | ${siteName}`;
}

export function buildLodgingSchema(hotel: {
  name: string;
  description: string;
  address: { full: string; city: string; state: string; country: string; pincode: string };
  phone: string;
  email: string;
  coordinates: { lat: number; lng: number };
  googleMapsUrl: string;
  checkIn: string;
  checkOut: string;
  totalRooms: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name:        hotel.name,
    description: hotel.description,
    url:         hotel.googleMapsUrl,
    telephone:   hotel.phone,
    email:       hotel.email,
    numberOfRooms: hotel.totalRooms,
    checkinTime:  hotel.checkIn,
    checkoutTime: hotel.checkOut,
    address: {
      '@type':           'PostalAddress',
      streetAddress:     hotel.address.full,
      addressLocality:   hotel.address.city,
      addressRegion:     hotel.address.state,
      postalCode:        hotel.address.pincode,
      addressCountry:    'IN',
    },
    geo: {
      '@type':    'GeoCoordinates',
      latitude:   hotel.coordinates.lat,
      longitude:  hotel.coordinates.lng,
    },
    sameAs: [hotel.googleMapsUrl],
  };
}

// ─── Image Helpers ───────────────────────────────────────────────────────────

export function buildImageProps(src: string, alt: string, priority = false) {
  return {
    src,
    alt,
    loading:   priority ? ('eager' as const) : ('lazy' as const),
    decoding:  priority ? ('sync' as const)  : ('async' as const),
  };
}

// ─── String Helpers ──────────────────────────────────────────────────────────

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}…`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .trim();
}
