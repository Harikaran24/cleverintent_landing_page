export const REAL_ESTATE_DATA = {
  hero: {
    kicker: 'CleverIntent for real estate',
    title: 'The AI CRM for real estate sales teams',
    lead: 'Buyers find you through ads, WhatsApp, your website and site visits. CleverIntent brings every enquiry together, reads how ready each buyer is, and tells your sales team the right next move.',
    primaryCta: { label: 'Book a free demo', href: '#demo' },
    secondaryCta: { label: 'See case studies', href: '#case-studies' },
    artLabel:
      "An illustrated city skyline at dusk with enquiry lines flowing to a location pin, a buyer's WhatsApp question, his profile marked ready to book, and a site visit booked.",
    floatingCards: {
      statusText: 'Site visit booked · Sat, 11 am',
      whatsappLabel: 'WhatsApp',
      whatsappText: 'Can you share the price sheet and home-loan options?',
      leadName: 'Arjun',
      leadSubtitle: 'Viewed east-facing 3BHK plans',
      leadPill: 'Ready to book',
    },
  },
  strip: {
    heading: 'Built for',
    items: [
      { label: 'Real estate developers', icon: 'developer' },
      { label: 'Brokers and agencies', icon: 'broker' },
      { label: 'Channel partners', icon: 'partner' },
    ],
  },
  obstacles: {
    heading: 'What gets in the way of bookings',
    items: [
      {
        title: 'Ready buyers wait in the queue',
        description:
          'Someone who has visited the site twice waits behind people who clicked an ad out of curiosity.',
      },
      {
        title: 'The same buyer, counted many times',
        description:
          'An ad click, a WhatsApp chat and a site visit show up as three leads, chased by three people.',
      },
      {
        title: 'Revenue stops at booking',
        description:
          'Interiors, loan help, parking and upgrades are offered late, or not at all.',
      },
    ],
  },
  caseStudies: {
    heading: 'Case studies: CleverIntent in property sales',
    lead: 'Three scenarios from real estate teams like yours, showing what CleverIntent does at each step.',
    disclaimer:
      'Illustrative scenarios showing how CleverIntent works. They are not results from named customers.',
    modalDisclaimer:
      'Illustrative scenario showing how CleverIntent works. Not a result from a named customer.',
    items: [
      {
        id: 'cs-re-1',
        icon: 'searchPlus',
        type: 'Developer · new tower launch',
        title: 'Reaching ready buyers before they cool off',
        summary:
          'How a developer can reach launch buyers who are ready for a site visit before their interest cools.',
        challenge:
          'A launch campaign brings a flood of ad enquiries. The sales team calls them in the order they arrived, so buyers ready for a site visit wait behind people who were only curious.',
        howItHelps: [
          'Reads buying intent from every conversation: budget, configuration, loan needs and timeline',
          'Flags buyers who viewed floor plans and asked about price, so the team calls them first',
          'Learns that sending floor plans on WhatsApp before the first call leads to more site visits, and recommends it',
        ],
        whatChanges:
          'The sales team spends its time on the buyers closest to booking and arrives at every site visit already briefed.',
      },
      {
        id: 'cs-re-2',
        icon: 'converge',
        type: 'Broker · many listings',
        title: 'One buyer, one conversation',
        summary:
          'How a broker can turn scattered enquiries across listings and channels into one buyer and one conversation.',
        challenge:
          'The same buyer enquires about several listings through ads, WhatsApp and the website. Three agents follow up separately, with three different messages.',
        howItHelps: [
          'Joins every enquiry into one buyer profile, across listings and channels',
          'Shows each agent what the buyer has viewed and asked about',
          'Suggests the next message based on what the buyer actually wants',
        ],
        whatChanges:
          'One agent owns the conversation, the buyer gets a consistent experience, and no lead is chased twice.',
      },
      {
        id: 'cs-re-3',
        icon: 'trendUp',
        type: 'Developer · after booking',
        title: 'Earning more from buyers who already said yes',
        summary:
          'How a developer can earn more from every booking with interiors, loan help and parking offered at the right time.',
        challenge:
          'Interiors, loan assistance, parking and upgrades are offered late or by chance, so revenue that could follow each booking is lost.',
        howItHelps: [
          "Uses the developer's list of services to spot which buyer is ready for which offer",
          'Suggests the moment and approach, such as interiors in a call before handover',
          'Puts a daily list of upsell recommendations on the dashboard',
        ],
        whatChanges:
          'The team knows who to offer what, and when, so every booking can lead to the next sale.',
      },
    ],
  },
  testimonials: {
    heading: 'What our customers say',
    lead: 'Video, photo and written stories from real estate sales teams.',
    video: {
      title: 'Video testimonial',
      subtitle: 'Add a 30–60 second customer video here',
      name: '[Customer name]',
      roleOrg: '[Role], [Company]',
      isPlaceholder: true,
    },
    photo: {
      quote: '[Customer quote: one or two sentences on what changed for their team.]',
      name: '[Customer name]',
      roleOrg: '[Role], [Company]',
      isPlaceholder: true,
    },
    written: [
      {
        quote: '[Customer quote: what they used to struggle with, and what is different now with CleverIntent.]',
        name: '[Customer name]',
        roleOrg: '[Role], [Company]',
        isPlaceholder: true,
      },
      {
        quote: '[Customer quote: what they used to struggle with, and what is different now with CleverIntent.]',
        name: '[Customer name]',
        roleOrg: '[Role], [Company]',
        isPlaceholder: true,
      },
      {
        quote: '[Customer quote: what they used to struggle with, and what is different now with CleverIntent.]',
        name: '[Customer name]',
        roleOrg: '[Role], [Company]',
        isPlaceholder: true,
      },
    ],
  },
  features: {
    profile: {
      kicker: 'One buyer, one profile',
      heading: 'Sales teams who know the buyer before the site visit',
      body: 'Ads, WhatsApp, website visits and site visits join into one buyer profile, with their intent and a suggested next message.',
      caption: 'Example scenario, for illustration.',
      touchpoints: [
        { channel: 'Meta ad', detail: 'Clicked your 3BHK launch ad', day: 'Mon' },
        { channel: 'WhatsApp', detail: 'Asked about price and loans', day: 'Wed' },
        { channel: 'Website', detail: 'Viewed east-facing floor plans', day: 'Fri' },
        { channel: 'Site visit', detail: 'Visited with family', day: 'Sat' },
      ],
      profile: {
        initial: 'A',
        name: 'Arjun',
        subtitle: '4 touchpoints, 1 person',
        intentTag: 'Intent: ready to book',
        summary: 'Cares about the price, home-loan help and an east-facing 3BHK.',
        messageLabel: 'Next best message',
        message:
          "Hi Arjun! Here's the price sheet for our east-facing 3BHKs and a home-loan estimate. Shall I set up a meeting with our loan partner this week?",
      },
    },
    pace: {
      kicker: 'Right pace',
      heading: 'Site visitors today, ad clicks this week',
      body: 'CleverIntent sets the follow-up pace for every source, so ready buyers are never left waiting and browsers are nurtured patiently.',
      caption: 'Example settings, for illustration.',
      panelTitle: 'Follow-up pace by source',
      rows: [
        { source: 'Site visit', action: 'Sales call today', score: 5 },
        { source: 'WhatsApp', action: 'Personal reply in minutes', score: 4 },
        { source: 'Google ads', action: 'Call back the same day', score: 3 },
        { source: 'Website', action: 'Floor plans, then a call', score: 2 },
        { source: 'Meta ads', action: 'Project videos over days', score: 1 },
      ],
    },
    upsell: {
      kicker: 'Upsell',
      heading: 'Your next sale may already be a buyer',
      body: 'Add your services, and CleverIntent tells your team which buyer is ready for interiors, loan help, parking or upgrades, and how to bring it up.',
      caption: 'Example recommendations, for illustration.',
      panelTitle: 'Upsell recommendations',
      badge: '2 new',
      items: [
        {
          initial: 'M',
          name: 'Meena',
          context: 'booked a 2BHK',
          offer: 'Offer: Interior design package',
          how: 'How: a call before handover, with a design walkthrough',
        },
        {
          initial: 'R',
          name: 'Ravi',
          context: 'booked a 3BHK',
          offer: 'Offer: Second parking slot',
          how: 'How: at agreement signing, with the parking plan',
        },
      ],
    },
  },
  journey: {
    heading: 'The buyer journey, engineered',
    lead: 'Because every buyer deserves your best brand experience.',
    stops: [
      { title: 'Enquiry', description: 'Captured from every campaign, in one place' },
      { title: 'Welcome', description: 'A prompt, personal reply on WhatsApp' },
      { title: 'Qualify', description: 'Budget, configuration and timeline understood' },
      { title: 'Site visit', description: 'Team briefed before the buyer arrives' },
      { title: 'Booking', description: 'The right nudge at the right moment' },
      { title: 'Handover and beyond', description: 'Interiors, upgrades and referrals' },
    ],
  },
  capabilities: {
    heading: 'How CleverIntent helps sales teams',
    items: [
      {
        icon: 'converge',
        title: 'Every enquiry, one buyer profile',
        description: 'Ad, WhatsApp, website and site-visit enquiries, joined to the right buyer.',
      },
      {
        icon: 'searchPlus',
        title: 'Buying intent you can see',
        description:
          'Budget, configuration, location, loan needs and timeline, read from every conversation.',
      },
      {
        icon: 'bars',
        title: 'The right pace for every source',
        description:
          'A site visitor gets a call today. An ad click gets floor plans and project videos over a few days.',
      },
      {
        icon: 'chat',
        title: 'Sales team briefed before every visit',
        description: 'Every touchpoint and question on one screen, with a suggested next message.',
      },
      {
        icon: 'document',
        title: 'Learns what makes buyers book',
        description:
          'Each journey becomes a case study, so CleverIntent recommends what works for your projects.',
      },
      {
        icon: 'trendUp',
        title: 'Offers after booking',
        description:
          'CleverIntent shows which buyer is ready for interiors, loan help, parking or upgrades, and how to offer them.',
      },
    ],
  },
  faqs: {
    heading: 'Questions, answered',
    items: [
      {
        question: "Can my sales team see a buyer's full history before a site visit?",
        answer:
          'Yes. Every touchpoint, every question and a suggested next message sit on one screen.',
      },
      {
        question: 'Which enquiry sources does CleverIntent bring together?',
        answer:
          'Meta and Google ads, WhatsApp, your website and site visits. Tell us about any other source during your demo.',
      },
      {
        question: 'Does it work for brokers and channel partners as well as developers?',
        answer:
          'Yes. It is built for any real estate team that runs on enquiries, site visits and follow-ups.',
      },
      {
        question: 'How much does it cost?',
        answer:
          "We'll share a plan that fits your projects after a short demo. Talk to us for pricing.",
      },
    ],
  },
  demo: {
    heading: 'See CleverIntent with your buyer enquiries',
    lead: 'Book a free demo for your projects. Fill in a few details and continue on WhatsApp, where our team will reply.',
    defaultIndustry: 'Real estate',
  },
};
