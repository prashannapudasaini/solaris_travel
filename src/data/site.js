export const SITE = {
  brandName: 'Solaris Holidays',
  phone: '+44 20 7946 0821',
  phoneHref: 'tel:+442079460821',
  email: 'hello@solarisholidays.com',
  emailHref: 'mailto:hello@solarisholidays.com',
  languages: ['English', 'Français', 'Deutsch', 'Español'],
  navLinks: [
    { label: 'Tours', to: '/tours' },
    { label: 'Destinations', to: '/destinations' },
    { label: 'Deals', to: '/deals' },
    { label: 'Group Travel', to: '/group-travel' },
    { label: 'Plan a Trip', to: '/plan-a-trip' },
    { label: 'About', to: '/about' },
  ],
  hero: {
    kicker: 'Sunlit routes, well paced',
    headlineLines: ['Guided tours and', 'holiday packages led', 'by local guides'],
    subline:
      'Small-group walking holidays, island boat tours, and custom trips across Europe, Japan, Morocco, and Patagonia with 30-day free cancellation.',
    image: '/images/hero-coastal.webp',
    imageAlt:
      'Wooden boat on a calm emerald alpine lake facing forested slopes and limestone mountain peaks',
    placeholderColor: '#2B585B',
  },
  heroSlides: [
    {
      id: 'slide-dolomites',
      kicker: 'Sunlit routes, well paced',
      headlineLines: ['Guided tours and', 'holiday packages led', 'by local guides'],
      subline:
        'Small-group walking holidays, island boat tours, and custom trips across Europe, Japan, Morocco, and Patagonia with 30-day free cancellation.',
      image: '/images/hero-coastal.webp',
      imageAlt:
        'Wooden boat on a calm emerald alpine lake facing forested slopes and limestone mountain peaks',
      placeholderColor: '#2B585B',
    },
    {
      id: 'slide-amalfi',
      kicker: 'Campania and Capri, Italy',
      headlineLines: ['Coastal cliff paths', 'above turquoise', 'Mediterranean bays'],
      subline:
        'Walk historic stone footpaths from Sorrento to Positano and Ravello with daily bag transfers and family coastal inns.',
      image: '/images/tour-amalfi-capri.webp',
      imageAlt:
        'Walkers on a sunny stone footpath bordered by olive trees above Amalfi sea cliffs',
      placeholderColor: '#315C78',
    },
    {
      id: 'slide-cyclades',
      kicker: 'Cyclades Islands, Greece',
      headlineLines: ['Small-ship sailing', 'into sheltered', 'Aegean coves'],
      subline:
        'Unpack once aboard a 16-berth timber gullet cruising between Paros, Koufonisia, and Santorini caldera cliffs.',
      image: '/images/tour-cyclades-sailing.webp',
      imageAlt:
        'Traditional wooden motor-sailer anchored in clear turquoise water off a Greek island village',
      placeholderColor: '#2B7599',
    },
    {
      id: 'slide-alps',
      kicker: 'Valais and Engadin, Switzerland',
      headlineLines: ['Car-free alpine rail', 'passes and sunlit', 'meadow trails'],
      subline:
        'Board panoramic Glacier Express carriages and step straight onto gentle lakeside walks built for every generation.',
      image: '/images/tour-swiss-alps.webp',
      imageAlt:
        'Red Swiss alpine train crossing a tall stone arch viaduct above pine forests and peaks',
      placeholderColor: '#3F5C73',
    },
    {
      id: 'slide-patagonia',
      kicker: 'Torres del Paine, Patagonia',
      headlineLines: ['Guided mountain', 'expeditions beneath', 'granite spires'],
      subline:
        'Trek the full W-circuit lodge-to-lodge with certified local mountain guides and pre-booked refugios.',
      image: '/images/tour-patagonia.webp',
      imageAlt:
        'Hikers trekking above a turquoise glacial lake toward the granite towers of Patagonia',
      placeholderColor: '#455E73',
    },
  ],
  trustStats: [
    {
      id: 'travellers',
      value: 18400,
      suffix: '+',
      decimals: 0,
      label: 'Travellers hosted',
      note: 'Illustrative placeholder figure',
    },
    {
      id: 'rating',
      value: 4.9,
      suffix: ' / 5',
      decimals: 1,
      label: 'Average review score',
      note: 'Across 3,240 verified trips',
    },
    {
      id: 'years',
      value: 14,
      suffix: ' years',
      decimals: 0,
      label: 'Operating local routes',
      note: 'Founded in 2012',
    },
    {
      id: 'destinations',
      value: 38,
      suffix: '',
      decimals: 0,
      label: 'Holiday destinations',
      note: 'Europe, Asia, Americas',
    },
  ],
  footerColumns: [
    {
      heading: 'Explore trips',
      links: [
        { label: 'All guided tours', to: '/tours' },
        { label: 'Walking and cycling tours', to: '/tours?style=Adventure' },
        { label: 'Top travel destinations', to: '/destinations' },
        { label: 'Holiday package deals', to: '/deals' },
        { label: 'Custom trip planning', to: '/plan-a-trip' },
      ],
    },
    {
      heading: 'Travel styles',
      links: [
        { label: 'Adventure tours', to: '/tours?style=Adventure' },
        { label: 'Culture and heritage', to: '/tours?style=Culture+and+heritage' },
        { label: 'Beach and islands', to: '/tours?style=Beach+and+islands' },
        { label: 'Family holidays', to: '/tours?style=Family' },
        { label: 'Group and corporate', to: '/group-travel' },
      ],
    },
    {
      heading: 'Support and booking',
      links: [
        { label: 'Manage booking', to: '#manage' },
        { label: 'Booking FAQs', to: '/#faq' },
        { label: 'Travel insurance guide', to: '/about' },
        { label: 'Free cancellation policy', to: '/about' },
        { label: 'Travel guides', to: '/#inspiration' },
      ],
    },
    {
      heading: 'Solaris Holidays',
      links: [
        { label: 'About Solaris Holidays', to: '/about' },
        { label: 'Group charters', to: '/group-travel' },
        { label: 'Seasonal offers', to: '/deals' },
        { label: 'Contact specialists', to: '#enquire' },
      ],
    },
  ],
};
