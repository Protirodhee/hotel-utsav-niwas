import { HelmetProvider } from 'react-helmet-async';
import SEOHead from './components/seo/SEOHead';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import WhyStaySection from './components/sections/WhyStaySection';
import HotelStorySection from './components/sections/HotelStorySection';
import RoomsSection from './components/sections/RoomsSection';
import DiningSection from './components/sections/DiningSection';
import AmenitiesSection from './components/sections/AmenitiesSection';
import GallerySection from './components/sections/GallerySection';
import ExploreJaipurSection from './components/sections/ExploreJaipurSection';
import ReviewsSection from './components/sections/ReviewsSection';
import LocationSection from './components/sections/LocationSection';
import ContactSection from './components/sections/ContactSection';
import StickyMobileCTA from './components/ui/StickyMobileCTA';
import { hotelConfig } from './data/hotel.config';

export default function App() {
  const {
    seo, hotel, navigation, hero,
    whyStay, story, rooms, dining,
    amenities, gallery, attractions, reviews,
    location, contact, social, footer, businessHours,
  } = hotelConfig;

  return (
    <HelmetProvider>
      <SEOHead seo={seo} hotel={hotel} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-toast focus:px-5 focus:py-2.5 focus:font-sans focus:text-sm focus:font-medium focus:rounded-sm"
        style={{ backgroundColor: '#D4943A', color: '#100C07', boxShadow: '0 4px 16px rgba(212,148,58,0.4)' }}
      >
        Skip to main content
      </a>

      <Navigation items={navigation} hotel={hotel} />

      <main id="main-content">
        <HeroSection hero={hero} hotel={hotel} />
        <WhyStaySection features={whyStay} />
        <HotelStorySection story={story} />
        <RoomsSection rooms={rooms} hotel={hotel} />
        <DiningSection dining={dining} />
        <AmenitiesSection amenities={amenities} />
        <GallerySection images={gallery} />
        <ExploreJaipurSection attractions={attractions} />
        <ReviewsSection reviews={reviews} />
        <LocationSection location={location} hotel={hotel} />
        <ContactSection contact={contact} hotel={hotel} businessHours={businessHours} />
      </main>

      <Footer footer={footer} hotel={hotel} social={social} businessHours={businessHours} />

      <StickyMobileCTA hotel={hotel} />
    </HelmetProvider>
  );
}
