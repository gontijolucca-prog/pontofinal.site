/**
 * Oberflächen-Wörterbuch — DE (Deutsch, Du-Form).
 *
 * Gleiche Schlüssel, Reihenfolge und Array-Längen wie dict.pt.ts.
 * `<em>…</em>` markiert den kursiven roten Teil (Komponente <Rich>).
 * `{placeholders}` werden von `format()` ersetzt — nie entfernen.
 */
import type { Messages } from './dict.pt';

const de: Messages = {
  meta: {
    homeTitle: 'KI-Automatisierungen für Unternehmen — PontoFinal.site by Lucca | Leiria',
    homeDescription:
      'PontoFinal.site by Lucca — KI-Automatisierungen, KI-Agenten, Websites und Landingpages für Unternehmen in Portugal und in ganz Europa. Wir übernehmen die Routinearbeit. Kostenlose und unverbindliche Analyse.',
    agentsTitle: 'KI-Agenten-Katalog — PontoFinal.site by Lucca',
    agentsDescription:
      'PontoFinal.site by Lucca — KI-Agenten für Buchhaltung, Werkstätten, Praxen, Hotellerie, Versicherungen, Logistik und mehr. Finde den passenden Agenten für dein Unternehmen und fordere eine kostenlose Einschätzung an.',
  },
  common: {
    email: 'geral@pontofinal.site',
    location: 'Leiria, Portugal',
    loading: 'Wird geladen…',
  },
  nav: {
    agents: 'Agenten',
    services: 'Leistungen',
    how: 'So funktioniert’s',
    faq: 'Fragen',
    contact: 'Kontakt',
    cta: 'Kostenlose Analyse',
    homeLabel: 'PontoFinal.site by Lucca — Startseite',
    mainNav: 'Hauptnavigation',
    mobileNav: 'Mobiles Menü',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    language: 'Sprache',
    languageChoose: 'Sprache wählen',
  },
  footer: {
    tagline1: 'KI-Automatisierungen, Agenten, Websites und Landingpages.',
    tagline2: 'Gemacht in Leiria, im Einsatz für die ganze Welt.',
    navTitle: 'Navigation',
    navAgents: 'KI-Agenten',
    contactTitle: 'Kontakt',
    legalTitle: 'Rechtliches',
    terms: 'Allgemeine Geschäftsbedingungen',
    privacy: 'Datenschutzerklärung',
    admin: 'Admin',
    rights: '© 2026 PontoFinal.site by Lucca. Alle Rechte vorbehalten.',
    support: 'Support:',
  },
  pipeline: {
    steps: ['Neue Anfrage über die Website', 'Die KI antwortet und fragt nach', 'Kunde qualifiziert', 'Termin vereinbart'],
    aria: 'Beispiel einer laufenden Automatisierung: Über die Website geht eine Anfrage ein, die KI antwortet, der Kunde wird qualifiziert und der Termin wird vereinbart.',
    live: 'Arbeitet für dich',
    badge: 'AUTOMATISIERUNGEN · AGENTEN · WEBSITES ·',
    m1Who: 'Ana Martins',
    m1From: 'Anfrage über die Website',
    m1Text: '„Hallo! Ich bräuchte einen Kostenvoranschlag für das Streichen einer 3-Zimmer-Wohnung.“',
    aiName: 'KI-Assistent',
    aiStatus: 'Antwortet gerade',
    aiText: '„Klar, Ana! In welcher Gegend liegt die Wohnung und bis wann soll es fertig sein?“',
    qualified: 'Qualifiziert',
    recName: 'Ana Martins',
    recServiceLabel: 'Leistung',
    recService: 'Streichen · 3-Zimmer-Wohnung',
    recZoneLabel: 'Region',
    recZone: 'Leiria',
    recWhenLabel: 'Wann',
    recWhen: 'Diesen Monat',
    eventTitle: 'Besichtigung vereinbart',
    eventWhen: 'Donnerstag · 10:30',
    eventWho: 'Ana Martins · Streichen 3-Zimmer-Wohnung',
  },
  visuals: {
    flow: {
      email: 'E-Mail',
      form: 'Formular',
      whatsapp: 'WhatsApp',
      crm: 'CRM',
      report: 'Bericht',
    },
    chat: ['Habt ihr morgen um 10 Uhr einen Termin frei?', 'Ja, klar! Soll ich ihn für dich reservieren?', 'Ja, bitte.', 'Reserviert. Bis morgen um 10 Uhr!'],
    site: {
      url: 'autohaus-schmidt.de',
      tabs: ['Start', 'Leistungen', 'Kontakt'],
    },
    landing: {
      cta: 'Mehr erfahren',
      done: 'Anfrage gesendet',
    },
  },
  home: {
    h1a: 'Die <em>KI</em>',
    h1b: 'erledigt die',
    h1c: 'lästige Arbeit.',
    sub: 'Wir bauen Automatisierungen, KI-Agenten, Websites und Landingpages — zugeschnitten auf dein Unternehmen. Sie arbeiten 24 Stunden am Tag für dich.',
    cta1: 'Kostenlose Analyse anfragen',
    cta2: 'Leistungen ansehen',
    marquee: ['KI-Automatisierungen', 'KI-Agenten', 'Websites', 'Landingpages', 'Interne Tools'],
    servicesTitle1: 'Von der Routinearbeit',
    servicesTitle2: 'zur Website, die verkauft.',
    servicesLead:
      'Du kannst mit einer Sache anfangen oder alles kombinieren. Jedes Projekt wird auf dein Unternehmen zugeschnitten — keine Pauschalpakete, kein Ballast.',
    cardA: {
      title: 'KI-Automatisierungen',
      desc: 'Wir verbinden die Tools, die du schon nutzt, und überlassen der KI die Routinearbeit: Antworten, Angebote, Berichte und Follow-ups.',
      tags: ['Automatische Antworten', 'Berichte', 'Angebote', 'Follow-ups'],
    },
    cardB: {
      title: 'KI-Agenten',
      desc: 'Assistenten, die auf deiner Website und in WhatsApp antworten, qualifizieren und Termine vereinbaren. Rund um die Uhr, ohne dass jemand warten muss.',
      tags: ['Website', 'WhatsApp', 'Termine'],
      link: 'Zum Agentenkatalog',
    },
    cardC: {
      title: 'Websites für Unternehmen',
      desc: 'Schnelle, schöne Websites, die Vertrauen wecken — und bei Google gefunden werden.',
      tags: ['Design nach Maß', 'Schnell auf dem Handy', 'SEO inklusive'],
    },
    cardD: {
      title: 'Landingpages',
      desc: 'Seiten mit einem einzigen Ziel: aus Klicks Kunden machen. Ideal für Anzeigen, Kampagnen und Produktstarts.',
      tags: ['Kampagnen', 'Anzeigen', 'Produktstarts'],
    },
    alsoBefore: 'Außerdem bauen wir ',
    alsoStrong: 'interne Tools',
    alsoAfter: ' nach Maß: Dashboards, CRMs, Rechner und Generatoren.',
    alsoLink: 'Über mein Projekt sprechen',
    processTitle1: 'Einfach von Anfang',
    processTitle2: 'bis Ende.',
    processLead: 'Vom ersten Kontakt bis zur Automatisierung, die für dich arbeitet. Ohne Umstände, ohne Überraschungen.',
    process: [
      {
        title: 'Kostenlose Analyse',
        text: 'Wir sprechen über dein Unternehmen und finden heraus, wo du Zeit verlierst. Kostenlos und unverbindlich.',
      },
      {
        title: 'Plan und Angebot',
        text: 'Wir entwerfen die passende Lösung für deinen Fall und schicken dir ein Festpreisangebot. Ohne Überraschungen.',
      },
      {
        title: 'Entwicklung und Integration',
        text: 'Wir entwickeln die Lösung, binden sie an deine Tools an und testen mit dir, bis alles rund läuft.',
      },
      {
        title: 'Start und laufende Betreuung',
        text: 'Wir nehmen alles in Betrieb und bleiben an deiner Seite, um nachzujustieren, zu aktualisieren und dir bei Fragen zu helfen.',
      },
    ],
    faqTitle1: 'Häufige',
    faqTitle2: 'Fragen.',
    faqLeadBefore: 'Noch Fragen? Schreib uns an ',
    faqLeadAfter: '.',
    contactTitle: 'Sollen wir die <em>KI</em> für dich arbeiten lassen?',
    contactLead:
      'Erzähl uns, was dir Zeit kostet. Die Analyse ist kostenlos und unverbindlich — wir melden uns so schnell wie möglich.',
    contactPoints: ['Kostenlose Analyse', 'Festpreisangebot, keine Überraschungen', 'Unverbindlich'],
    locationNote: 'Leiria, Portugal · im Einsatz für die ganze Welt',
  },
  compare: {
    title1: 'Früher hast du Stunden verloren.',
    title2: 'Jetzt läuft es automatisch.',
    groupLabel: 'Vergleich: vor und nach der Automatisierung',
    before: 'Vorher',
    after: 'Nachher',
    beforeItems: [
      'Du beantwortest den ganzen Tag dieselben Fragen.',
      'Du kopierst Daten zwischen E-Mail, Excel und CRM hin und her.',
      'Anfragen warten stundenlang auf eine Antwort.',
      'Berichte und Angebote kosten einen ganzen Nachmittag.',
    ],
    afterItems: [
      'Die KI antwortet in Sekunden — rund um die Uhr.',
      'Die Daten landen von selbst dort, wo sie hingehören.',
      'Jede Anfrage wird sofort beantwortet und weitergeleitet.',
      'Berichte und Angebote sind fertig, ohne dass du einen Finger rührst.',
    ],
  },
  faq: [
    {
      q: 'Was kostet es, mein Unternehmen zu automatisieren?',
      a: 'Das hängt davon ab, was du brauchst. Die Analyse ist kostenlos: Wir prüfen deinen Fall und schicken dir ein Festpreisangebot, ohne Überraschungen.',
    },
    {
      q: 'Wie lange dauert es, bis alles fertig ist?',
      a: 'Nach der Analyse bekommst du einen konkreten Zeitrahmen. Die meisten Projekte laufen schon nach wenigen Wochen.',
    },
    {
      q: 'Muss ich programmieren können?',
      a: 'Nein. Wir kümmern uns um alles: Wir entwerfen, entwickeln, binden alles an die Tools an, die du schon nutzt, und bleiben für den Support an deiner Seite.',
    },
    {
      q: 'Funktioniert es mit den Tools, die ich schon nutze?',
      a: 'Ja. Wir verbinden die Automatisierungen mit deinen Alltagstools — WhatsApp, E-Mail, Tabellen, Kalender und CRMs.',
    },
    {
      q: 'Ich habe schon eine Website. Ist das ein Problem?',
      a: 'Nein. Wir können das Bestehende verbessern, eine neue Website bauen oder nur eine Landingpage für eine Kampagne erstellen.',
    },
    {
      q: 'Was passiert, nachdem ich das Formular abgeschickt habe?',
      a: 'Wir melden uns, um dein Unternehmen kennenzulernen, und vereinbaren die kostenlose Analyse. Unverbindlich.',
    },
  ],
  form: {
    nameLabel: 'Name und Unternehmen',
    namePlaceholder: 'z. B. Ana Martins — Werkstatt Martins',
    methodLabel: 'Wie möchtest du kontaktiert werden?',
    phone: 'Telefon',
    email: 'E-Mail',
    phonePlaceholder: 'z. B. 0171 2345678',
    emailPlaceholder: 'z. B. ana@unternehmen.de',
    phoneSr: 'Telefon oder WhatsApp',
    emailSr: 'E-Mail',
    error: 'Das Formular konnte nicht gesendet werden. Versuche es erneut oder schreib an geral@pontofinal.site.',
    sending: 'Wird gesendet…',
  },
  contactForm: {
    legend: 'Was brauchst du?',
    svcAutomations: 'KI-Automatisierungen',
    svcAgent: 'KI-Agenten',
    svcSite: 'Website',
    svcLanding: 'Landingpage',
    svcUnsure: 'Weiß ich noch nicht',
    descLabel: 'Was kostet dich am meisten Zeit?',
    descPlaceholder:
      'z. B. Ich beantworte den ganzen Tag dieselben Fragen per WhatsApp und tippe die Daten von Hand in Excel.',
    submit: 'Kostenlose Analyse anfragen',
    successTitle: 'Wir haben deine Anfrage erhalten.',
    successText: 'Wir melden uns so schnell wie möglich. Danke!',
    reset: 'Weitere Anfrage senden',
  },
  agentDemo: {
    statusNew: 'Neue Anfrage',
    statusWorking: 'In Bearbeitung',
    statusDone: 'Erledigt',
    agentWorking: 'Agent arbeitet',
  },
  agentForm: {
    chosen: 'Gewählter Agent',
    selectLabel: 'Welcher Agent interessiert dich?',
    generalOption: 'Weiß ich noch nicht — ich möchte eine allgemeine Einschätzung',
    descLabel: 'Wie läuft dieser Prozess heute bei euch ab?',
    descPlaceholder:
      'z. B. Ich bekomme die Rechnungen per E-Mail, buche sie von Hand im ERP und verliere beim Monatsabschluss Stunden.',
    submitFixed: 'Einschätzung für mein Unternehmen anfragen',
    submitGeneric: 'Kostenlose Einschätzung anfragen',
    successTitle: 'Wir haben deine Anfrage erhalten.',
    successAgent:
      'Wir prüfen deinen Prozess und sagen dir, ob dieser Agent der richtige für dein Unternehmen ist. Wir melden uns so schnell wie möglich.',
    successGeneric:
      'Wir prüfen deinen Fall und sagen dir, welcher Agent der richtige für dein Unternehmen ist. Wir melden uns so schnell wie möglich.',
    close: 'Schließen',
    reset: 'Weitere Anfrage senden',
  },
  agents: {
    kicker: 'KI-Agenten-Katalog',
    h1a: 'Jedes Problem',
    h1b: 'hat seinen',
    h1c: '<em>Agenten</em>.',
    sub: '{n} Agenten für die lästigen Probleme, die sich in jeder Branche täglich wiederholen. Finde deinen, sieh dir das Beispiel an und fordere eine Einschätzung für dein Unternehmen an.',
    ctaExplore: 'Katalog entdecken',
    ctaHow: 'So funktioniert’s',
    note: 'Keine Listenpreise: Erst schauen wir uns deinen Fall an, dann sagen wir dir, was es kostet.',
    badge: 'AGENTEN · KATALOG · KI ·',
    finder: {
      live: 'Auf der Suche nach dem richtigen Agenten',
      aria: 'Katalogsuche: „{q}“ findet {agent}.',
      scanning: '{n} Agenten werden geprüft',
      found: 'Gefunden',
      footLeft: '{n} Agenten · Suche nach Branche oder Problem',
      footRight: 'z. B. „Angebote“',
      queries: ['Werkstatt', 'Rechnungen', 'Termine', 'Reservierungen'],
    },
    catalogTitle: 'Finde deinen <em>Agenten</em>.',
    catalogLead:
      'Suche nach Branche oder Problem. Zum Beispiel: „Rechnungen“, „Termine“ oder „Angebote“.',
    searchLabel: 'Agenten nach Branche oder Problem suchen',
    searchPlaceholder: 'Suche nach Branche oder Problem. Z. B. Rechnungen, Termine, Angebote',
    searchPlaceholderShort: 'Branche oder Problem suchen…',
    searchClear: 'Suche löschen',
    filterLabel: 'Nach Branche filtern',
    all: 'Alle',
    units: {
      agentOne: 'Agent',
      agentMany: 'Agenten',
      resultOne: 'Ergebnis',
      resultMany: 'Ergebnisse',
    },
    countAll: '{shown} von {total} Agenten',
    forQuery: 'für „{q}“',
    groupKicker: 'Branche {n}',
    cardLabel: 'Das macht der Agent',
    exampleLabel: 'Beispiel',
    cardCta: 'Einschätzung anfragen',
    toolsAria: 'Tools',
    emptyTitle: 'Kein Agent gefunden.',
    emptyFor: 'Kein Agent gefunden für „{q}“.',
    emptyIn: 'Kein Agent gefunden in {cat}.',
    emptyForIn: 'Kein Agent gefunden in {cat} für „{q}“.',
    emptyBody:
      'Vielleicht hat dein Problem im Katalog noch keinen Namen — aber wenn es Routinearbeit ist, lässt es sich wahrscheinlich automatisieren. Erzähl uns von deinem Fall.',
    emptyCta: 'Einschätzung anfragen',
    emptyClear: 'Suche löschen',
    howTitle: 'Von der Suche zum Agenten, der <em>arbeitet</em>.',
    howLead:
      'Vier einfache Schritte. Keine starren Pakete, keine Überraschungen: Der Agent wird rund um deinen Prozess gebaut.',
    howSteps: [
      {
        title: 'Agent auswählen',
        text: 'Suche nach deiner Branche oder deinem Problem. Sieh dir das animierte Beispiel an und entdecke, was der Agent macht und mit welchen Tools er arbeitet.',
      },
      {
        title: 'Einschätzung anfragen',
        text: 'Erzähl uns, wie dein Prozess heute abläuft. Die Einschätzung ist kostenlos und unverbindlich.',
      },
      {
        title: 'Wir entwerfen ihn für dich',
        text: 'Wir prüfen deinen Fall und stimmen den Agenten ab: Regeln, Tools, Zugänge und Grenzen.',
      },
      {
        title: 'Er läuft für dich',
        text: 'Wir testen mit dir, binden alles an deine Tools an und bleiben an deiner Seite, um nachzujustieren, was nötig ist.',
      },
    ],
    trustKicker: 'Was immer auf deiner Seite bleibt',
    trust: [
      {
        title: 'Menschliche Freigabe, wo sie nötig ist',
        text: 'Zahlungen, rechtlich relevante Sendungen oder sensible Daten laufen nur mit deinem OK weiter.',
      },
      {
        title: 'Arbeitet mit dem, was du schon nutzt',
        text: 'WhatsApp, E-Mail, Excel, Kalender und deine Branchensoftware.',
      },
      {
        title: 'Zugänge, die du freigibst',
        text: 'Der Agent verbindet sich mit den Tools deines Unternehmens — mit den Berechtigungen, die du festlegst.',
      },
      {
        title: 'Alles wird protokolliert',
        text: 'Jede Aktion wird festgehalten, damit du nachvollziehen kannst, was passiert ist, und korrigieren kannst.',
      },
    ],
    evalTitle: 'Nenn uns dein Problem. Wir sagen dir, welcher <em>Agent</em> passt.',
    evalLead:
      'Fülle das Formular aus. Wir prüfen deinen Prozess, bestätigen, ob dieser Agent der richtige ist — oder ob ein anderer besser passt — und sagen dir, wie es für dein Unternehmen aussieht.',
    evalPoints: [
      'Kostenlose und unverbindliche Einschätzung',
      'Individuelle Antwort auf deinen Prozess',
      'Der Agent wird auf dein Unternehmen abgestimmt',
    ],
    evalLocation: 'Leiria, Portugal · im Einsatz für die ganze Welt',
    modalKicker: 'Einschätzung für dein Unternehmen',
    modalClose: 'Schließen',
  },
};

export default de;
