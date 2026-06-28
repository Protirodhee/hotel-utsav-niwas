import type { HotelConfig } from '../types';

// ─── HOTEL UTSAV NIWAS — Master Configuration ────────────────────────────────
// All website content lives here. Edit this file to update any part of the site.
// Never hardcode business data inside components.

export const hotelConfig: HotelConfig = {

  // ─── Hotel Info ─────────────────────────────────────────────────────────────
  hotel: {
    name:             'Hotel Utsav Niwas',
    tagline:          'A Boutique Heritage Home in Jaipur',
    shortDescription: 'Warm, calm, and authentically Jaipur — a boutique heritage stay in Ambabari, Vidyadhar Nagar.',
    phone:            '+91 99828 30100',
    whatsapp:         '919982830100',
    email:            'stay@hotelutsavniwas.com', // Replace with real email
    address: {
      street:  'C-89, Shekhawat Marg',
      area:    'Ambabari, Vidyadhar Nagar',
      city:    'Jaipur',
      state:   'Rajasthan',
      country: 'India',
      pincode: '302023',
      full:    'C-89, Shekhawat Marg, Ambabari, Vidyadhar Nagar, Jaipur, Rajasthan 302023, India',
    },
    coordinates: {
      lat: 26.9439388,
      lng: 75.7743355,
    },
    mapEmbedUrl:   'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.0!2d75.7743355!3d26.9439388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zSG90ZWwgVXRzYXYgTml3YXM!5e0!3m2!1sen!2sin!4v1000000000000',
    googleMapsUrl: 'https://www.google.com/maps/place/Hotel+Utsav+Niwas/@26.9439388,75.7743355',
    checkIn:        '12:00 PM',
    checkOut:       '11:00 AM',
    yearEstablished: 2010, // Update with actual year
    totalRooms:     12,    // Update with actual count
    category:       'Boutique Heritage Hotel',
  },

  // ─── Brand ──────────────────────────────────────────────────────────────────
  brand: {
    logoSrc:   '/logo.svg',
    logoAlt:   'Hotel Utsav Niwas — Boutique Heritage Hotel Jaipur',
    faviconSrc: '/favicon.ico',
    ogImageSrc: '/og-image.jpg',
    primaryFont: 'DM Sans',
    displayFont: 'Cormorant Garamond',
  },

  // ─── Navigation ─────────────────────────────────────────────────────────────
  navigation: [
    { label: 'Rooms',    anchor: '#rooms' },
    { label: 'About',    anchor: '#story' },
    { label: 'Gallery',  anchor: '#gallery' },
    { label: 'Explore',  anchor: '#explore' },
    { label: 'Location', anchor: '#location' },
    { label: 'Contact',  anchor: '#contact' },
  ],

  // ─── Hero ───────────────────────────────────────────────────────────────────
  hero: {
    headline:              'Wake Up in the Heart of Jaipur',
    subheadline:           'A peaceful heritage home in Ambabari — where the city slows down and every guest feels at home.',
    ctaLabel:              'Enquire Now',
    ctaAnchor:             '#contact',
    secondaryCtaLabel:     'Explore Rooms',
    secondaryCtaAnchor:    '#rooms',
    backgroundImage: {
      src:      'https://images.pexels.com/photos/2373201/pexels-photo-2373201.jpeg',
      alt:      'Heritage haveli architecture in Jaipur — arched corridors and warm stone',
      width:    1920,
      height:   1080,
      category: 'hero',
      priority: true,
    },
  },

  // ─── Why Stay Here ──────────────────────────────────────────────────────────
  whyStay: [
    {
      icon:        'Home',
      title:       'A Home, Not a Hotel',
      description: 'Family-run with genuine care. We notice when your tea goes cold.',
    },
    {
      icon:        'MapPin',
      title:       'Perfectly Located',
      description: 'Vidyadhar Nagar — close to Jaipur\'s finest monuments, markets, and lanes.',
    },
    {
      icon:        'Heart',
      title:       'Warm & Attentive',
      description: '24-hour front desk, personal service, and a team that genuinely looks after you.',
    },
    {
      icon:        'Leaf',
      title:       'Calm by Design',
      description: 'No crowds, no noise. Just a quiet courtyard and warm hospitality.',
    },
  ],

  // ─── Hotel Story ────────────────────────────────────────────────────────────
  story: {
    headline:   'Built on Hospitality, Not Just Accommodation',
    paragraphs: [
      'Hotel Utsav Niwas was born from a simple belief — that every guest deserves to feel genuinely welcome. Not checked in. Not processed. Welcome.',
      'Set in a peaceful corner of Ambabari, Vidyadhar Nagar, we have been hosting families, travellers, and explorers for years. The building carries the warmth of a Jaipur heritage home — a garden to rest in, a restaurant to gather at, and a team that remembers your name.',
      'We are not a chain. We do not have a concierge script. We have real people — led by our manager Shakti — who know the city\'s best chai spots, quieter sightseeing hours, and which roads to avoid on festival days.',
    ],
    image: {
      src:      'https://images.pexels.com/photos/2119714/pexels-photo-2119714.jpeg',
      alt:      'Warm heritage hotel lobby with arched staircase and Rajasthani decor',
      width:    800,
      height:   600,
      category: 'exterior',
    },
    signature: 'The Utsav Niwas Family',
  },

  // ─── Rooms ──────────────────────────────────────────────────────────────────
  rooms: [
    {
      id:               'deluxe-room',
      name:             'Deluxe Room',
      shortDescription: 'Spacious and light-filled, with warm wooden furnishings and a serene view of the courtyard.',
      longDescription:  'Our Deluxe Rooms are the heart of Utsav Niwas. Each room is generously proportioned with warm teak furniture, handwoven textiles, and a private en-suite bathroom. Natural light enters through arched windows, and the courtyard below offers a sense of calm rare in city hotels.',
      size:             '280 sq ft',
      maxOccupancy:     2,
      bedType:          'King Bed',
      features: [
        { icon: 'Wifi', label: 'Free Wi-Fi', category: 'connectivity' },
        { icon: 'Wind', label: 'Air Conditioning', category: 'comfort' },
        { icon: 'Tv', label: 'Flat-Screen TV', category: 'comfort' },
        { icon: 'ShowerHead', label: 'Private Bathroom', category: 'bathroom' },
        { icon: 'Coffee', label: 'Tea & Coffee Maker', category: 'comfort' },
        { icon: 'Shield', label: 'In-Room Safe', category: 'comfort' },
      ],
      images: [
        {
          src:      'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
          alt:      'Deluxe Room at Hotel Utsav Niwas — warm interiors and king bed',
          width:    800,
          height:   600,
          category: 'room',
          priority: false,
        },
      ],
      priceFromLabel: 'From ₹2,500 / night',
      available:      true,
      featured:       true,
    },
    {
      id:               'standard-room',
      name:             'Standard Room',
      shortDescription: 'Comfortable, clean, and honestly priced. Everything you need, nothing you don\'t.',
      longDescription:  'The Standard Room delivers a complete stay without excess. Thoughtfully furnished with a comfortable queen bed, private bathroom, and reliable Wi-Fi. Ideal for solo travellers and short business stays who want quality without the premium.',
      size:             '200 sq ft',
      maxOccupancy:     2,
      bedType:          'Queen Bed',
      features: [
        { icon: 'Wifi', label: 'Free Wi-Fi', category: 'connectivity' },
        { icon: 'Wind', label: 'Air Conditioning', category: 'comfort' },
        { icon: 'Tv', label: 'Flat-Screen TV', category: 'comfort' },
        { icon: 'ShowerHead', label: 'Private Bathroom', category: 'bathroom' },
        { icon: 'Coffee', label: 'Tea & Coffee Maker', category: 'comfort' },
      ],
      images: [
        {
          src:      'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg',
          alt:      'Standard Room at Hotel Utsav Niwas — clean and comfortable',
          width:    800,
          height:   600,
          category: 'room',
          priority: false,
        },
      ],
      priceFromLabel: 'From ₹1,500 / night',
      available:      true,
      featured:       false,
    },
    {
      id:               'family-room',
      name:             'Family Room',
      shortDescription: 'Designed for families — generous space, extra beds, and a layout that works for everyone.',
      longDescription:  'The Family Room is built for real family travel. Extra beds, ample storage, and a thoughtful layout mean that even with children, the room feels calm and organised. A private bathroom and courtyard-facing window complete the picture.',
      size:             '380 sq ft',
      maxOccupancy:     4,
      bedType:          'King + Twin Beds',
      features: [
        { icon: 'Wifi', label: 'Free Wi-Fi', category: 'connectivity' },
        { icon: 'Wind', label: 'Air Conditioning', category: 'comfort' },
        { icon: 'Tv', label: 'Flat-Screen TV', category: 'comfort' },
        { icon: 'ShowerHead', label: 'Private Bathroom', category: 'bathroom' },
        { icon: 'Coffee', label: 'Tea & Coffee Maker', category: 'comfort' },
        { icon: 'Baby', label: 'Extra Beds Available', category: 'comfort' },
      ],
      images: [
        {
          src:      'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg',
          alt:      'Family Room at Hotel Utsav Niwas — spacious with multiple beds',
          width:    800,
          height:   600,
          category: 'room',
          priority: false,
        },
      ],
      priceFromLabel: 'From ₹3,200 / night',
      available:      true,
      featured:       true,
    },
  ],

  // ─── Amenities ──────────────────────────────────────────────────────────────
  amenities: [
    {
      category: 'connectivity',
      label:    'Connectivity',
      items: [
        { icon: 'Wifi', label: 'Free High-Speed Wi-Fi' },
        { icon: 'Phone', label: '24-Hour Front Desk' },
      ],
    },
    {
      category: 'comfort',
      label:    'In-Room Comforts',
      items: [
        { icon: 'Wind', label: 'Air Conditioning' },
        { icon: 'Tv', label: 'Flat-Screen TV' },
        { icon: 'Coffee', label: 'Tea & Coffee Maker' },
        { icon: 'Shield', label: 'In-Room Safe' },
      ],
    },
    {
      category: 'services',
      label:    'Guest Services',
      items: [
        { icon: 'Utensils', label: 'Restaurant & Room Service' },
        { icon: 'Shirt', label: 'Laundry Service' },
        { icon: 'Car', label: 'Taxi & Auto Arrangement' },
        { icon: 'Map', label: 'Local Sightseeing Assistance' },
      ],
    },
    {
      category: 'facilities',
      label:    'Facilities',
      items: [
        { icon: 'Leaf', label: 'Garden' },
        { icon: 'Square', label: 'Free Parking' },
      ],
    },
    {
      category: 'transport',
      label:    'Transport',
      items: [
        { icon: 'Car', label: 'Airport / Station Transfers' },
      ],
    },
  ],

  // ─── Gallery ────────────────────────────────────────────────────────────────
  gallery: [
    {
      src:         'https://images.pexels.com/photos/2373201/pexels-photo-2373201.jpeg',
      alt:         'Heritage arched corridors at Hotel Utsav Niwas — warm stone and natural light',
      width:       1200,
      height:      900,
      category:    'exterior',
      aspectRatio: '4:3',
      featured:    true,
    },
    {
      src:         'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
      alt:         'Deluxe Room interior at Hotel Utsav Niwas — warm furnishings and comfortable bed',
      width:       1200,
      height:      900,
      category:    'room',
      aspectRatio: '4:3',
      featured:    true,
    },
    {
      src:         'https://images.pexels.com/photos/2119714/pexels-photo-2119714.jpeg',
      alt:         'Hotel Utsav Niwas lobby and staircase — Rajasthani heritage character',
      width:       1200,
      height:      900,
      category:    'exterior',
      aspectRatio: '4:3',
      featured:    true,
    },
    {
      src:         'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg',
      alt:         'Garden and outdoor seating area at Hotel Utsav Niwas',
      width:       1200,
      height:      900,
      category:    'garden',
      aspectRatio: '4:3',
      featured:    false,
    },
    {
      src:         'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg',
      alt:         'Standard Room at Hotel Utsav Niwas — clean and comfortable',
      width:       1200,
      height:      900,
      category:    'room',
      aspectRatio: '4:3',
      featured:    false,
    },
    {
      src:         'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      alt:         'Breakfast at Hotel Utsav Niwas restaurant — fresh local produce and chai',
      width:       1200,
      height:      900,
      category:    'dining',
      aspectRatio: '4:3',
      featured:    false,
    },
  ],

  // ─── Nearby Attractions ─────────────────────────────────────────────────────
  attractions: [
    {
      id:          'hawa-mahal',
      name:        'Hawa Mahal',
      description: 'The iconic Palace of Winds — a five-storey facade of 953 small windows designed for the royal ladies to observe street life below.',
      distance:    '7 km',
      travelTime:  '20 min',
      category:    'monument',
      image: {
        src:      'https://images.pexels.com/photos/19195937/pexels-photo-19195937.jpeg',
        alt:      'Hawa Mahal — the iconic Palace of Winds, Jaipur, Rajasthan — pink sandstone facade with 953 latticed windows',
        width:    600,
        height:   400,
        category: 'attraction',
      },
      featured: true,
    },
    {
      id:          'city-palace',
      name:        'City Palace',
      description: 'A grand complex of palaces, courtyards, and museums at the heart of the old walled city of Jaipur.',
      distance:    '8 km',
      travelTime:  '25 min',
      category:    'monument',
      image: {
        src:      'https://images.pexels.com/photos/17070404/pexels-photo-17070404.jpeg',
        alt:      'City Palace Jaipur — ornate Rajasthani facade and royal courtyards',
        width:    600,
        height:   400,
        category: 'attraction',
      },
      featured: true,
    },
    {
      id:          'amber-fort',
      name:        'Amber Fort',
      description: 'A majestic fort perched on the Aravalli hills — marble, mirrors, and mountain views in a single sweep.',
      distance:    '15 km',
      travelTime:  '35 min',
      category:    'monument',
      image: {
        src:      'https://images.pexels.com/photos/19446861/pexels-photo-19446861.jpeg',
        alt:      'Amber Fort Jaipur — majestic hilltop fortress on the Aravalli hills, Rajasthan',
        width:    600,
        height:   400,
        category: 'attraction',
      },
      featured: true,
    },
    {
      id:          'johari-bazaar',
      name:        'Johari Bazaar',
      description: 'Jaipur\'s legendary jewellery market — a labyrinth of gem-setters, textile shops, and street food stalls.',
      distance:    '6 km',
      travelTime:  '18 min',
      category:    'market',
      image: {
        src:      'https://images.pexels.com/photos/753969/pexels-photo-753969.jpeg',
        alt:      'Johari Bazaar Jaipur — colourful Rajasthani bangles and jewellery on display at the famous market',
        width:    600,
        height:   400,
        category: 'attraction',
      },
      featured: true,
    },
    {
      id:          'jantar-mantar',
      name:        'Jantar Mantar',
      description: 'A UNESCO World Heritage astronomical observatory with enormous stone instruments that still accurately measure celestial time.',
      distance:    '8 km',
      travelTime:  '25 min',
      category:    'monument',
      image: {
        src:      'https://images.pexels.com/photos/6475807/pexels-photo-6475807.jpeg',
        alt:      'Jantar Mantar Jaipur — UNESCO World Heritage astronomical observatory with ancient stone instruments',
        width:    600,
        height:   400,
        category: 'attraction',
      },
      featured: false,
    },
  ],

  // ─── Reviews ────────────────────────────────────────────────────────────────
  reviews: [
    // Owner: Replace these with real reviews copied directly from Google / Tripadvisor.
    {
      id:        'r1',
      guestName: 'Guest from Tripadvisor',
      origin:    'Verified Stay',
      rating:    5,
      quote:     'Great place to stay! Plenty of hot water, a comfortable bed and a great restaurant! Excellent customer service. The manager provides excellent service. Hotel is clean.',
      date:      'Recent',
      platform:  'tripadvisor',
      verified:  true,
    },
    {
      id:        'r2',
      guestName: 'Guest from MakeMyTrip',
      origin:    'Verified Stay',
      rating:    5,
      quote:     'Peaceful experience with top-notch staff and services. Clean and spacious rooms with good heritage-style interiors.',
      date:      'Recent',
      platform:  'makemytrip',
      verified:  true,
    },
    {
      id:        'r3',
      guestName: 'Guest from Google',
      origin:    'Verified Stay',
      rating:    4,
      quote:     'Good property. Great stay, good service and staff were very helpful. Breakfast was tasty. Recommend this hotel.',
      date:      'Recent',
      platform:  'google',
      verified:  true,
    },
    {
      id:        'r4',
      guestName: 'Guest from Google',
      origin:    'Verified Stay',
      rating:    5,
      quote:     'Serene ambiance, a peaceful retreat. The team is attentive and genuinely cares about your stay. Well-located for exploring Jaipur.',
      date:      'Recent',
      platform:  'google',
      verified:  true,
    },
  ],

  // ─── Location ───────────────────────────────────────────────────────────────
  location: {
    headline: 'Ambabari, Vidyadhar Nagar',
    subtext:  'Strategically placed between the calm residential neighbourhood of Vidyadhar Nagar and easy access to Jaipur\'s most beloved landmarks.',
    landmarks: [
      { icon: 'Train', name: 'Jaipur Railway Station', distance: '6 km' },
      { icon: 'Plane', name: 'Jaipur International Airport', distance: '12 km' },
      { icon: 'Landmark', name: 'Hawa Mahal', distance: '7 km' },
      { icon: 'Landmark', name: 'Amber Fort', distance: '15 km' },
      { icon: 'ShoppingBag', name: 'Johari Bazaar', distance: '6 km' },
      { icon: 'MapPin', name: 'Nearest Hospital', distance: '2 km' },
    ],
    directions: 'From Jaipur Railway Station: Take auto-rickshaw or cab towards Vidyadhar Nagar. We are located in Ambabari, a 15–20 minute ride. Our team is happy to arrange a pickup on request.',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.0!2d75.7743355!3d26.9439388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zSG90ZWwgVXRzYXYgTml3YXM!5e0!3m2!1sen!2sin!4v1000000000000',
  },

  // ─── Dining ──────────────────────────────────────────────────────────────────
  dining: {
    headline:    'Restaurant & Garden Dining',
    subheadline: 'Simple, fresh, honest food',
    description: 'Start your day with a home-style breakfast — fresh bread, local produce, and hot chai. Our in-house restaurant offers a quiet table in a relaxed setting. Dinner and in-room meals available on request.',
    highlights: [
      { icon: 'Coffee',   label: 'Morning Chai & Coffee' },
      { icon: 'Utensils', label: 'In-House Restaurant' },
      { icon: 'Leaf',     label: 'Fresh Local Produce' },
      { icon: 'Clock',    label: 'Breakfast 7 AM – 10 AM' },
    ],
    image: {
      src:      'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      alt:      'A warm breakfast spread at Hotel Utsav Niwas — fresh bread, chai, local dishes',
      width:    900,
      height:   600,
      category: 'dining' as const,
    },
    note: 'Dinner and special meal requests available — please inform us at check-in.',
  },

  // ─── Contact ────────────────────────────────────────────────────────────────
  contact: {
    headline: 'Plan Your Stay',
    subtext:  'We respond to every enquiry personally. Leave us a message and expect a reply within a few hours.',
    formFields: {
      showDates:      true,
      showGuestCount: true,
      showMessage:    true,
    },
  },

  // ─── Social Links ────────────────────────────────────────────────────────────
  social: [
    {
      platform: 'facebook',
      label:    'Facebook',
      url:      'https://www.facebook.com/Hotel-Utsav-Niwas-Jaipur-959923160687923',
      icon:     'Facebook',
    },
    {
      platform: 'instagram',
      label:    'Instagram',
      url:      'https://instagram.com/', // Replace with real URL
      icon:     'Instagram',
    },
    {
      platform: 'google',
      label:    'Google Reviews',
      url:      'https://www.google.com/maps/place/Hotel+Utsav+Niwas/@26.9439388,75.7743355',
      icon:     'Star',
    },
  ],

  // ─── Footer ─────────────────────────────────────────────────────────────────
  footer: {
    tagline:  'A Boutique Heritage Home in Jaipur',
    columns: [
      {
        heading: 'Our Rooms',
        links: [
          { label: 'Deluxe Room',   anchor: '#rooms' },
          { label: 'Standard Room', anchor: '#rooms' },
          { label: 'Family Room',   anchor: '#rooms' },
        ],
      },
      {
        heading: 'Discover',
        links: [
          { label: 'About the Hotel', anchor: '#story' },
          { label: 'Photo Gallery',   anchor: '#gallery' },
          { label: 'Explore Jaipur',  anchor: '#explore' },
          { label: 'Location',        anchor: '#location' },
        ],
      },
      {
        heading: 'Contact',
        links: [
          { label: 'Get in Touch', anchor: '#contact' },
          { label: 'WhatsApp Us',  href: 'https://wa.me/919982830100', external: true },
          { label: 'Call Us',      href: 'tel:+919982830100', external: true },
        ],
      },
    ],
    legalLinks: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use',   href: '/terms' },
    ],
    copyright: `© ${new Date().getFullYear()} Hotel Utsav Niwas. All rights reserved.`,
  },

  // ─── SEO ────────────────────────────────────────────────────────────────────
  seo: {
    title:          'Hotel Utsav Niwas — Boutique Heritage Hotel in Jaipur',
    description:    'Stay at Hotel Utsav Niwas — a warm, peaceful boutique heritage home in Ambabari, Vidyadhar Nagar, Jaipur. Family-run, authentic, and steps from Jaipur\'s finest landmarks.',
    keywords:       ['boutique hotel jaipur', 'heritage hotel jaipur', 'hotel vidyadhar nagar', 'hotel ambabari jaipur', 'family hotel jaipur', 'budget heritage hotel jaipur', 'hotel utsav niwas'],
    ogTitle:        'Hotel Utsav Niwas — A Boutique Heritage Home in Jaipur',
    ogDescription:  'A warm, peaceful heritage stay in Ambabari, Jaipur. Family-run hospitality, authentic character, and a team that genuinely cares.',
    ogImage:        '/og-image.jpg',
    ogType:         'website',
    twitterCard:    'summary_large_image',
    canonicalUrl:   'https://www.hotelutsavniwas.com', // Replace with real domain
    locale:         'en_IN',
    siteName:       'Hotel Utsav Niwas',
    schemaType:     'LodgingBusiness',
  },

  // ─── Business Hours ─────────────────────────────────────────────────────────
  businessHours: {
    frontDesk:      '24 Hours',
    checkIn:        '12:00 PM',
    checkOut:       '11:00 AM',
    breakfastStart: '07:00 AM',
    breakfastEnd:   '10:00 AM',
  },
};

export default hotelConfig;
