export const SITE_CONFIG = {
  brandName: 'CleverIntent',
  domain: 'www.cleverintent.com',
  baseUrl: 'https://www.cleverintent.com',
  whatsappNumber: '919885566566',
  whatsappDisplay: '+91 98855 66566',
  whatsappUrl: 'https://wa.me/919885566566',
  instagramUrl: 'https://www.instagram.com/cleverintentcrm/',
  copyright: '© 2026 CleverIntent · www.cleverintent.com',
  tagline: 'The AI CRM for education and real estate. Every lead. Every channel. One clear signal.',
  industries: ['Education', 'Real estate', 'Other B2C business'],
};

export const NAV_ITEMS = [
  { label: 'Education', to: '/education', type: 'route' },
  { label: 'Real Estate', to: '/real-estate', type: 'route' },
  { label: 'How it works', to: '/#how', type: 'hash' },
  // { label: 'Team', to: '/#team', type: 'hash' }, // hidden for now
];

export const FOOTER_COLUMNS = {
  industries: [
    { label: 'Education', to: '/education' },
    { label: 'Real Estate', to: '/real-estate' },
  ],
  company: [
    { label: 'How it works', to: '/#how' },
    // { label: 'Team', to: '/#team' }, // hidden for now
    { label: 'Book a demo', to: '#demo' },
  ],
  connect: [
    { label: 'WhatsApp +91 98855 66566', href: 'https://wa.me/919885566566' },
    { label: 'Instagram', href: 'https://www.instagram.com/cleverintentcrm/' },
  ],
};

export const PAGE_META = {
  home: {
    title: 'CleverIntent | AI CRM for Education & Real Estate',
    description:
      "CleverIntent is the AI CRM for education and real estate. Capture every enquiry, understand each lead's intent and send the right message at the right moment.",
    canonical: 'https://www.cleverintent.com/',
  },
  education: {
    title: 'CleverIntent for Education | AI CRM for Admissions Teams',
    description:
      'CleverIntent helps colleges, schools, coaching institutes and training academies turn every enquiry into the right next step, from first click to enrolment and beyond.',
    canonical: 'https://www.cleverintent.com/education',
  },
  realEstate: {
    title: 'CleverIntent for Real Estate | AI CRM for Property Sales',
    description:
      'CleverIntent helps developers, brokers and channel partners turn every buyer enquiry into the right next step, from first click to booking and beyond.',
    canonical: 'https://www.cleverintent.com/real-estate',
  },
};
