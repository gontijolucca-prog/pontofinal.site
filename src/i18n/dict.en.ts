/**
 * Interface dictionary — EN (translated from dict.pt.ts, the source of truth).
 *
 * Same keys, same order, same array lengths. `<em>...</em>` marks the red
 * italic part; `{placeholders}` are replaced by `format()`.
 */
import type { Messages } from './dict.pt';

const en: Messages = {
  meta: {
    homeTitle: 'AI automation for business — PontoFinal.site by Lucca | Leiria',
    homeDescription:
      'PontoFinal.site by Lucca — AI automation, AI agents, websites and landing pages for businesses in Portugal and across Europe. We take the repetitive work off your hands. Free, no-obligation assessment.',
    agentsTitle: 'AI agent catalogue — PontoFinal.site by Lucca',
    agentsDescription:
      'PontoFinal.site by Lucca — AI agents for accounting, garages, clinics, hospitality, insurance, logistics and more. Find the right agent for your business and request a free assessment.',
  },
  common: {
    email: 'geral@pontofinal.site',
    location: 'Leiria, Portugal',
    loading: 'Loading…',
  },
  nav: {
    agents: 'Agents',
    services: 'Services',
    how: 'How it works',
    faq: 'FAQ',
    contact: 'Contact',
    cta: 'Free assessment',
    homeLabel: 'PontoFinal.site by Lucca — home',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    languageChoose: 'Choose language',
  },
  footer: {
    tagline1: 'AI automation, agents, websites and landing pages.',
    tagline2: 'Made in Leiria, working for the whole world.',
    navTitle: 'Explore',
    navAgents: 'AI agents',
    contactTitle: 'Contact',
    legalTitle: 'Legal',
    terms: 'Terms & Conditions',
    privacy: 'Privacy Policy',
    admin: 'Admin',
    rights: '© 2026 PontoFinal.site by Lucca. All rights reserved.',
    support: 'Support:',
  },
  pipeline: {
    steps: ['New enquiry on your website', 'The AI replies and asks questions', 'Lead qualified', 'Meeting booked'],
    aria: 'Example of an automation at work: an enquiry comes in through the website, the AI replies, the lead is qualified and the meeting is booked.',
    live: 'Working for you',
    badge: 'AUTOMATION · AGENTS · WEBSITES ·',
    m1Who: 'Ana Martins',
    m1From: 'Website enquiry',
    m1Text: '“Hi! I’d like a quote for painting a two-bedroom flat.”',
    aiName: 'AI assistant',
    aiStatus: 'Replying now',
    aiText: '“Of course, Ana! Which area are you in, and when do you need it done?”',
    qualified: 'Qualified',
    recName: 'Ana Martins',
    recServiceLabel: 'Service',
    recService: 'Painting · 2-bed flat',
    recZoneLabel: 'Area',
    recZone: 'Leiria',
    recWhenLabel: 'When',
    recWhen: 'This month',
    eventTitle: 'Site visit booked',
    eventWhen: 'Thursday · 10:30',
    eventWho: 'Ana Martins · Painting, 2-bed flat',
  },
  visuals: {
    flow: {
      email: 'Email',
      form: 'Form',
      whatsapp: 'WhatsApp',
      crm: 'CRM',
      report: 'Report',
    },
    chat: ['Do you have a slot tomorrow at 10?', 'We do! Shall I book you in?', 'Yes, please.', 'Booked. See you tomorrow at 10!'],
    site: {
      url: 'smiths-garage.co.uk',
      tabs: ['Home', 'Services', 'Contact'],
    },
    landing: {
      cta: 'Find out more',
      done: 'Enquiry sent',
    },
  },
  home: {
    h1a: 'The boring',
    h1b: 'work gets',
    h1c: 'handled by <em>AI</em>.',
    sub: 'We build custom automations, AI agents, websites and landing pages around your business. They work for you 24 hours a day.',
    cta1: 'Request a free assessment',
    cta2: 'See our services',
    marquee: ['AI automation', 'AI agents', 'Websites', 'Landing pages', 'Internal tools'],
    servicesTitle1: 'From repetitive work',
    servicesTitle2: 'to a website that sells.',
    servicesLead:
      'You can start with one thing or bring it all together. Every project is designed around your business — no off-the-shelf packages, no complications.',
    cardA: {
      title: 'AI automation',
      desc: 'We connect the tools you already use and put AI to work on the repetitive jobs: replies, proposals, reports and follow-ups.',
      tags: ['Automatic replies', 'Reports', 'Proposals', 'Follow-ups'],
    },
    cardB: {
      title: 'AI agents',
      desc: 'Assistants that answer questions, qualify leads and book meetings on your website and on WhatsApp. Any time of day, without keeping anyone waiting.',
      tags: ['Website', 'WhatsApp', 'Bookings'],
      link: 'See the agent catalogue',
    },
    cardC: {
      title: 'Websites for business',
      desc: 'Fast, good-looking websites built to win the trust of everyone who visits — and to get you found on Google.',
      tags: ['Custom design', 'Fast on mobile', 'SEO included'],
    },
    cardD: {
      title: 'Landing pages',
      desc: 'Pages focused on a single goal: turning clicks into customers. Ideal for ads, campaigns and launches.',
      tags: ['Campaigns', 'Ads', 'Launches'],
    },
    alsoBefore: 'We also build ',
    alsoStrong: 'internal tools',
    alsoAfter: ' to fit your business: dashboards, CRMs, calculators and generators.',
    alsoLink: 'Talk to us about your project',
    processTitle1: 'Simple from start',
    processTitle2: 'to finish.',
    processLead: 'From first contact to the automation working for you. No complications and no surprises.',
    process: [
      {
        title: 'Free assessment',
        text: 'We talk about your business and find where you’re losing time. No cost and no obligation.',
      },
      {
        title: 'Plan and quote',
        text: 'We design the right solution for your case and send you a fixed quote. No surprises.',
      },
      {
        title: 'Build and integration',
        text: 'We build it, connect it to your tools and test it with you until everything works.',
      },
      {
        title: 'Launch and support',
        text: 'We get everything up and running and stay close to fine-tune, update and support you.',
      },
    ],
    faqTitle1: 'Frequently',
    faqTitle2: 'asked questions.',
    faqLeadBefore: 'Still have a question? Write to us at ',
    faqLeadAfter: '.',
    contactTitle: 'Shall we put <em>AI</em> to work for you?',
    contactLead:
      'Tell us what takes up your time. The assessment is free and comes with no obligation — we’ll reply as soon as we can.',
    contactPoints: ['Free assessment', 'Fixed quote, no surprises', 'No obligation'],
    locationNote: 'Leiria, Portugal · working worldwide',
  },
  compare: {
    title1: 'You used to lose hours.',
    title2: 'Now it’s automatic.',
    groupLabel: 'Compare before and after automation',
    before: 'Before',
    after: 'After',
    beforeItems: [
      'You answer the same questions all day long.',
      'You copy data between email, Excel and your CRM.',
      'Enquiries sit around for hours waiting for a reply.',
      'Reports and proposals take an entire afternoon.',
    ],
    afterItems: [
      'AI replies in seconds, at any hour.',
      'Data lands where it needs to be, on its own.',
      'Every enquiry gets an answer and goes to the right place straight away.',
      'Reports and proposals come out ready, without you lifting a finger.',
    ],
  },
  faq: [
    {
      q: 'How much does it cost to automate my business?',
      a: 'It depends on what you need. The assessment is free: we look at your case and send you a fixed quote, with no surprises.',
    },
    {
      q: 'How long does it take to get everything ready?',
      a: 'After the assessment you get a firm timeline. Most projects are up and running within a few weeks.',
    },
    {
      q: 'Do I need to know how to code?',
      a: 'No. We handle everything: we design it, build it, connect it to the tools you already use and stay close to support you.',
    },
    {
      q: 'Does it work with the tools I already use?',
      a: 'Yes. We connect the automations to the tools you use every day — WhatsApp, email, spreadsheets, calendars and CRMs.',
    },
    {
      q: 'I already have a website. Is that a problem?',
      a: 'No. We can improve what you have, build a new website or create just a landing page for a campaign.',
    },
    {
      q: 'What happens after I send the form?',
      a: 'We get in touch to understand your business and book your free assessment. No obligation.',
    },
  ],
  form: {
    nameLabel: 'Name and company',
    namePlaceholder: 'e.g. Ana Martins — Martins Garage',
    methodLabel: 'How would you prefer us to contact you?',
    phone: 'Phone',
    email: 'Email',
    phonePlaceholder: 'e.g. +44 7123 456789',
    emailPlaceholder: 'e.g. ana@company.co.uk',
    phoneSr: 'Phone or WhatsApp',
    emailSr: 'Email',
    error: 'We couldn’t send the form. Please try again or email geral@pontofinal.site.',
    sending: 'Sending…',
  },
  contactForm: {
    legend: 'What do you need?',
    svcAutomations: 'AI automation',
    svcAgent: 'AI agents',
    svcSite: 'Website',
    svcLanding: 'Landing page',
    svcUnsure: 'I’m not sure yet',
    descLabel: 'What takes up most of your time?',
    descPlaceholder:
      'e.g. I answer the same questions on WhatsApp all day and type the details into Excel by hand.',
    submit: 'Request a free assessment',
    successTitle: 'We’ve received your enquiry.',
    successText: 'We’ll be in touch as soon as possible. Thank you!',
    reset: 'Send another enquiry',
  },
  agentDemo: {
    statusNew: 'New enquiry',
    statusWorking: 'Working on it',
    statusDone: 'Done',
    agentWorking: 'Agent at work',
  },
  agentForm: {
    chosen: 'Selected agent',
    selectLabel: 'Which agent are you interested in?',
    generalOption: 'Not sure yet — I’d like a general assessment',
    descLabel: 'How does that process work today?',
    descPlaceholder:
      'e.g. I get invoices by email, enter them into the ERP by hand and lose hours at month end.',
    submitFixed: 'Request an assessment for my business',
    submitGeneric: 'Request a free assessment',
    successTitle: 'We’ve received your enquiry.',
    successAgent:
      'We’ll look at your process and tell you whether this agent is right for your business. We’ll be in touch as soon as possible.',
    successGeneric:
      'We’ll look at your case and tell you which agent is right for your business. We’ll be in touch as soon as possible.',
    close: 'Close',
    reset: 'Send another enquiry',
  },
  agents: {
    kicker: 'AI agent catalogue',
    h1a: 'Every business',
    h1b: 'headache has',
    h1c: 'an <em>agent</em>.',
    sub: '{n} agents for the boring problems that come back every day in every sector. Find yours, see the example and request an assessment for your business.',
    ctaExplore: 'Explore the catalogue',
    ctaHow: 'How it works',
    note: 'No list prices: first we understand your case, then we tell you what it costs.',
    badge: 'AGENTS · CATALOGUE · AI ·',
    finder: {
      live: 'Looking for the right agent',
      aria: 'Catalogue search: “{q}” finds {agent}.',
      scanning: 'Analysing {n} agents',
      found: 'Found',
      footLeft: '{n} agents · search by sector or problem',
      footRight: 'e.g. “quotes”',
      queries: ['garage', 'invoices', 'bookings', 'reservations'],
    },
    catalogTitle: 'Find your <em>agent</em>.',
    catalogLead:
      'Search by sector or by problem. For example: “invoices”, “bookings” or “quotes”.',
    searchLabel: 'Search agents by sector or problem',
    searchPlaceholder: 'Search by sector or problem. E.g. invoices, bookings, quotes',
    searchPlaceholderShort: 'Sector or problem. E.g. invoices',
    searchClear: 'Clear search',
    filterLabel: 'Filter by sector',
    all: 'All',
    units: {
      agentOne: 'agent',
      agentMany: 'agents',
      resultOne: 'result',
      resultMany: 'results',
    },
    countAll: '{shown} of {total} agents',
    forQuery: 'for “{q}”',
    groupKicker: 'Sector {n}',
    cardLabel: 'What the agent does',
    exampleLabel: 'Example',
    cardCta: 'Request an assessment',
    toolsAria: 'Tools',
    emptyTitle: 'No agents found.',
    emptyFor: 'No agents found for “{q}”.',
    emptyIn: 'No agents found in {cat}.',
    emptyForIn: 'No agents found in {cat} for “{q}”.',
    emptyBody:
      'Maybe your headache doesn’t have a name in the catalogue yet — but if it’s repetitive work, there’s probably a way to automate it. Tell us about your case.',
    emptyCta: 'Request an assessment',
    emptyClear: 'Clear search',
    howTitle: 'From search to an agent at <em>work</em>.',
    howLead:
      'Four simple steps. No fixed packages and no surprises: the agent is designed around your process.',
    howSteps: [
      {
        title: 'Choose your agent',
        text: 'Search by your sector or by the problem. See the animated example, what the agent does and which tools it works with.',
      },
      {
        title: 'Request the assessment',
        text: 'Tell us how your process works today. The assessment is free and comes with no obligation.',
      },
      {
        title: 'We design it for you',
        text: 'We look at your case and fine-tune the agent: rules, tools, access and limits.',
      },
      {
        title: 'It gets to work',
        text: 'We test it with you, connect everything to your tools and stay close to adjust whatever is needed.',
      },
    ],
    trustKicker: 'What’s always on your side',
    trust: [
      {
        title: 'Human approval where it matters',
        text: 'Payments, legal filings or sensitive data only go ahead with your OK.',
      },
      {
        title: 'Works with what you already use',
        text: 'WhatsApp, email, Excel, your calendar and your management software.',
      },
      {
        title: 'Access authorised by you',
        text: 'The agent connects to your company’s tools with the permissions you set.',
      },
      {
        title: 'A record of everything it does',
        text: 'Every action is logged so you can see what happened and correct it.',
      },
    ],
    evalTitle: 'Tell us the problem. We’ll tell you the <em>agent</em>.',
    evalLead:
      'Fill in the form. We’ll look at your process, confirm whether this agent is the right one — or whether another fits better — and tell you how it would work for your business.',
    evalPoints: [
      'Free assessment, no obligation',
      'A reply tailored to your process',
      'The agent is fine-tuned to your business',
    ],
    evalLocation: 'Leiria, Portugal · working worldwide',
    modalKicker: 'Assessment for your business',
    modalClose: 'Close',
  },
};

export default en;
