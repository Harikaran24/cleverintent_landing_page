export const EDUCATION_DATA = {
  hero: {
    kicker: 'CleverIntent for education',
    title: 'The AI CRM for admissions teams',
    lead: 'Students and parents reach you through ads, WhatsApp, your website and campus visits. CleverIntent brings every enquiry together, reads how ready each student is, and tells your counsellors the right next step.',
    primaryCta: { label: 'Book a free demo', href: '#demo' },
    secondaryCta: { label: 'See case studies', href: '#case-studies' },
    artLabel:
      "An illustrated campus with enquiry lines flowing into it, a student's WhatsApp question, her profile marked ready to enrol, and a counselling call booked.",
    floatingCards: {
      whatsappLabel: 'WhatsApp',
      whatsappText: 'What are the fees for the weekend batch?',
      statusText: 'Counselling call booked',
      leadName: 'Priya',
      leadSubtitle: '4 touchpoints, 1 person',
      leadPill: 'Ready to enrol',
    },
  },
  strip: {
    heading: 'Built for',
    items: [
      { label: 'Colleges and universities', icon: 'college' },
      { label: 'Schools', icon: 'school' },
      { label: 'Coaching institutes', icon: 'coaching' },
      { label: 'Training academies', icon: 'training' },
    ],
  },
  obstacles: {
    heading: 'What gets in the way of admissions',
    items: [
      {
        title: 'Enquiries pile up in peak season',
        description:
          'Campaigns bring in more enquiries than counsellors can call, and the most serious students wait in the same queue as everyone else.',
      },
      {
        title: 'Counsellors call without context',
        description:
          'The student who asked about fees on WhatsApp gets a generic call that starts from zero.',
      },
      {
        title: 'Enrolled students are forgotten',
        description:
          'Add-on courses, placement prep and next programmes are rarely offered at the moment a student is ready.',
      },
    ],
  },
  caseStudies: {
    heading: 'Case studies: CleverIntent in admissions',
    lead: 'Three scenarios from institutions like yours, showing what CleverIntent does at each step.',
    disclaimer:
      'Illustrative scenarios showing how CleverIntent works. They are not results from named customers.',
    modalDisclaimer:
      'Illustrative scenario showing how CleverIntent works. Not a result from a named customer.',
    items: [
      {
        id: 'cs-edu-1',
        icon: 'searchPlus',
        type: 'Engineering college · admission season',
        title: 'Calling the right students first',
        summary:
          'How an admissions team can call its most serious applicants first in peak season, instead of working through enquiries in the order they arrived.',
        challenge:
          'Meta and Google campaigns bring in enquiries faster than the admissions team can call. Serious applicants wait in the same queue as casual browsers, and the same student is often called by two or three people.',
        howItHelps: [
          'Joins every ad, WhatsApp, website and campus-visit touchpoint into one student profile',
          'Flags students showing readiness, such as fee questions or a booked campus visit, so counsellors call them first',
          'Sends course and placement content on WhatsApp to students who are still exploring',
        ],
        whatChanges:
          'Counsellors start each day with the students most likely to apply, and every student hears from one counsellor who already knows their questions.',
      },
      {
        id: 'cs-edu-2',
        icon: 'bars',
        type: 'Coaching institute · weekend batches',
        title: 'Matching the follow-up to the student',
        summary:
          'How a coaching institute can match every follow-up to where the enquiry came from, so ready students hear back fast and curious ones are never pushed.',
        challenge:
          'Instagram ads fill the enquiry list, but walk-ins, WhatsApp questions and ad clicks all get the same generic reply. Ready students lose interest while curious ones feel pushed.',
        howItHelps: [
          'Sets the pace by source: walk-ins get a counsellor the same day, ad clicks get course videos over a few days',
          'Learns from each journey that students who watch the course video before a call book counselling more often',
          'Recommends sending the course video on WhatsApp before the first call',
        ],
        whatChanges:
          'Ready students get a fast, personal reply, curious ones are nurtured without pressure, and the team keeps repeating what works.',
      },
      {
        id: 'cs-edu-3',
        icon: 'trendUp',
        type: 'Training academy · add-on courses',
        title: 'Growing revenue from enrolled students',
        summary:
          'How a training academy can turn enrolled students into its next enrolments with add-on courses offered at the right moment.',
        challenge:
          'Students finish a course and move on. Add-on courses and placement programmes are offered late, or not at all, and the academy spends more on ads to find new students.',
        howItHelps: [
          "Uses the academy's course catalogue to spot which enrolled student is ready for which add-on",
          "Suggests the moment and channel, such as WhatsApp after a student's first project",
          'Puts a daily list of upsell recommendations on the dashboard',
        ],
        whatChanges:
          'The team knows exactly who to offer what, and when, turning existing students into the next enrolments.',
      },
    ],
  },
  testimonials: {
    heading: 'What our customers say',
    lead: 'Video, photo and written stories from admissions teams.',
    video: {
      title: 'Video testimonial',
      subtitle: 'Add a 30–60 second customer video here',
      name: '[Customer name]',
      roleOrg: '[Role], [Institution]',
      isPlaceholder: true,
    },
    photo: {
      quote: '[Customer quote: one or two sentences on what changed for their team.]',
      name: '[Customer name]',
      roleOrg: '[Role], [Institution]',
      isPlaceholder: true,
    },
    written: [
      {
        quote: '[Customer quote: what they used to struggle with, and what is different now with CleverIntent.]',
        name: '[Customer name]',
        roleOrg: '[Role], [Institution]',
        isPlaceholder: true,
      },
      {
        quote: '[Customer quote: what they used to struggle with, and what is different now with CleverIntent.]',
        name: '[Customer name]',
        roleOrg: '[Role], [Institution]',
        isPlaceholder: true,
      },
      {
        quote: '[Customer quote: what they used to struggle with, and what is different now with CleverIntent.]',
        name: '[Customer name]',
        roleOrg: '[Role], [Institution]',
        isPlaceholder: true,
      },
    ],
  },
  features: {
    profile: {
      kicker: 'One student, one profile',
      heading: 'Counsellors who know every question before they call',
      body: 'Ads, WhatsApp, website visits and campus walk-ins join into one student profile, with their intent and a suggested next message.',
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
      kicker: 'Right pace',
      heading: 'Walk-ins today, ad clicks this week',
      body: 'CleverIntent sets the follow-up pace for every source, so serious students are never left waiting and curious ones are never pushed.',
      caption: 'Example settings, for illustration.',
      panelTitle: 'Follow-up pace by source',
      rows: [
        { source: 'Walk-in', action: 'Counsellor meets them now', score: 5 },
        { source: 'WhatsApp', action: 'Personal reply in minutes', score: 4 },
        { source: 'Google ads', action: 'Call back the same day', score: 3 },
        { source: 'Website', action: 'Course details, then a call', score: 2 },
        { source: 'Meta ads', action: 'Course videos over days', score: 1 },
      ],
    },
    upsell: {
      kicker: 'Upsell',
      heading: 'Your next enrolment may already be a student',
      body: 'Add your programmes, and CleverIntent tells your team which enrolled student is ready for which add-on, and how to bring it up.',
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
          initial: 'S',
          name: 'Sneha',
          context: 'in her final month of Data Science',
          offer: 'Offer: Placement prep programme',
          how: 'How: a counselling call before her course ends',
        },
      ],
    },
  },
  journey: {
    heading: 'The admissions journey, engineered',
    lead: 'Because every student deserves your best brand experience.',
    stops: [
      { title: 'Enquiry', description: 'Captured from every campaign, in one place' },
      { title: 'Welcome', description: 'A prompt, personal reply on WhatsApp' },
      { title: 'Counselling', description: 'Counsellor briefed before the call' },
      { title: 'Campus visit', description: 'Followed up while interest is high' },
      { title: 'Enrolment', description: 'The right nudge at the right moment' },
      { title: 'Grow', description: 'Add-on courses and next programmes' },
    ],
  },
  capabilities: {
    heading: 'How CleverIntent helps admissions teams',
    items: [
      {
        icon: 'converge',
        title: 'Every enquiry, one student profile',
        description: 'Ad, WhatsApp, website and walk-in enquiries, joined to the right student.',
      },
      {
        icon: 'searchPlus',
        title: 'Readiness you can see',
        description:
          'Who is ready to enrol, who is comparing, and what each student is weighing up: fees, timings, placements.',
      },
      {
        icon: 'bars',
        title: 'The right pace for every source',
        description:
          'A walk-in gets a counsellor today. An ad click gets course videos and student stories over a few days.',
      },
      {
        icon: 'chat',
        title: 'Counsellors briefed before every call',
        description: 'Every touchpoint and question on one screen, with a suggested next message.',
      },
      {
        icon: 'document',
        title: 'Learns what makes students enrol',
        description:
          'Each journey becomes a case study, so CleverIntent recommends what works for your institution.',
      },
      {
        icon: 'trendUp',
        title: 'Add-on courses at the right moment',
        description:
          'CleverIntent shows which enrolled student is ready for which add-on, and how to offer it.',
      },
    ],
  },
  faqs: {
    heading: 'Questions, answered',
    items: [
      {
        question: "Can counsellors see a student's full history before they call?",
        answer:
          'Yes. Every touchpoint, every question and a suggested next message sit on one screen.',
      },
      {
        question: 'Which enquiry sources does CleverIntent bring together?',
        answer:
          'Meta and Google ads, WhatsApp, your website and walk-ins. Tell us about any other source during your demo.',
      },
      {
        question: 'Does it suit schools as well as colleges and coaching institutes?',
        answer:
          'Yes. It is built for any institution that runs on enquiries, counselling and follow-ups.',
      },
      {
        question: 'How much does it cost?',
        answer:
          "We'll share a plan that fits your institution after a short demo. Talk to us for pricing.",
      },
    ],
  },
  demo: {
    heading: 'See CleverIntent with your admission enquiries',
    lead: 'Book a free demo for your institution. Fill in a few details and continue on WhatsApp, where our team will reply.',
    defaultIndustry: 'Education',
  },
};
