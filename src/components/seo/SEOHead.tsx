import { Helmet } from 'react-helmet-async';
import type { SEOConfig, HotelInfo } from '../../types';
import { buildLodgingSchema } from '../../utils/formatters';

interface SEOHeadProps {
  seo: SEOConfig;
  hotel: HotelInfo;
}

export default function SEOHead({ seo, hotel }: SEOHeadProps) {
  const schema = buildLodgingSchema({
    name:        hotel.name,
    description: hotel.shortDescription,
    address:     hotel.address,
    phone:       hotel.phone,
    email:       hotel.email,
    coordinates: hotel.coordinates,
    googleMapsUrl: hotel.googleMapsUrl,
    checkIn:     hotel.checkIn,
    checkOut:    hotel.checkOut,
    totalRooms:  hotel.totalRooms,
  });

  return (
    <Helmet>
      {/* Primary */}
      <html lang="en" />
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="keywords" content={seo.keywords.join(', ')} />
      <link rel="canonical" href={seo.canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type"        content={seo.ogType} />
      <meta property="og:site_name"   content={seo.siteName} />
      <meta property="og:title"       content={seo.ogTitle} />
      <meta property="og:description" content={seo.ogDescription} />
      <meta property="og:image"       content={seo.ogImage} />
      <meta property="og:url"         content={seo.canonicalUrl} />
      <meta property="og:locale"      content={seo.locale} />

      {/* Twitter Card */}
      <meta name="twitter:card"        content={seo.twitterCard} />
      <meta name="twitter:title"       content={seo.ogTitle} />
      <meta name="twitter:description" content={seo.ogDescription} />
      <meta name="twitter:image"       content={seo.ogImage} />

      {/* Viewport & Mobile — dark brand color */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content="#100C07" />

      {/* Fonts — weights 300/400/500/600 for heritage headings */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=DM+Sans:wght@400;500&display=swap"
        rel="stylesheet"
      />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}
