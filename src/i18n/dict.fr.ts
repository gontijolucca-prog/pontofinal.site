/**
 * Dictionnaire d’interface — FR (traduction du PT-PT).
 *
 * Règles :
 *  - `<em>...</em>` marque la partie en italique rouge (composant <Rich>).
 *  - Les `{placeholders}` sont remplacés par `format()` — ne jamais les retirer.
 *  - Les tableaux gardent exactement le même nombre d’items et le même ordre.
 */
import type { Messages } from './dict.pt';

const fr: Messages = {
  meta: {
    homeTitle: 'Automatisations IA pour entreprises — PontoFinal.site by Lucca | Leiria',
    homeDescription:
      'PontoFinal.site by Lucca — automatisations IA, agents IA, sites et landing pages pour les entreprises au Portugal et dans toute l’Europe. On s’occupe du travail répétitif. Diagnostic gratuit et sans engagement.',
    agentsTitle: 'Catalogue d’agents IA — PontoFinal.site by Lucca',
    agentsDescription:
      'PontoFinal.site by Lucca — des agents IA pour la comptabilité, les garages, les cliniques, l’hôtellerie, l’assurance, la logistique et plus encore. Trouvez l’agent adapté à votre activité et demandez une évaluation gratuite.',
  },
  common: {
    email: 'geral@pontofinal.site',
    location: 'Leiria, Portugal',
    loading: 'Chargement…',
  },
  nav: {
    agents: 'Agents',
    services: 'Services',
    how: 'Comment ça marche',
    faq: 'Questions',
    contact: 'Contact',
    cta: 'Diagnostic gratuit',
    homeLabel: 'PontoFinal.site by Lucca — accueil',
    mainNav: 'Navigation principale',
    mobileNav: 'Menu mobile',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    language: 'Langue',
    languageChoose: 'Choisir la langue',
  },
  footer: {
    tagline1: 'Automatisations IA, agents, sites et landing pages.',
    tagline2: 'Nés à Leiria, ils travaillent pour le monde entier.',
    navTitle: 'Navigation',
    navAgents: 'Agents IA',
    contactTitle: 'Contact',
    legalTitle: 'Mentions légales',
    terms: 'Conditions générales',
    privacy: 'Politique de confidentialité',
    admin: 'Admin',
    rights: '© 2026 PontoFinal.site by Lucca. Tous droits réservés.',
    support: 'Support :',
  },
  pipeline: {
    steps: ['Nouvelle demande sur le site', 'L’IA répond et pose ses questions', 'Client qualifié', 'Rendez-vous pris'],
    aria: 'Exemple d’une automatisation en marche : une demande arrive sur le site, l’IA répond, le client est qualifié et le rendez-vous est pris.',
    live: 'Il travaille pour vous',
    badge: 'AUTOMATISATIONS · AGENTS · SITES ·',
    m1Who: 'Ana Martins',
    m1From: 'Demande via le site',
    m1Text: '« Bonjour ! Je voudrais un devis pour repeindre un appartement T2. »',
    aiName: 'Assistant IA',
    aiStatus: 'Répond en ce moment',
    aiText: '« Bien sûr, Ana ! C’est dans quelle zone, et pour quand ? »',
    qualified: 'Qualifié',
    recName: 'Ana Martins',
    recServiceLabel: 'Prestation',
    recService: 'Peinture · T2',
    recZoneLabel: 'Zone',
    recZone: 'Leiria',
    recWhenLabel: 'Quand',
    recWhen: 'Ce mois-ci',
    eventTitle: 'Visite planifiée',
    eventWhen: 'Jeudi · 10h30',
    eventWho: 'Ana Martins · Peinture T2',
  },
  visuals: {
    flow: {
      email: 'E-mail',
      form: 'Formulaire',
      whatsapp: 'WhatsApp',
      crm: 'CRM',
      report: 'Rapport',
    },
    chat: ['Vous avez de la place demain à 10 h ?', 'Oui, bien sûr ! Je vous la réserve ?', 'Oui, s’il vous plaît.', 'C’est réservé. À demain, 10 h !'],
    site: {
      url: 'garage-dupont.fr',
      tabs: ['Accueil', 'Services', 'Contact'],
    },
    landing: {
      cta: 'En savoir plus',
      done: 'Demande envoyée',
    },
  },
  home: {
    h1a: 'Le travail',
    h1b: 'répétitif, c’est',
    h1c: 'l’<em>IA</em> qui s’y colle.',
    sub: 'Nous créons des automatisations, des agents IA, des sites et des landing pages sur mesure pour votre activité. Ils travaillent pour vous 24 heures sur 24.',
    cta1: 'Demander un diagnostic gratuit',
    cta2: 'Voir les services',
    marquee: ['Automatisations IA', 'Agents IA', 'Sites', 'Landing pages', 'Outils internes'],
    servicesTitle1: 'Du travail répétitif',
    servicesTitle2: 'au site qui vend.',
    servicesLead:
      'Vous pouvez commencer par un seul volet ou tout réunir. Chaque projet est conçu sur mesure pour votre activité — pas de formule générique, pas de complications.',
    cardA: {
      title: 'Automatisations IA',
      desc: 'Nous relions les outils que vous utilisez déjà et confions à l’IA le travail répétitif : réponses, propositions, rapports et relances.',
      tags: ['Réponses automatiques', 'Rapports', 'Propositions', 'Relances'],
    },
    cardB: {
      title: 'Agents IA',
      desc: 'Des assistants qui répondent, qualifient et prennent les rendez-vous sur votre site et sur WhatsApp. À toute heure, sans faire attendre personne.',
      tags: ['Site', 'WhatsApp', 'Rendez-vous'],
      link: 'Voir le catalogue d’agents',
    },
    cardC: {
      title: 'Sites pour entreprises',
      desc: 'Des sites rapides, soignés et pensés pour inspirer confiance à vos visiteurs — et pour que l’on vous trouve sur Google.',
      tags: ['Design sur mesure', 'Rapides sur mobile', 'SEO inclus'],
    },
    cardD: {
      title: 'Landing pages',
      desc: 'Des pages concentrées sur un seul objectif : transformer chaque clic en client. Parfaites pour les publicités, les campagnes et les lancements.',
      tags: ['Campagnes', 'Publicités', 'Lancements'],
    },
    alsoBefore: 'Nous construisons aussi des ',
    alsoStrong: 'outils internes',
    alsoAfter: ' sur mesure : tableaux de bord, CRM, calculateurs et générateurs.',
    alsoLink: 'Parler de mon projet',
    processTitle1: 'Simple, du début',
    processTitle2: 'à la fin.',
    processLead: 'Du premier contact à l’automatisation qui travaille pour vous. Sans complications et sans surprises.',
    process: [
      {
        title: 'Diagnostic gratuit',
        text: 'Nous parlons de votre activité et repérons où vous perdez du temps. Sans frais et sans engagement.',
      },
      {
        title: 'Plan et devis',
        text: 'Nous concevons la solution adaptée à votre cas et envoyons un devis ferme. Sans surprises.',
      },
      {
        title: 'Construction et intégration',
        text: 'Nous construisons, relions l’ensemble à vos outils et testons avec vous jusqu’à ce que tout fonctionne.',
      },
      {
        title: 'Lancement et suivi',
        text: 'Nous mettons tout en route et restons disponibles pour ajuster, mettre à jour et vous accompagner.',
      },
    ],
    faqTitle1: 'Questions',
    faqTitle2: 'fréquentes.',
    faqLeadBefore: 'Vous avez encore une question ? Écrivez-nous à ',
    faqLeadAfter: '.',
    contactTitle: 'On met l’<em>IA</em> au travail pour vous ?',
    contactLead:
      'Dites-nous ce qui vous prend du temps. Le diagnostic est gratuit et sans engagement — nous répondons dès que possible.',
    contactPoints: ['Diagnostic gratuit', 'Devis ferme, sans surprises', 'Sans engagement'],
    locationNote: 'Leiria, Portugal · au service du monde entier',
  },
  compare: {
    title1: 'Avant, vous y passiez des heures.',
    title2: 'Maintenant, c’est automatique.',
    groupLabel: 'Comparer avant et après l’automatisation',
    before: 'Avant',
    after: 'Après',
    beforeItems: [
      'Vous répondez aux mêmes questions toute la journée.',
      'Vous copiez-collez les mêmes données entre l’e-mail, Excel et le CRM.',
      'Les demandes attendent des heures avant d’avoir une réponse.',
      'Rapports et propositions prennent tout un après-midi.',
    ],
    afterItems: [
      'L’IA répond en quelques secondes, à toute heure.',
      'Les données arrivent seules là où elles doivent être.',
      'Chaque demande reçoit une réponse et part vers la bonne personne dans l’instant.',
      'Rapports et propositions sortent prêts, sans que vous leviez le petit doigt.',
    ],
  },
  faq: [
    {
      q: 'Combien coûte l’automatisation de mon activité ?',
      a: 'Cela dépend de vos besoins. Le diagnostic est gratuit : nous analysons votre cas et envoyons un devis ferme, sans surprises.',
    },
    {
      q: 'Combien de temps pour que ce soit prêt ?',
      a: 'Dès le diagnostic, vous recevez un délai concret. La plupart des projets tournent en quelques semaines.',
    },
    {
      q: 'Faut-il savoir coder ?',
      a: 'Non. Nous nous occupons de tout : nous concevons, construisons, relions le tout aux outils que vous utilisez déjà et restons là pour le support.',
    },
    {
      q: 'Est-ce que ça marche avec les outils que j’utilise déjà ?',
      a: 'Oui. Nous branchons les automatisations sur vos outils du quotidien — WhatsApp, e-mail, tableurs, agendas et CRM.',
    },
    {
      q: 'J’ai déjà un site. C’est un problème ?',
      a: 'Non. Nous pouvons améliorer l’existant, créer un site neuf ou réaliser simplement une landing page pour une campagne.',
    },
    {
      q: 'Que se passe-t-il après l’envoi du formulaire ?',
      a: 'Nous vous contactons pour comprendre votre activité et convenir d’un diagnostic gratuit. Sans engagement.',
    },
  ],
  form: {
    nameLabel: 'Nom et entreprise',
    namePlaceholder: 'Ex. : Ana Martins — Garage Martins',
    methodLabel: 'Comment préférez-vous être contacté ?',
    phone: 'Téléphone',
    email: 'E-mail',
    phonePlaceholder: 'Ex. : 06 12 34 56 78',
    emailPlaceholder: 'Ex. : ana@entreprise.fr',
    phoneSr: 'Téléphone ou WhatsApp',
    emailSr: 'E-mail',
    error: 'Impossible d’envoyer le formulaire. Réessayez ou écrivez à geral@pontofinal.site.',
    sending: 'Envoi…',
  },
  contactForm: {
    legend: 'De quoi avez-vous besoin ?',
    svcAutomations: 'Automatisations IA',
    svcAgent: 'Agents IA',
    svcSite: 'Site',
    svcLanding: 'Landing page',
    svcUnsure: 'Je ne sais pas encore',
    descLabel: 'Qu’est-ce qui vous prend le plus de temps ?',
    descPlaceholder:
      'Ex. : je réponds aux mêmes questions par WhatsApp toute la journée et je recopie les données dans Excel à la main.',
    submit: 'Demander un diagnostic gratuit',
    successTitle: 'Nous avons bien reçu votre demande.',
    successText: 'Nous vous contactons dès que possible. Merci !',
    reset: 'Envoyer une autre demande',
  },
  agentDemo: {
    statusNew: 'Nouvelle demande',
    statusWorking: 'En cours',
    statusDone: 'Terminé',
    agentWorking: 'Agent au travail',
  },
  agentForm: {
    chosen: 'Agent choisi',
    selectLabel: 'Quel agent vous intéresse ?',
    generalOption: 'Je ne sais pas encore — je veux une évaluation générale',
    descLabel: 'Comment fonctionne ce processus aujourd’hui ?',
    descPlaceholder:
      'Ex. : je reçois les factures par e-mail, je les saisis à la main dans l’ERP et je perds des heures à la clôture du mois.',
    submitFixed: 'Demander une évaluation pour mon entreprise',
    submitGeneric: 'Demander une évaluation gratuite',
    successTitle: 'Nous avons bien reçu votre demande.',
    successAgent:
      'Nous allons analyser votre processus et vous dire si cet agent est le bon pour votre entreprise. Nous vous contactons dès que possible.',
    successGeneric:
      'Nous allons analyser votre cas et vous dire quel est l’agent adapté à votre entreprise. Nous vous contactons dès que possible.',
    close: 'Fermer',
    reset: 'Envoyer une autre demande',
  },
  agents: {
    kicker: 'Catalogue d’agents IA',
    h1a: 'Votre activité',
    h1b: 'a désormais',
    h1c: 'son <em>agent</em>.',
    sub: '{n} agents pour les problèmes pénibles qui se répètent tous les jours dans chaque secteur. Trouvez le vôtre, regardez l’exemple et demandez une évaluation pour votre entreprise.',
    ctaExplore: 'Explorer le catalogue',
    ctaHow: 'Comment ça marche',
    note: 'Pas de tarifs tout faits : nous regardons d’abord votre cas, puis nous vous disons combien ça coûte.',
    badge: 'AGENTS · CATALOGUE · IA ·',
    finder: {
      live: 'Recherche du bon agent',
      aria: 'Recherche dans le catalogue : « {q} » trouve {agent}.',
      scanning: 'Analyse de {n} agents',
      found: 'Trouvé',
      footLeft: '{n} agents · recherche par secteur ou par problème',
      footRight: 'Ex. : « devis »',
      queries: ['garage', 'factures', 'rendez-vous', 'réservations'],
    },
    catalogTitle: 'Trouvez votre <em>agent</em>.',
    catalogLead:
      'Cherchez par secteur ou par problème. Par exemple\u00A0: « factures », « rendez-vous » ou « devis ».',
    searchLabel: 'Rechercher des agents par secteur ou par problème',
    searchPlaceholder: 'Recherchez par secteur ou problème. Ex.\u00A0: factures, rendez-vous, devis',
    searchPlaceholderShort: 'Secteur ou problème…',
    searchClear: 'Effacer la recherche',
    filterLabel: 'Filtrer par secteur',
    all: 'Tous',
    units: {
      agentOne: 'agent',
      agentMany: 'agents',
      resultOne: 'résultat',
      resultMany: 'résultats',
    },
    countAll: '{shown} sur {total} agents',
    forQuery: 'pour « {q} »',
    groupKicker: 'Secteur {n}',
    cardLabel: 'Ce que fait l’agent',
    exampleLabel: 'Exemple',
    cardCta: 'Demander une évaluation',
    toolsAria: 'Outils',
    emptyTitle: 'Aucun agent trouvé.',
    emptyFor: 'Aucun agent trouvé pour « {q} ».',
    emptyIn: 'Aucun agent trouvé dans la catégorie {cat}.',
    emptyForIn: 'Aucun agent trouvé dans la catégorie {cat} pour « {q} ».',
    emptyBody:
      'Il se peut que votre problème n’ait pas encore de nom dans le catalogue — mais si c’est du travail répétitif, il y a sans doute moyen de l’automatiser. Racontez-nous votre cas.',
    emptyCta: 'Demander une évaluation',
    emptyClear: 'Effacer la recherche',
    howTitle: 'De la recherche à l’agent au <em>travail</em>.',
    howLead:
      'Quatre étapes simples. Pas de formule toute faite, pas de surprises : l’agent est conçu autour de votre processus.',
    howSteps: [
      {
        title: 'Choisissez l’agent',
        text: 'Cherchez par secteur ou par problème. Regardez l’exemple animé, ce que fait l’agent et avec quels outils il travaille.',
      },
      {
        title: 'Demandez l’évaluation',
        text: 'Racontez-nous comment fonctionne votre processus aujourd’hui. L’évaluation est gratuite et sans engagement.',
      },
      {
        title: 'Nous le concevons pour vous',
        text: 'Nous analysons votre cas et ajustons l’agent : règles, outils, accès et limites.',
      },
      {
        title: 'Il se met au travail',
        text: 'Nous testons avec vous, relions le tout à vos outils et restons à vos côtés pour ajuster ce qu’il faut.',
      },
    ],
    trustKicker: 'Ce qui reste toujours de votre côté',
    trust: [
      {
        title: 'Validation humaine quand il le faut',
        text: 'Paiements, actes juridiques ou données sensibles ne passent qu’avec votre accord.',
      },
      {
        title: 'Il travaille avec ce que vous utilisez déjà',
        text: 'WhatsApp, e-mail, Excel, agenda et votre logiciel de gestion.',
      },
      {
        title: 'Des accès que vous autorisez',
        text: 'L’agent se connecte aux outils de votre entreprise avec les permissions que vous définissez.',
      },
      {
        title: 'Tout ce qu’il fait est consigné',
        text: 'Chaque action est enregistrée pour que vous puissiez voir ce qui s’est passé et corriger si besoin.',
      },
    ],
    evalTitle: 'Dites-nous quel est votre problème. Nous vous disons quel <em>agent</em> il vous faut.',
    evalLead:
      'Remplissez le formulaire. Nous analysons votre processus, vérifions si cet agent est le bon — ou s’il en existe un meilleur — et vous expliquons ce que cela donnerait pour votre entreprise.',
    evalPoints: [
      'Évaluation gratuite et sans engagement',
      'Réponse personnalisée à votre processus',
      'L’agent est ajusté à votre entreprise',
    ],
    evalLocation: 'Leiria, Portugal · au service du monde entier',
    modalKicker: 'Évaluation pour votre entreprise',
    modalClose: 'Fermer',
  },
};

export default fr;
