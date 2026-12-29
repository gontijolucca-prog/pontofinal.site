/**
 * Agent catalogue — PontoFinal.site (EN)
 *
 * Same ids, same order and same counts as agents.ts (source of truth).
 * Descriptions are illustrative examples, not promises of results.
 * No prices: every assessment is done case by case.
 */
import type { Agent, AgentCategory } from './agents';

export const CATEGORIES: AgentCategory[] = [
  { id: 'contabilidade', name: 'Accounting', who: 'Accountancy firms, accountants and tax advisers.' },
  { id: 'oficinas', name: 'Garages & automotive', who: 'Garages, bodyshops, vehicle inspection centres and car dealerships.' },
  { id: 'clinicas', name: 'Clinics & healthcare', who: 'Clinics, GP practices, physiotherapy and dental practices.' },
  { id: 'imobiliarias', name: 'Estate agents', who: 'Estate agencies, independent agents and letting agents.' },
  { id: 'restaurantes', name: 'Restaurants', who: 'Restaurants, cafés, bars and event venues.' },
  { id: 'retalho', name: 'Retail & e-commerce', who: 'High-street shops, online stores and product brands.' },
  { id: 'advogados', name: 'Law firms', who: 'Law firms, solicitors and legal advisers.' },
  { id: 'ginasios', name: 'Gyms & fitness', who: 'Gyms, studios, personal trainers and fitness boxes.' },
  { id: 'construcao', name: 'Construction & trades', who: 'Contractors, architects and design offices.' },
  { id: 'marketing', name: 'Marketing & web', who: 'Agencies, freelancers and marketing consultants.' },
  { id: 'logistica', name: 'Logistics', who: 'Hauliers, freight forwarders and distributors.' },
  { id: 'farmacias', name: 'Pharmacies', who: 'Community pharmacies and health & beauty stores.' },
  { id: 'hotelaria', name: 'Hospitality & tourism', who: 'Hotels, holiday lets, hostels and experience providers.' },
  { id: 'seguros', name: 'Insurance', who: 'Brokers, agencies and insurance intermediaries.' },
  { id: 'recrutamento', name: 'Recruitment & HR', who: 'Recruitment agencies, HR consultancies and in-house hiring teams.' },
  { id: 'distribuicao', name: 'Distribution & wholesale', who: 'Wholesalers, distributors and resellers.' },
  { id: 'educacao', name: 'Education & training', who: 'Schools, training centres, private tutors and driving schools.' },
];

export const AGENTS: Agent[] = [
  /* ============================ ACCOUNTING ============================ */
  {
    id: 'lancador-faturas',
    category: 'contabilidade',
    name: 'Invoice Entry Clerk',
    pain: 'Hundreds of supplier invoices to read, code and enter one by one, every month.',
    does: [
      'Reads invoices and receipts that arrive by email or WhatsApp.',
      'Extracts the VAT number, date and VAT amount, and codes each document.',
      'Posts them to your ERP and leaves anything unclear on a list for you to review.',
    ],
    example:
      'A batch of 40 invoices lands in the firm’s inbox. The agent posts the 37 straightforward ones and holds the 3 questionable ones for a single click.',
    tools: ['Email', 'WhatsApp', 'ERP', 'PDF'],
    keywords: 'invoices receipts suppliers VAT tax entries coding ERP bookkeeping accountant accounts payable',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Supplier · March batch',
      in: 'March invoices attached. Thanks!',
      file: '40 invoices · PDF',
      steps: ['Reads and extracts the data', 'Codes to the right account', 'Posts to the ERP'],
      out: { title: '37 invoices posted', detail: '3 questionable ones awaiting review', pill: 'Done', icon: 'doc' },
    },
  },
  {
    id: 'perseguidor-documentos',
    category: 'contabilidade',
    name: 'Document Chaser',
    pain: 'Chasing clients for missing invoices and documents — the same requests over and over, always by hand.',
    does: [
      'Checks who hasn’t sent this month’s documents yet.',
      'Sends a clear request by email or WhatsApp, with a list of what’s missing.',
      'Follows up after two days and lets you know when everything is complete.',
    ],
    example:
      'Mrs Fernandes hasn’t sent three invoices. She gets the list, then a reminder, and you get a notification when the file is complete.',
    tools: ['Email', 'WhatsApp', 'Excel', 'ERP'],
    keywords: 'missing documents clients invoices reminder chase month-end accountant bookkeeping',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Mrs Fernandes · Client',
      in: 'Good afternoon, what do I still need to send?',
      steps: ['Checks what’s missing', 'Sends the right list', 'Alerts you when it arrives'],
      out: { title: 'File complete', detail: '3 of 3 documents received', pill: 'Done', icon: 'check' },
    },
  },
  {
    id: 'conciliador-extratos',
    category: 'contabilidade',
    name: 'Bank Reconciliation Clerk',
    pain: 'Month-end spent matching the bank statement against the ledger, line by line, in a spreadsheet.',
    does: [
      'Reads the bank statement in PDF or Excel.',
      'Matches every transaction against invoices and ledger entries.',
      'Flags the differences and suggests the right entry.',
    ],
    example:
      'A 214-line statement is checked against the ERP in minutes. Four differences are left for you to review — and nothing else.',
    tools: ['PDF', 'Excel', 'ERP', 'Bank'],
    keywords: 'bank statement reconciliation bank transactions ledger entries ERP month-end accounts',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Bank · February statement',
      in: 'statement_february.xlsx',
      file: '214 transactions',
      steps: ['Reads the statement', 'Matches it to the ERP', 'Flags the differences'],
      out: { title: 'Statement reconciled', detail: '210 lines matched · 4 differences to review', pill: 'Done', icon: 'check' },
    },
  },

  /* ============================== GARAGES & AUTOMOTIVE ============================== */
  {
    id: 'orcamentista-oficina',
    category: 'oficinas',
    name: 'Repair Quote Estimator',
    pain: 'Quotes that take a whole afternoon: hunting for parts, checking prices and writing everything up.',
    does: [
      'Takes the request with registration number, model and photos of the damage.',
      'Identifies the repair, the parts and the labour time.',
      'Prepares the quote and sends it for approval.',
    ],
    example:
      'At 10pm, a customer asks what it costs to replace the clutch in their Golf. By 8am, the quote is ready to send.',
    tools: ['WhatsApp', 'Email', 'Parts catalogue', 'PDF'],
    keywords: 'quote estimate repair parts mechanical garage automotive car vehicle clutch MOT servicing',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Rui · Customer',
      in: 'How much to replace the clutch on a Golf 1.6 TDI?',
      steps: ['Identifies the model', 'Checks parts and labour time', 'Builds the quote'],
      out: { title: 'Quote ready', detail: 'Clutch · parts and labour', pill: 'Sent', icon: 'doc' },
    },
  },
  {
    id: 'avisador-revisoes',
    category: 'oficinas',
    name: 'Service Reminder Agent',
    pain: 'Customers who forget their service and MOT — and a garage that loses the booking.',
    does: [
      'Matches service history against service and MOT due dates.',
      'Messages the customer on WhatsApp with the right date.',
      'Offers time slots, confirms the booking and reminds them the day before.',
    ],
    example:
      'Mr Antunes’s car has done 15,000 km since its last service. He gets a WhatsApp, picks Thursday at 9am and the booking appears in your calendar.',
    tools: ['WhatsApp', 'SMS', 'Calendar', 'Excel'],
    keywords: 'service MOT inspection vehicle maintenance bookings reminders garage workshop car',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Garage',
      in: 'Mr Antunes, your car is due for a service. Would you like to book it in?',
      steps: ['Checks the history', 'Offers free slots', 'Books and reminds'],
      out: { title: 'Service booked', detail: 'Thursday · 09:00', pill: 'Confirmed', icon: 'calendar' },
    },
  },
  {
    id: 'seguidor-orcamentos',
    category: 'oficinas',
    name: 'Quote Follow-Up Agent',
    pain: 'Quotes you’ve sent that get no reply and go cold in the drawer.',
    does: [
      'Checks who received a quote and hasn’t replied.',
      'Sends a short message asking if they’d like to go ahead.',
      'Logs the reply and only flags the cases that need a conversation.',
    ],
    example:
      'Of the 14 quotes sent that week, 9 had gone quiet. The agent spoke to all of them and booked two repairs for Monday.',
    tools: ['WhatsApp', 'Email', 'CRM'],
    keywords: 'quotes follow-up proposals customers reply garage workshop estimates sales',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Garage',
      in: 'Good afternoon, Joana. Did you have any questions about the quote?',
      steps: ['Lists the stalled quotes', 'Asks without pushing', 'Books in those who want to go ahead'],
      out: { title: '2 repairs booked', detail: '9 quotes followed up', pill: 'Done', icon: 'calendar' },
    },
  },

  /* ============================ CLINICS & HEALTHCARE ============================ */
  {
    id: 'recepcionista-clinica',
    category: 'clinicas',
    name: '24-Hour Receptionist',
    pain: 'The phone rings while you’re with a patient. By the end of the day, there are missed calls and appointments still to book.',
    does: [
      'Answers WhatsApp, phone calls and website messages.',
      'Handles questions about opening hours and how to prepare for appointments.',
      'Books, reschedules and cancels in your calendar.',
    ],
    example:
      'At 9pm, a patient asks whether she should bring all her test results. The agent replies, explains and books her in for Tuesday at 10:30.',
    tools: ['WhatsApp', 'Phone', 'Calendar', 'Website'],
    keywords: 'appointments bookings clinic dentist doctor physiotherapy reception phone calendar patients',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Marta · Patient',
      in: 'Good evening, can I book an appointment this week?',
      steps: ['Checks the calendar', 'Offers times', 'Confirms the booking'],
      out: { title: 'Appointment booked', detail: 'Tuesday · 10:30', pill: 'Confirmed', icon: 'calendar' },
    },
  },
  {
    id: 'cacador-faltas',
    category: 'clinicas',
    name: 'No-Show Chaser',
    pain: 'Patients who miss their appointment and leave the slot empty — often without telling you.',
    does: [
      'Confirms every appointment 48 hours ahead.',
      'If someone cancels, messages the people on the waiting list.',
      'Fills the slot and updates the calendar.',
    ],
    example:
      'The 3pm appointment fell through. The agent messaged three people on the waiting list; the first replied within two minutes and took the slot.',
    tools: ['WhatsApp', 'SMS', 'Calendar'],
    keywords: 'no-shows appointments cancellations waiting list confirmations clinic calendar',
    demo: {
      kind: 'chat',
      channel: 'SMS',
      from: 'Calendar · Cancellation',
      in: 'The 15:00 appointment was cancelled. There are 3 people on the waiting list.',
      steps: ['Confirms the slot is free', 'Messages the waiting list', 'Books whoever replies first'],
      out: { title: 'Slot filled', detail: '15:00 · reply in 2 minutes', pill: 'Resolved', icon: 'calendar' },
    },
  },
  {
    id: 'recuperador-pacientes',
    category: 'clinicas',
    name: 'Patient Win-Back Agent',
    pain: 'Patients who stopped coming in and nobody thinks to contact again.',
    does: [
      'Identifies patients who haven’t been in for more than six months.',
      'Sends a personal message about their follow-up appointment.',
      'Books in everyone who replies and gives you the list of those recovered.',
    ],
    example:
      'There were 120 patients who hadn’t had an appointment in over a year. The agent contacted them all on the clinic’s behalf and booked the first follow-ups.',
    tools: ['WhatsApp', 'Email', 'Calendar'],
    keywords: 'inactive patients appointments follow-up screening recall clinic healthcare check-up',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Clinic',
      in: 'Hello Mr Nunes. Would you like to book your follow-up appointment?',
      steps: ['Finds who hasn’t been in for months', 'Writes a personal message', 'Books in those who reply'],
      out: { title: 'Follow-up appointment', detail: 'Wednesday · 11:00', pill: 'Booked', icon: 'calendar' },
    },
  },

  /* ============================== ESTATE AGENTS ============================== */
  {
    id: 'qualificador-leads',
    category: 'imobiliarias',
    name: 'Lead Qualifier',
    pain: 'Listings with dozens of enquiries a day and agents chasing up people who aren’t serious.',
    does: [
      'Replies to every enquiry from portals and social media within seconds.',
      'Asks the essentials: area, budget, timing and financing.',
      'Books the viewing with the right agent and sends over the completed form.',
    ],
    example:
      'At 11pm, Mr Paulo asks about the two-bed flat in the listing. He gets an instant reply, says he has pre-approved finance and ends up with a viewing booked for Saturday.',
    tools: ['Property portals', 'WhatsApp', 'Email', 'Calendar'],
    keywords: 'leads estate agent property listings viewings qualification buyers rentals portals real estate',
    demo: {
      kind: 'chat',
      channel: 'Website',
      from: 'Paulo · Listing enquiry',
      in: 'Good evening, is the two-bed flat still available?',
      steps: ['Replies straight away', 'Qualifies in 4 questions', 'Books the viewing'],
      out: { title: 'Viewing booked', detail: 'Saturday · 11:00 · Agent João', pill: 'Qualified', icon: 'calendar' },
    },
  },
  {
    id: 'escritor-anuncios',
    category: 'imobiliarias',
    name: 'Property Listing Copywriter',
    pain: 'The same property to publish on five portals, with descriptions that never get finished.',
    does: [
      'Takes the photos, floor area, bedrooms and location of the property.',
      'Writes a title and description for each portal and for social media.',
      'Publishes to your website and leaves everything ready to copy or schedule.',
    ],
    example:
      '24 photos of a three-bed house in Marinha Grande come in. Within minutes there’s copy for the portal, an Instagram post and text for the email.',
    tools: ['Photos', 'Property portals', 'Instagram', 'Website'],
    keywords: 'property listings descriptions photos portals social media estate agent real estate marketing copywriting',
    demo: {
      kind: 'form',
      channel: 'Website · Property',
      from: '3-bed house · Marinha Grande',
      in: '24 photos · 112 m² · 3 bedrooms · garage',
      steps: ['Reads the details and photos', 'Writes for each channel', 'Publishes and schedules'],
      out: { title: 'Listing published', detail: 'Portal · Instagram · website', pill: 'Ready', icon: 'doc' },
    },
  },
  {
    id: 'documentos-escritura',
    category: 'imobiliarias',
    name: 'Document Collector',
    pain: 'There are always documents missing before completion, and you spend your life asking for the same paperwork.',
    does: [
      'Lists the documents each party still needs to provide.',
      'Requests them by WhatsApp or email and explains how to get each one.',
      'Confirms each document and lets everyone know when the file is complete.',
    ],
    example:
      'The buyer already has the title deed and the land registry record; the use permit is still missing. The agent asks for it, explains where to get it and lets you know when it arrives.',
    tools: ['WhatsApp', 'Email', 'Drive', 'PDF'],
    keywords: 'documents completion conveyancing deeds certificates licences file estate agent sale purchase',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Buyer · Mr Vítor',
      in: 'I’ve sent the title deed and land registry record. What else do you need?',
      file: 'title-deed.pdf',
      steps: ['Checks the checklist', 'Requests what’s missing', 'Files it in the right folder'],
      out: { title: 'File nearly complete', detail: 'Only the use permit is missing', pill: 'In progress', icon: 'doc' },
    },
  },

  /* ============================== RESTAURANTS ============================== */
  {
    id: 'gestor-reservas',
    category: 'restaurantes',
    name: 'Reservation Manager',
    pain: 'Booking messages on WhatsApp and Instagram while the dining room is full.',
    does: [
      'Answers booking requests at any hour.',
      'Checks availability and adds the table to the calendar.',
      'Sends confirmation with the time and location.',
    ],
    example:
      'On a Saturday at 8pm, four booking requests come in through Instagram. The agent confirms all four, organises the tables and sends the confirmations.',
    tools: ['WhatsApp', 'Instagram', 'Calendar', 'Table plan'],
    keywords: 'reservations restaurant tables WhatsApp Instagram bookings dining',
    demo: {
      kind: 'chat',
      channel: 'Instagram',
      from: 'Inês · Booking',
      in: 'Do you have a table for 4 tonight at 8:30pm?',
      steps: ['Checks the calendar', 'Finds a free table', 'Confirms the details'],
      out: { title: 'Table confirmed', detail: 'Tonight · 20:30 · 4 people', pill: 'Confirmed', icon: 'calendar' },
    },
  },
  {
    id: 'respostas-avaliacoes',
    category: 'restaurantes',
    name: 'Review Manager',
    pain: 'Google and TripAdvisor reviews with no reply — or the same copied sentence every time.',
    does: [
      'Reads every new review and the tone of whoever wrote it.',
      'Replies on behalf of the restaurant, in the restaurant’s own voice.',
      'Flags recurring problems and asks happy customers for a review.',
    ],
    example:
      'A complaint about Friday waiting times gets a polite reply and a concrete suggestion. The owner gets an alert: “that’s the third time this month”.',
    tools: ['Google', 'TripAdvisor', 'Instagram'],
    keywords: 'reviews Google TripAdvisor responses restaurant reputation ratings feedback',
    demo: {
      kind: 'review',
      channel: 'Google · Review',
      from: 'Customer · 2 stars',
      in: 'The food was great, but we waited 40 minutes for a table.',
      steps: ['Reads the review', 'Writes the right reply', 'Flags patterns'],
      out: { title: 'Reply published', detail: 'In the restaurant’s voice, no stock phrases', pill: 'Published', icon: 'star' },
    },
  },
  {
    id: 'confirmador-reservas',
    category: 'restaurantes',
    name: 'Booking Confirmation Agent',
    pain: 'Empty tables left by people who booked and never turned up.',
    does: [
      'Confirms the booking 24 hours ahead on WhatsApp.',
      'If there’s no reply, sends one reminder and releases the table.',
      'Fills the table from the waiting list.',
    ],
    example:
      'A group of six doesn’t confirm by midday. The agent releases the table and messages the next person on the list, who accepts within minutes.',
    tools: ['WhatsApp', 'SMS', 'Calendar'],
    keywords: 'reservations confirmation no-show tables waiting list restaurant bookings',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Restaurant',
      in: 'Can you confirm tonight’s booking at 8pm for 6 people?',
      steps: ['Asks for confirmation', 'Releases the table if there’s no reply', 'Fills it from the waiting list'],
      out: { title: 'Table filled', detail: '20:00 · group of 6 confirmed', pill: 'Resolved', icon: 'calendar' },
    },
  },

  /* ============================ RETAIL & E-COMMERCE ============================ */
  {
    id: 'suporte-encomendas',
    category: 'retalho',
    name: 'Order Support Agent',
    pain: '“Where is my order?” repeated dozens of times a day, by email, WhatsApp and social media.',
    does: [
      'Checks the real status of the order in your system.',
      'Replies with the tracking number and expected delivery date.',
      'Handles exchanges and returns and alerts you to delays.',
    ],
    example:
      'A customer asks about order 4821. The agent sees it’s held up with the courier, explains why and tells her as soon as it’s on its way.',
    tools: ['Email', 'WhatsApp', 'Instagram', 'Order system'],
    keywords: 'orders support customer tracking returns exchanges e-commerce online shop delivery',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Sofia · Customer',
      in: 'Where is my order? It should have arrived by now.',
      steps: ['Checks the order', 'Sees the real status', 'Replies with tracking'],
      out: { title: 'Reply sent', detail: 'Order 4821 · arriving tomorrow', pill: 'Done', icon: 'package' },
    },
  },
  {
    id: 'repositor-catalogo',
    category: 'retalho',
    name: 'Catalogue Updater',
    pain: 'Endless supplier spreadsheets to update prices, stock and descriptions product by product.',
    does: [
      'Takes the supplier’s spreadsheet in Excel or PDF.',
      'Updates prices, stock and descriptions in your catalogue.',
      'Flags stockouts and suggests what to reorder.',
    ],
    example:
      'The supplier sends the new list of 600 products. Your catalogue is updated and the out-of-stock list arrives ready to read.',
    tools: ['Excel', 'PDF', 'Online store', 'ERP'],
    keywords: 'catalogue products stock prices suppliers spreadsheets import online shop inventory',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Supplier · New price list',
      in: 'prices_2027.xlsx',
      file: '600 products',
      steps: ['Reads the spreadsheet', 'Compares it with the shop', 'Updates the catalogue'],
      out: { title: '600 products updated', detail: '12 stockouts flagged', pill: 'Done', icon: 'package' },
    },
  },
  {
    id: 'recuperador-carrinhos',
    category: 'retalho',
    name: 'Abandoned Cart Recovery Agent',
    pain: 'Abandoned shopping carts that nobody ever follows up.',
    does: [
      'Spots carts abandoned for more than an hour.',
      'Sends a helpful message: questions, delivery costs or payment.',
      'Closes the sale with those who come back and tells you how many carts you recovered.',
    ],
    example:
      'Rita left a pair of trainers in her cart. She gets a message asking if she was unsure about the size — and comes back to pay.',
    tools: ['Online store', 'Email', 'WhatsApp'],
    keywords: 'abandoned carts e-commerce recovery sales checkout online shop basket',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Rita · Abandoned cart',
      in: '2 items are still waiting in your cart.',
      steps: ['Spots the cart', 'Asks what was missing', 'Brings them back to checkout'],
      out: { title: 'Sale recovered', detail: 'Checkout resumed and paid', pill: 'Done', icon: 'package' },
    },
  },

  /* ================================ LAW FIRMS ================================ */
  {
    id: 'controlador-prazos',
    category: 'advogados',
    name: 'Deadline Controller',
    pain: 'Court deadlines scattered across notifications, emails and a spreadsheet.',
    does: [
      'Reads notifications and emails and extracts the dates of each step.',
      'Creates alerts ahead of the deadline and a weekly calendar.',
      'Prepares the list for you to confirm — it never decides anything on its own.',
    ],
    example:
      'A notice of defence comes in. The agent records the date, sets alerts at 10, 5 and 2 days and adds the deadline to Monday’s meeting.',
    tools: ['Email', 'Case files', 'Calendar', 'Excel'],
    keywords: 'deadlines court notifications case files solicitors lawyers calendar legal dates litigation',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Notification · Case 214/27',
      in: 'Judgment notification · Leiria Court',
      file: 'notification.pdf',
      steps: ['Reads the notification', 'Calculates the deadline', 'Creates alerts'],
      out: { title: 'Deadline logged', detail: 'Alerts at 10, 5 and 2 days', pill: 'In review', icon: 'clock' },
    },
  },
  {
    id: 'triagem-casos',
    category: 'advogados',
    name: 'New Case Triage',
    pain: 'Phone and email full of enquiries about everything — and hours lost working out which ones are real cases.',
    does: [
      'Replies to first contact and collects the essential facts.',
      'Asks about the type of problem, the deadline and any documents.',
      'Routes it to the right practice area and books a meeting with whoever decides.',
    ],
    example:
      'An enquiry about unfair dismissal comes in at 11pm. The agent collects the dates, identifies the employment law team and books a meeting for Monday.',
    tools: ['Website', 'Email', 'Phone', 'Calendar'],
    keywords: 'new cases triage enquiries law firm meetings legal practice employment intake',
    demo: {
      kind: 'chat',
      channel: 'Website',
      from: 'André · New enquiry',
      in: 'I was dismissed without a fair reason. Can I challenge it?',
      steps: ['Collects the facts', 'Identifies the practice area', 'Books the meeting'],
      out: { title: 'Meeting booked', detail: 'Monday · 15:00 · Employment', pill: 'Triaged', icon: 'calendar' },
    },
  },

  /* ================================= GYMS & FITNESS ================================= */
  {
    id: 'recuperador-socios',
    category: 'ginasios',
    name: 'Member Win-Back Agent',
    pain: 'Members who keep paying but stop showing up — until they cancel.',
    does: [
      'Spots anyone who hasn’t been in for two weeks or more.',
      'Sends a personal message and asks what’s changed.',
      'Suggests switching plan or time slot and books their next visit.',
    ],
    example:
      'Miguel hadn’t set foot in the gym for a month. He gets a simple message, says his job changed and rebooks his classes for 8pm.',
    tools: ['WhatsApp', 'SMS', 'Membership system'],
    keywords: 'inactive members gym cancellation retention classes return churn fitness',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Gym',
      in: 'Hi Miguel! We’ve missed you. What’s changed?',
      steps: ['Sees who’s been absent', 'Asks what’s changed', 'Suggests a new time'],
      out: { title: 'Member back on board', detail: 'New class booked · 20:00', pill: 'Recovered', icon: 'calendar' },
    },
  },
  {
    id: 'vendedor-experimentais',
    category: 'ginasios',
    name: 'Trial Class Seller',
    pain: 'Leads from Instagram and your website who ask the price and never come in for a trial.',
    does: [
      'Replies to social media and website enquiries within seconds.',
      'Answers questions and suggests days for the trial class.',
      'Confirms attendance and follows up if they don’t turn up.',
    ],
    example:
      'An Instagram message asks about class times. The agent replies, suggests Tuesday at 6pm — and on Tuesday the person is in the studio.',
    tools: ['Instagram', 'WhatsApp', 'Website', 'Calendar'],
    keywords: 'trial classes leads gym instagram WhatsApp bookings sales fitness studio',
    demo: {
      kind: 'chat',
      channel: 'Instagram',
      from: 'Beatriz · Lead',
      in: 'Hi! What classes do you run in the early evening?',
      steps: ['Replies straight away', 'Suggests the trial', 'Confirms and reminds'],
      out: { title: 'Trial class booked', detail: 'Tuesday · 18:00', pill: 'Confirmed', icon: 'calendar' },
    },
  },

  /* ============================== CONSTRUCTION & TRADES ============================== */
  {
    id: 'orcamentista-obras',
    category: 'construcao',
    name: 'Construction Estimator',
    pain: 'Construction quotes put together by hand from take-off sheets and prices scattered everywhere.',
    does: [
      'Reads drawings, measurements and your price list.',
      'Calculates quantities by section and applies your costs.',
      'Generates the quote and a simple version for the client.',
    ],
    example:
      'A take-off for a house arrives in Excel. The agent organises the sections, applies your prices and hands back a quote ready for you to fine-tune.',
    tools: ['Excel', 'PDF drawings', 'Cost database', 'PDF'],
    keywords: 'quotes estimates construction works measurements take-off sections contractor architect tenders',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Architect · Take-off',
      in: 'house_takeoff.xlsx',
      file: '9 sections',
      steps: ['Reads the take-off', 'Applies your prices', 'Generates the quote'],
      out: { title: 'Quote generated', detail: '9 sections · client and internal versions', pill: 'Ready', icon: 'doc' },
    },
  },
  {
    id: 'relator-obra',
    category: 'construcao',
    name: 'Site Progress Reporter',
    pain: 'Site updates lost in WhatsApp threads and photos nobody can place.',
    does: [
      'Asks each site manager for their update on WhatsApp.',
      'Organises photos and notes by work area.',
      'Puts together the weekly report as a PDF and flags delays.',
    ],
    example:
      'Friday, 5pm: all three site managers have replied. By 5:10pm, the week’s report is ready, with photos and percentages.',
    tools: ['WhatsApp', 'Photos', 'Excel', 'PDF'],
    keywords: 'site updates progress reports photos construction contractor site managers snagging',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Site manager · Work area A',
      in: 'The slab went down today and brickwork started on the first floor.',
      file: '4 photos',
      steps: ['Asks each work area', 'Organises photos and notes', 'Builds the report'],
      out: { title: 'Weekly report ready', detail: '3 work areas · 14 photos · PDF', pill: 'Sent', icon: 'doc' },
    },
  },

  /* ============================== MARKETING & WEB ============================== */
  {
    id: 'relator-clientes',
    category: 'marketing',
    name: 'Client Reporting Agent',
    pain: 'Monthly ads, analytics and social media reports that take a whole day per client.',
    does: [
      'Pulls the numbers from each platform and from your CRM.',
      'Writes the report in plain language: what changed and why.',
      'Exports it as a branded PDF and sends it to the client.',
    ],
    example:
      'On the 1st, all seven clients get their monthly report with results, alerts and next steps — without anyone opening Excel.',
    tools: ['Google Ads', 'Analytics', 'Meta', 'PDF'],
    keywords: 'reports clients agency marketing ads analytics social media PDF PPC SEO',
    demo: {
      kind: 'sheet',
      channel: 'Platforms',
      from: 'March · 7 clients',
      in: 'Ads, Analytics and social data ready.',
      steps: ['Pulls the numbers', 'Writes the summary', 'Exports and sends'],
      out: { title: '7 reports ready', detail: 'Branded PDF for the agency', pill: 'Sent', icon: 'chart' },
    },
  },
  {
    id: 'prospetor-leads',
    category: 'marketing',
    name: 'Lead Prospector',
    pain: 'Finding new clients every day and personalising the first approach without sounding like a robot.',
    does: [
      'Looks for businesses that match your ideal client.',
      'Checks public details and signs of opportunity.',
      'Writes a personal opening message and leaves it ready to send.',
    ],
    example:
      'You asked for dental clinics in Leiria and Coimbra. The agent returns 22 verified records and an email draft for each — you approve before anything goes out.',
    tools: ['Web', 'Excel', 'Email', 'CRM'],
    keywords: 'prospecting leads new clients research email outreach agency B2B business development',
    demo: {
      kind: 'form',
      channel: 'Research',
      from: 'Dental clinics · Leiria and Coimbra',
      in: 'Search: dental clinics in Leiria and Coimbra',
      steps: ['Filters by your criteria', 'Verifies the details', 'Writes the draft'],
      out: { title: '22 records ready', detail: 'With an email draft for you to approve', pill: 'Ready', icon: 'check' },
    },
  },

  /* ================================= LOGISTICS ================================= */
  {
    id: 'recolhedor-comprovativos',
    category: 'logistica',
    name: 'Proof of Delivery Collector',
    pain: 'Chasing drivers for proof of delivery that arrives late, crooked or illegible.',
    does: [
      'Asks each driver for the proof of delivery on WhatsApp.',
      'Reads the photo and checks it’s signed and legible.',
      'Matches it to the right order and flags anything missing.',
    ],
    example:
      'The day ends with 46 deliveries. The agent already has 41 proofs validated and a list of 5 drivers it’s chasing.',
    tools: ['WhatsApp', 'Photos', 'Delivery system'],
    keywords: 'proof of delivery POD drivers haulier logistics signed delivery notes delivery records',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Driver · Carlos',
      in: 'Delivered. Here’s the paperwork.',
      file: 'photo of the delivery note',
      steps: ['Asks each driver', 'Reads and validates the photo', 'Matches it to the delivery'],
      out: { title: '41 of 46 validated', detail: '5 still on their way', pill: 'In progress', icon: 'truck' },
    },
  },
  {
    id: 'informador-cargas',
    category: 'logistica',
    name: 'Freight Tracker',
    pain: 'Clients and drivers on the phone asking “where’s my load?”.',
    does: [
      'Checks the real status in your management system.',
      'Replies by WhatsApp or email with the location and expected time.',
      'Proactively warns the customer when there’s a delay.',
    ],
    example:
      'Load 318 is held up at the border. The agent tells the three affected customers before they ring up to complain.',
    tools: ['WhatsApp', 'Email', 'TMS', 'Map'],
    keywords: 'loads freight transport tracking delays customers drivers logistics deliveries haulage',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Sousa Factory · Customer',
      in: 'Good morning, has our load arrived yet?',
      steps: ['Checks the status', 'Checks the expected time', 'Replies and alerts'],
      out: { title: 'Reply sent', detail: 'Load 318 · tomorrow by 11am', pill: 'Done', icon: 'truck' },
    },
  },

  /* ================================== PHARMACIES ================================== */
  {
    id: 'encomendeiro-stock',
    category: 'farmacias',
    name: 'Pharmacy Order Manager',
    pain: 'Stockouts and orders to the wholesaler placed by eye, product by product.',
    does: [
      'Looks at usage, stockouts and expiry dates.',
      'Prepares a suggested order for each wholesaler.',
      'Exports the order for you to review and confirm.',
    ],
    example:
      'Friday is order day. The agent prepares the list of products at risk of running out, plus the ones selling faster than expected.',
    tools: ['Pharmacy system', 'Excel', 'Wholesaler'],
    keywords: 'stock pharmacy orders wholesaler stockouts usage expiry dates dispensary inventory',
    demo: {
      kind: 'sheet',
      channel: 'Pharmacy system',
      from: 'Week 13 · Usage',
      in: '3 out of stock · 8 above normal',
      steps: ['Analyses usage', 'Projects stockouts', 'Prepares the order'],
      out: { title: 'Order suggested', detail: '11 products · list ready to confirm', pill: 'Ready', icon: 'package' },
    },
  },
  {
    id: 'avisador-receitas',
    category: 'farmacias',
    name: 'Prescription Reminder Agent',
    pain: 'Patients who stop taking their medication because the prescription has run out or is about to.',
    does: [
      'Flags prescriptions that expire in the next few days.',
      'Prepares a message to the patient to renew the prescription and come into the pharmacy.',
      'The pharmacist confirms before anything is sent.',
    ],
    example:
      'Two hundred prescriptions run out this month. The agent prepares reminders for patients on repeat medication — and the pharmacist reviews each one.',
    tools: ['Pharmacy system', 'SMS', 'WhatsApp'],
    keywords: 'prescriptions medication pharmacy renewal reminders repeat prescriptions chronic patients',
    demo: {
      kind: 'form',
      channel: 'System · Review',
      from: 'Pharmacist · Review',
      in: '12 repeat prescriptions expire this week.',
      steps: ['Spots expiring prescriptions', 'Prepares the reminders', 'Waits for the pharmacist'],
      out: { title: 'Reminders ready', detail: '12 customers · awaiting confirmation', pill: 'In review', icon: 'clock' },
    },
  },

  /* ============================= HOSPITALITY & TOURISM ============================= */
  {
    id: 'concierge-hospedes',
    category: 'hotelaria',
    name: 'Guest Concierge',
    pain: 'The same messages before every stay: check-in, parking, breakfast and what to see.',
    does: [
      'Answers questions before and during the stay, in the guest’s language.',
      'Sends check-in instructions, codes and recommendations at the right moment.',
      'Flags special requests to reception and follows them up.',
    ],
    example:
      'A German couple ask whether there’s parking and when breakfast ends. The agent replies in German, with directions and a map.',
    tools: ['WhatsApp', 'Email', 'Booking platforms', 'Website'],
    keywords: 'hotel holiday let guests check-in stay tourism reception accommodation booking',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Guest · Room 12',
      in: 'What time does breakfast finish?',
      steps: ['Recognises the language', 'Checks the property information', 'Replies and offers help'],
      out: { title: 'Reply sent', detail: 'In German · with time and map', pill: 'Done', icon: 'mail' },
    },
  },
  {
    id: 'gestor-reservas-diretas',
    category: 'hotelaria',
    name: 'Direct Booking Manager',
    pain: 'Bookings that arrive by email, WhatsApp and Instagram outside reception hours — and commissions left with the platforms.',
    does: [
      'Answers availability and price enquiries within minutes.',
      'Confirms direct bookings, sends payment details and logs them in the calendar.',
      'Sends stay details and reminders before arrival.',
    ],
    example:
      'A couple ask about the room with a balcony in August. They get availability, terms and a direct booking link — without going through the platform.',
    tools: ['Email', 'WhatsApp', 'Instagram', 'Calendar'],
    keywords: 'hotel direct bookings accommodation booking platforms tourism rooms OTA commission',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Booking enquiry · August',
      in: 'Do you have a double room with a balcony from 12 to 15 August?',
      steps: ['Checks availability', 'Sends terms and link', 'Logs the booking'],
      out: { title: 'Direct booking made', detail: '4 nights · double room with balcony', pill: 'Confirmed', icon: 'calendar' },
    },
  },

  /* ================================== INSURANCE ================================== */
  {
    id: 'avisador-renovacoes',
    category: 'seguros',
    name: 'Renewal Reminder Agent',
    pain: 'Policies to renew every month and clients who only find out they’ve lost cover when they need it.',
    does: [
      'Checks which policies renew in the next 45 days.',
      'Prepares a clear summary of what’s renewing and what’s changing.',
      'Contacts the client and collects the documents needed for renewal.',
    ],
    example:
      'Mr Rui’s café insurance expires in three weeks. The agent lets him know, explains what’s changing and asks for the electricity bill so the sum insured can be updated.',
    tools: ['Email', 'WhatsApp', 'CRM', 'Insurance system'],
    keywords: 'insurance policies renewals brokers intermediaries client cover premiums',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Policy · Commercial combined',
      in: 'Expires in 21 days · client Rui’s Café',
      steps: ['Checks upcoming renewals', 'Prepares the summary', 'Requests the documents'],
      out: { title: 'Renewal under way', detail: 'Summary sent · documents requested', pill: 'In progress', icon: 'shield' },
    },
  },
  {
    id: 'triagem-sinistros',
    category: 'seguros',
    name: 'Claims Triage Agent',
    pain: 'Claims reported by phone and email, with days lost asking for the same details and photos.',
    does: [
      'Takes the first contact and collects the essentials: policy, date, description and photos.',
      'Checks the details and prepares the file for the insurer.',
      'Gives the client a claim number and updates them at every step.',
    ],
    example:
      'A client bumps his car at 7am and messages on WhatsApp. By midday the claim is open and all he needs to do is confirm the details.',
    tools: ['WhatsApp', 'Email', 'Insurer', 'Drive'],
    keywords: 'insurance claims accidents incidents client insurer policy claim number',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Client · Claim',
      in: 'I crashed my car this morning. What do I do now?',
      steps: ['Collects the details', 'Asks for photos and documents', 'Prepares the file'],
      out: { title: 'Claim prepared', detail: 'Only the client’s confirmation is missing', pill: 'Ready', icon: 'shield' },
    },
  },

  /* =============================== RECRUITMENT & HR =============================== */
  {
    id: 'triador-candidaturas',
    category: 'recrutamento',
    name: 'Application Screener',
    pain: 'Hundreds of applications for the same job and hours spent giving everyone the same reply.',
    does: [
      'Reads CVs and applications and sorts them by role.',
      'Prepares the reply to every candidate — the recruiter always makes the decision.',
      'Proposes interviews for those who move on to the next round.',
    ],
    example:
      'A clinic gets 80 applications for a receptionist role. The agent replies to all of them, proposes 9 interviews to the recruiter and hands over a ranked shortlist.',
    tools: ['Email', 'LinkedIn', 'Excel', 'Calendar'],
    keywords: 'recruitment applications CVs résumés interviews vacancies HR candidates hiring',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Application · Receptionist',
      in: 'Please find my CV attached for the receptionist role.',
      file: 'cv_ana.pdf',
      steps: ['Reads the CV', 'Compares it with the job', 'Replies and proposes an interview'],
      out: { title: '9 interviews proposed', detail: '80 applications answered', pill: 'Done', icon: 'calendar' },
    },
  },
  {
    id: 'tutor-integracao',
    category: 'recrutamento',
    name: 'Onboarding Buddy',
    pain: 'New hires who quit before their first day, or turn up without documents and access sorted.',
    does: [
      'Keeps in touch with every new hire up to their first day.',
      'Requests and confirms documents, equipment and access.',
      'Sends the first-week plan and confirms they’re coming.',
    ],
    example:
      'Rita got her offer on Friday. She immediately gets a welcome message, the document checklist and an invite for 9:30am on Monday.',
    tools: ['WhatsApp', 'Email', 'Calendar', 'Drive'],
    keywords: 'recruitment HR onboarding new starters documents first day induction employees',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'New starter · Rita',
      in: 'I’ve got the offer. Do I need to send anything else?',
      steps: ['Confirms the paperwork', 'Sends the list of what’s still missing', 'Books the first day'],
      out: { title: 'First day confirmed', detail: 'Monday · 09:30', pill: 'Confirmed', icon: 'calendar' },
    },
  },

  /* ============================ DISTRIBUTION & WHOLESALE ============================ */
  {
    id: 'recolhedor-encomendas',
    category: 'distribuicao',
    name: 'Order Intake Agent',
    pain: 'Customer orders in emails, PDFs and WhatsApp messages that someone has to copy into the ERP by hand.',
    does: [
      'Reads orders in text, photo or PDF.',
      'Matches the items against the catalogue and confirms quantities and stock.',
      'Enters the order in the ERP and sends the customer a confirmation.',
    ],
    example:
      'At 9pm a customer sends a photo of their shopping list. By 8am the order is in the ERP, with items confirmed and anything out of stock flagged.',
    tools: ['Email', 'WhatsApp', 'ERP', 'Excel'],
    keywords: 'wholesalers distributors orders ERP wholesaler catalogue stock order entry',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Order · Solar Restaurant',
      in: 'Our weekly order is attached.',
      file: 'order_18.pdf',
      steps: ['Reads the order', 'Checks items and stock', 'Enters it in the ERP'],
      out: { title: 'Order logged', detail: '23 items · 2 out of stock flagged', pill: 'Done', icon: 'package' },
    },
  },
  {
    id: 'cobrador-faturas',
    category: 'distribuicao',
    name: 'Overdue Invoice Chaser',
    pain: 'Invoices weeks or months overdue that nobody has time to chase.',
    does: [
      'Checks who has overdue invoices and for how long.',
      'Sends polite, personalised reminders by email or WhatsApp.',
      'Flags the oldest cases and tells you when it’s time to speak to the client.',
    ],
    example:
      'A distributor has 38 overdue invoices. The agent sends the first reminders to all of them and hands you a short list of cases that need a phone call.',
    tools: ['ERP', 'Email', 'WhatsApp', 'Excel'],
    keywords: 'collections overdue invoices payments debts customers cash flow accounts receivable dunning',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Invoice · Ref. 2027/041',
      in: 'It was due 14 days ago and we still haven’t received payment.',
      steps: ['Confirms the delay', 'Sends the right reminder', 'Updates the status'],
      out: { title: 'Reminder sent', detail: '14 days late · payment by Friday', pill: 'In progress', icon: 'clock' },
    },
  },

  /* ============================= EDUCATION & TRAINING ============================= */
  {
    id: 'secretario-matriculas',
    category: 'educacao',
    name: 'Enrolments Secretary',
    pain: 'The same questions about courses, timetables and application documents every day.',
    does: [
      'Answers enquiries about courses and timetables.',
      'Explains the process and sends the document checklist.',
      'Confirms the enrolment and books the interview or school visit.',
    ],
    example:
      'A parent asks about summer enrolment. The agent sends the programme, explains the process and books a school visit for Saturday.',
    tools: ['Website', 'Email', 'WhatsApp', 'Calendar'],
    keywords: 'education training school enrolments applications courses students learners admissions',
    demo: {
      kind: 'chat',
      channel: 'Website',
      from: 'Enquiry · Summer course',
      in: 'How do I enrol my child on the summer course?',
      steps: ['Checks the programme', 'Explains the process', 'Books the visit'],
      out: { title: 'Visit booked', detail: 'Saturday · 10:00 · programme sent', pill: 'Confirmed', icon: 'calendar' },
    },
  },
  {
    id: 'recuperador-alunos',
    category: 'educacao',
    name: 'Alumni Win-Back Agent',
    pain: 'Students who finished a course and never heard from the school again — and new courses that need a full class.',
    does: [
      'Checks who finished more than a year ago and is worth contacting.',
      'Presents the new courses and asks what their next goal is.',
      'Books meetings with those who want to keep learning.',
    ],
    example:
      'A language school had 340 former students. The agent presented the autumn courses and booked enrolment meetings with everyone who replied.',
    tools: ['Email', 'WhatsApp', 'CRM', 'Excel'],
    keywords: 'education training alumni former students courses enrolments school re-engagement',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Former student · Joana',
      in: 'Asks about the new Saturday German A2 course.',
      steps: ['Checks who finished', 'Presents the new courses', 'Books a meeting'],
      out: { title: 'Enrolment meeting', detail: 'Friday · 18:00', pill: 'Booked', icon: 'calendar' },
    },
  },
];
