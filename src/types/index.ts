// ─── Core Entity Types ────────────────────────────────────────────────────────

export interface HotelInfo {
  name: string;
  tagline: string;
  shortDescription: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: {
    street: string;
    area: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
    full: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  mapEmbedUrl: string;
  googleMapsUrl: string;
  checkIn: string;
  checkOut: string;
  yearEstablished: number;
  totalRooms: number;
  category: string;
}

export interface Brand {
  logoSrc: string;
  logoAlt: string;
  faviconSrc: string;
  ogImageSrc: string;
  primaryFont: string;
  displayFont: string;
}

export type RoomFeatureCategory = 'bed' | 'bathroom' | 'view' | 'connectivity' | 'comfort' | 'other';

export interface RoomFeature {
  icon: string;
  label: string;
  category: RoomFeatureCategory;
}

export interface Room {
  id: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  size: string;
  maxOccupancy: number;
  bedType: string;
  features: RoomFeature[];
  images: HotelImage[];
  priceFromLabel: string;
  available: boolean;
  featured: boolean;
}

export type AmenityCategory =
  | 'connectivity'
  | 'comfort'
  | 'services'
  | 'dining'
  | 'transport'
  | 'outdoor'
  | 'facilities'
  | 'accessibility';

export interface AmenityItem {
  icon: string;
  label: string;
  description?: string;
}

export interface AmenityGroup {
  category: AmenityCategory;
  label: string;
  items: AmenityItem[];
}

export interface HotelImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: ImageCategory;
  priority?: boolean;
  caption?: string;
}

export type ImageCategory =
  | 'hero'
  | 'exterior'
  | 'courtyard'
  | 'room'
  | 'architectural-detail'
  | 'garden'
  | 'attraction'
  | 'dining'
  | 'guest-experience'
  | 'logo'
  | 'og';

export interface GalleryImage extends HotelImage {
  aspectRatio: '4:3' | '1:1' | '3:2' | '16:9';
  featured: boolean;
}

export interface Review {
  id: string;
  guestName: string;
  origin: string;
  rating: number;
  quote: string;
  date: string;
  platform?: 'google' | 'booking' | 'tripadvisor' | 'makemytrip' | 'direct';
  verified: boolean;
}

export type AttractionCategory =
  | 'monument'
  | 'market'
  | 'temple'
  | 'garden'
  | 'museum'
  | 'experience'
  | 'restaurant';

export interface Attraction {
  id: string;
  name: string;
  description: string;
  distance: string;
  travelTime: string;
  category: AttractionCategory;
  image: HotelImage;
  featured: boolean;
}

export interface NavigationItem {
  label: string;
  anchor: string;
  external?: boolean;
  href?: string;
}

export interface BusinessHours {
  frontDesk: string;
  checkIn: string;
  checkOut: string;
  breakfastStart?: string;
  breakfastEnd?: string;
}

export interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogType: string;
  twitterCard: 'summary' | 'summary_large_image';
  canonicalUrl: string;
  locale: string;
  siteName: string;
  schemaType: string;
}

export interface SocialLink {
  platform: 'facebook' | 'instagram' | 'twitter' | 'youtube' | 'tripadvisor' | 'google';
  label: string;
  url: string;
  icon: string;
}

export interface FooterColumn {
  heading: string;
  links: Array<{
    label: string;
    anchor?: string;
    href?: string;
    external?: boolean;
  }>;
}

export interface FooterConfig {
  tagline: string;
  columns: FooterColumn[];
  legalLinks: Array<{ label: string; href: string }>;
  copyright: string;
}

export interface HeroConfig {
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaAnchor: string;
  secondaryCtaLabel: string;
  secondaryCtaAnchor: string;
  backgroundImage: HotelImage;
}

export interface WhyStayFeature {
  icon: string;
  title: string;
  description: string;
}

export interface HotelStoryConfig {
  headline: string;
  paragraphs: string[];
  image: HotelImage;
  signature?: string;
}

export interface LocationConfig {
  headline: string;
  subtext: string;
  landmarks: Array<{
    icon: string;
    name: string;
    distance: string;
  }>;
  directions: string;
  mapEmbedUrl: string;
}

export interface ContactConfig {
  headline: string;
  subtext: string;
  formFields: {
    showDates: boolean;
    showGuestCount: boolean;
    showMessage: boolean;
  };
}

export interface DiningConfig {
  headline: string;
  subheadline: string;
  description: string;
  highlights: Array<{ icon: string; label: string }>;
  image: HotelImage;
  note: string;
}

// ─── Root Config Type ─────────────────────────────────────────────────────────

export interface HotelConfig {
  hotel: HotelInfo;
  brand: Brand;
  navigation: NavigationItem[];
  hero: HeroConfig;
  whyStay: WhyStayFeature[];
  story: HotelStoryConfig;
  rooms: Room[];
  amenities: AmenityGroup[];
  gallery: GalleryImage[];
  attractions: Attraction[];
  reviews: Review[];
  location: LocationConfig;
  contact: ContactConfig;
  dining: DiningConfig;
  social: SocialLink[];
  footer: FooterConfig;
  seo: SEOConfig;
  businessHours: BusinessHours;
}
