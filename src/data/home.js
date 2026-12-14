export const HOME_DATA = {
  hero: {
    kicker: 'The AI CRM for education and real estate',
    title: 'Every lead. Every channel. One clear signal.',
    lead: 'CleverIntent brings every enquiry into one place, understands what each lead wants, and tells your team the right next move.',
    primaryCta: { label: 'Book a free demo', href: '#demo' },
    secondaryCta: { label: 'See how it works', href: '#how' },
    artLabel:
      'Leads from Meta ads, Google ads, WhatsApp, your website and walk-ins converge into CleverIntent and come out as the right message, the right timing and the next best offer.',
    sources: ['Meta ads', 'Google ads', 'WhatsApp', 'Website', 'Walk-ins'],
    outputs: ['Right message', 'Right timing', 'Next best offer'],
  },
  audienceStrips: [
    {
      heading: 'For education',
      items: [
        { label: 'Colleges', icon: 'college' },
        { label: 'Schools', icon: 'school' },
        { label: 'Coaching institutes', icon: 'coaching' },
        { label: 'Training academies', icon: 'training' },
      ],
    },
    {
      heading: 'For real estate',
      items: [
        { label: 'Developers', icon: 'developer' },
        { label: 'Brokers', icon: 'broker' },
        { label: 'Channel partners', icon: 'partner' },
      ],
    },
  ],
  whatChanges: {
    id: 'how',
    heading: 'What changes with CleverIntent',
    items: [
      {
        titlePrefix: '4 enquiries ',
        titleAccent: '→ 1 person',
        description:
          'An ad click, a WhatsApp question, a website visit and a walk-in become one profile your team can act on.',
        linkLabel: 'How it works',
        href: '#how',
      },
      {
        titlePrefix: 'The ',
        titleAccent: 'right pace',
        titleSuffix: ' for every source',
        description:
          'A walk-in hears from you today. An ad click gets nurtured over the week. Nobody waits, nobody is pushed.',
        linkLabel: 'See follow-up pace',
        href: '#pace',
      },
      {
        titlePrefix: 'Day 1 ',
        titleAccent: '→ next sale',
        description:
          'From the first enquiry to the next course or the next upgrade, CleverIntent suggests the next best step.',
        linkLabel: 'See upsell',
        href: '#upsell',
      },
    ],
  },
  features: {
    profile: {
      kicker: 'One profile per lead',
      heading: 'Know every lead as one person',
      body: 'CleverIntent joins every touchpoint into a single profile, reads the intent behind it and suggests the message that answers what the lead actually asked.',
      cta: { label: 'See it for education', to: '/education' },
      caption: 'Example scenario, for illustration.',
      touchpoints: [
        { channel: 'Meta ad', detail: 'Clicked your Data Science ad', day: 'Mon' },
        { channel: 'WhatsApp', detail: 'Asked, “What are the fees?”', day: 'Wed' },
        { channel: 'Website', detail: 'Checked weekend batch timings', day: 'Fri' },
        { channel: 'Walk-in', detail: 'Visited with a parent', day: 'Sat' },
      ],
      profile: {
        initial: 'P',
        name: 'Priya',
        subtitle: '4 touchpoints, 1 person',
        intentTag: 'Intent: ready to enrol',
        summary: "Cares about fees, the weekend batch and a parent's approval.",
        messageLabel: 'Next best message',
        message:
          'Hi Priya! Here are the weekend batch fees, with a short summary for your parents. Shall I book a counselling call this week?',
      },
    },
    pace: {
      id: 'pace',
      kicker: 'Right pace',
      heading: 'Match the follow-up to the lead',
      body: 'Leads from different sources arrive with different levels of interest. CleverIntent sets the pace for each one, so ready leads hear from you fast and curious ones are nurtured without pressure.',
      caption: 'Example settings, for illustration.',
      panelTitle: 'Follow-up pace by source',
      rows: [
        { source: 'Walk-in', action: 'Counsellor meets them now', score: 5 },
        { source: 'WhatsApp', action: 'Personal reply in minutes', score: 4 },
        { source: 'Google ads', action: 'Call back the same day', score: 3 },
        { source: 'Website', action: 'Details, then a follow-up', score: 2 },
        { source: 'Meta ads', action: 'Helpful content over days', score: 1 },
      ],
    },
    learning: {
      kicker: 'Learns from every lead',
      heading: 'Every lead is a case study',
      body: 'CleverIntent studies each journey and what happened next, spots what converts for your business and recommends the tactic your team should repeat.',
      caption: 'Example cases, for illustration.',
      cases: [
        {
          id: 'Case 1027',
          journey: 'Instagram ad → WhatsApp chat → Walk-in',
          outcome: 'Enrolled',
          success: true,
        },
        {
          id: 'Case 1028',
          journey: 'Google ad → 3 unanswered calls',
          outcome: 'Dropped',
          success: false,
        },
        {
          id: 'Case 1029',
          journey: 'Website → Course video → Counselling call',
          outcome: 'Enrolled',
          success: true,
        },
      ],
      recommendation: {
        title: 'Recommended tactic',
        badge: 'Learned from your leads',
        patternLabel: 'Pattern',
        pattern: 'Leads who see the course video before the first call book counselling more often.',
        actionLabel: 'Do this next',
        action: 'Send new Instagram leads the course video on WhatsApp before your team calls.',
      },
    },
    upsell: {
      id: 'upsell',
      kicker: 'Upsell',
      heading: 'Your next sale is already in your CRM',
      body: 'Add the products and services you sell. CleverIntent recommends what each existing customer is ready for next, and how to bring it up.',
      caption: 'Example recommendations, for illustration.',
      panelTitle: 'Upsell recommendations',
      badge: '2 new',
      items: [
        {
          initial: 'R',
          name: 'Rahul',
          context: 'enrolled in Data Analytics',
          offer: 'Offer: Python add-on',
          how: 'How: WhatsApp, right after he finishes his first project',
        },
        {
          initial: 'M',
          name: 'Meena',
          context: 'booked a 2BHK',
          offer: 'Offer: Interior design package',
          how: 'How: a call before handover, with a design walkthrough',
        },
      ],
    },
  },
  industriesSection: {
    heading: 'Explore CleverIntent for your industry',
    cards: [
      {
        key: 'education',
        title: 'Education',
        description:
          'For colleges, schools, coaching institutes and training academies that run on admission enquiries.',
        cta: 'Explore education',
        to: '/education',
      },
      {
        key: 'real-estate',
        title: 'Real estate',
        description:
          'For developers, brokers and channel partners who turn buyer enquiries into site visits and bookings.',
        cta: 'Explore real estate',
        to: '/real-estate',
      },
    ],
  },
  testimonials: {
    heading: 'What our customers say',
    lead: 'Video, photo and written stories from the teams we work with.',
    video: {
      title: 'Video testimonial',
      subtitle: 'Add a 30–60 second customer video here',
      name: '[Customer name]',
      roleOrg: '[Role], [Organisation]',
      isPlaceholder: true,
    },
    photo: {
      quote: '[Customer quote: one or two sentences on what changed for their team.]',
      name: '[Customer name]',
      roleOrg: '[Role], [Organisation]',
      isPlaceholder: true,
    },
    written: [
      {
        quote: '[Customer quote: what they used to struggle with, and what is different now with CleverIntent.]',
        name: '[Customer name]',
        roleOrg: '[Role], [Organisation]',
        isPlaceholder: true,
      },
      {
        quote: '[Customer quote: what they used to struggle with, and what is different now with CleverIntent.]',
        name: '[Customer name]',
        roleOrg: '[Role], [Organisation]',
        isPlaceholder: true,
      },
      {
        quote: '[Customer quote: what they used to struggle with, and what is different now with CleverIntent.]',
        name: '[Customer name]',
        roleOrg: '[Role], [Organisation]',
        isPlaceholder: true,
      },
    ],
  },
  journey: {
    heading: 'Every step of the lead journey, engineered',
    lead: 'Because every lead deserves your best brand experience.',
    stops: [
      { title: 'Capture', description: 'Every enquiry, from every channel, in one place' },
      { title: 'Welcome', description: 'A prompt, personal reply on WhatsApp' },
      { title: 'Understand', description: 'Intent, questions and urgency, read for you' },
      { title: 'Nurture', description: 'The right content at the right moment' },
      { title: 'Convert', description: 'Your team briefed before every call and visit' },
      { title: 'Delight and grow', description: 'Onboarding, reminders and the next best offer' },
    ],
  },
  team: {
    heading: 'The team behind CleverIntent',
    lead: 'Marketing technology and data people, building around one belief: every lead deserves your best brand experience.',
    members: [
      {
        name: 'Srikanth Parigi',
        role: 'Founder',
        photo: '/assets/team/srikanth.jpg',
      },
      {
        name: 'Alekhya Reddy',
        role: 'Co-founder & CXO',
        photo: '/assets/team/alekhya.jpg',
      },
      {
        name: 'Harikaran Gnanasundaram',
        role: 'Senior Data Scientist',
        photo: '/assets/team/harikaran.jpg',
      },
      {
        name: 'Tarun Kyadari',
        role: 'Associate Software Engineer',
        photo: '/assets/team/tarun.jpg',
      },
    ],
  },
  faqs: {
    heading: 'Questions, answered',
    items: [
      {
        question: 'Which channels does CleverIntent bring together?',
        answer:
          'Meta and Google ads, WhatsApp, your website and walk-in enquiries. Tell us about any other source during your demo.',
      },
      {
        question: 'Is it only for education and real estate?',
        answer:
          'It is built for them first, and it works for any B2C business that runs on enquiries and follow-ups.',
      },
      {
        question: 'How much does it cost?',
        answer:
          "We'll share a plan that fits your team and goals after a short demo. Talk to us for pricing.",
      },
      {
        question: 'What happens in a demo?',
        answer:
          'We look at where your leads come from today and show you how CleverIntent would capture, understand and convert them.',
      },
    ],
  },
  demo: {
    heading: "Let's look at your leads together",
    lead: 'Book a free demo. Fill in a few details and continue on WhatsApp, where our team will reply.',
    defaultIndustry: '',
  },
};
