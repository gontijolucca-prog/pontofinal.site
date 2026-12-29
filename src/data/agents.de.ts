/**
 * Agentenkatalog — PontoFinal.site (Deutsch, Du-Form).
 *
 * Jeder Agent ist ein Beispiel für Arbeit, die ein KI-Agent für ein
 * Unternehmen übernehmen kann. Die Beschreibungen sind illustrativ und
 * keine Ergebnisversprechen. Keine Preise: Die Einschätzung erfolgt
 * von Fall zu Fall.
 */
import type { Agent, AgentCategory } from './agents';

export const CATEGORIES: AgentCategory[] = [
  { id: 'contabilidade', name: 'Buchhaltung', who: 'Steuerkanzleien, Steuerberater:innen und Buchhaltungsbüros.' },
  { id: 'oficinas', name: 'Autowerkstätten', who: 'Werkstätten, Karosseriebetriebe, Prüfstellen und Autohäuser.' },
  { id: 'clinicas', name: 'Praxen und Gesundheit', who: 'Praxen, Gesundheitszentren, Physiotherapie und Zahnarztpraxen.' },
  { id: 'imobiliarias', name: 'Immobilien', who: 'Maklerbüros, freiberufliche Makler:innen und Immobilienfirmen.' },
  { id: 'restaurantes', name: 'Restaurants', who: 'Restaurants, Cafés, Bars und Eventlocations.' },
  { id: 'retalho', name: 'Handel und E-Commerce', who: 'Ladengeschäfte, Onlineshops und Produktmarken.' },
  { id: 'advogados', name: 'Rechtsanwälte', who: 'Anwaltskanzleien, Rechtsanwält:innen und Rechtsbeistände.' },
  { id: 'ginasios', name: 'Fitnessstudios', who: 'Fitnessstudios, Kursstudios, Personal Trainer:innen und Crossfit-Boxen.' },
  { id: 'construcao', name: 'Bau und Handwerk', who: 'Bauunternehmen, Handwerksbetriebe, Architektur- und Planungsbüros.' },
  { id: 'marketing', name: 'Marketing und Web', who: 'Agenturen, Freelancer:innen und Marketingberater:innen.' },
  { id: 'logistica', name: 'Logistik', who: 'Transportunternehmen, Speditionen und Distributoren.' },
  { id: 'farmacias', name: 'Apotheken', who: 'Vor-Ort-Apotheken und Drogerien.' },
  { id: 'hotelaria', name: 'Hotellerie und Tourismus', who: 'Hotels, Ferienwohnungen, Pensionen, Hostels und Erlebnisanbieter.' },
  { id: 'seguros', name: 'Versicherungen', who: 'Versicherungsmakler:innen, Agenturen und Vermittler:innen.' },
  { id: 'recrutamento', name: 'Recruiting und HR', who: 'Personalagenturen, HR-Beratungen und Recruiting-Teams.' },
  { id: 'distribuicao', name: 'Großhandel und Distribution', who: 'Großhändler, Distributoren und Wiederverkäufer.' },
  { id: 'educacao', name: 'Bildung und Weiterbildung', who: 'Schulen, Weiterbildungszentren, Nachhilfelehrer:innen und Fahrschulen.' },
];

export const AGENTS: Agent[] = [
  /* ============================== BUCHHALTUNG ============================== */
  {
    id: 'lancador-faturas',
    category: 'contabilidade',
    name: 'Belegbuchhalter',
    pain: 'Hunderte Lieferantenrechnungen, die jeden Monat gelesen, zugeordnet und einzeln gebucht werden müssen.',
    does: [
      'Liest Rechnungen und Belege, die per E-Mail oder WhatsApp eingehen.',
      'Extrahiert Steuernummer, Datum und Umsatzsteuer und ordnet jedes Dokument der richtigen Kategorie zu.',
      'Bucht im ERP und legt unklare Fälle in einer Liste zur Prüfung ab.',
    ],
    example:
      'Ein Paket mit 40 Rechnungen landet im E-Mail-Postfach der Kanzlei. Der Agent bucht die 37 eindeutigen und stellt die 3 unklaren Rechnungen zur Freigabe bereit — ein Klick genügt.',
    tools: ['E-Mail', 'WhatsApp', 'ERP', 'PDF'],
    keywords: 'rechnungen belege lieferanten umsatzsteuer ust vorsteuer buchungen erp buchhaltung steuerberater steuerkanzlei belegbuchhaltung',
    demo: {
      kind: 'mail',
      channel: 'E-Mail',
      from: 'Lieferant · März-Paket',
      in: 'Die März-Rechnungen sind angehängt. Gute Arbeit!',
      file: '40 Rechnungen · PDF',
      steps: ['Liest und extrahiert die Daten', 'Ordnet die Konten zu', 'Bucht im ERP'],
      out: { title: '37 Rechnungen gebucht', detail: '3 unklare Rechnungen warten auf Prüfung', pill: 'Erledigt', icon: 'doc' },
    },
  },
  {
    id: 'perseguidor-documentos',
    category: 'contabilidade',
    name: 'Belegjäger',
    pain: 'Hinter Kunden herlaufen, weil Rechnungen und Unterlagen fehlen — immer dieselben Nachfragen, immer von Hand.',
    does: [
      'Prüft, wer die Unterlagen für den Monat noch nicht geschickt hat.',
      'Schickt eine klare Nachricht per E-Mail oder WhatsApp mit der Liste dessen, was fehlt.',
      'Erinnert nach zwei Tagen und meldet sich bei dir, sobald alles vollständig ist.',
    ],
    example:
      'Frau Berger hat drei Rechnungen nicht geschickt. Sie bekommt die Liste, bekommt die Erinnerung, und du bekommst Bescheid, sobald die Unterlagen vollständig sind.',
    tools: ['E-Mail', 'WhatsApp', 'Excel', 'ERP'],
    keywords: 'fehlende belege unterlagen kunden rechnungen erinnerung mahnung unterlagencheck monatsabschluss steuerberater steuerkanzlei',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Frau Berger · Mandantin',
      in: 'Guten Tag, was fehlt denn noch?',
      steps: ['Prüft, was fehlt', 'Schickt die richtige Liste', 'Meldet sich, sobald es da ist'],
      out: { title: 'Unterlagen komplett', detail: '3 von 3 Belegen erhalten', pill: 'Erledigt', icon: 'check' },
    },
  },
  {
    id: 'conciliador-extratos',
    category: 'contabilidade',
    name: 'Kontenabgleich',
    pain: 'Monatsende heißt: Kontoauszug und Buchungen Zeile für Zeile in Excel abgleichen.',
    does: [
      'Liest den Kontoauszug als PDF oder Excel-Datei.',
      'Gleicht jede Buchung mit den Rechnungen und Buchungen im ERP ab.',
      'Zeigt die Abweichungen und schlägt die passende Buchung vor.',
    ],
    example:
      'Der Kontoauszug mit 214 Zeilen wird in Minuten mit dem ERP abgeglichen. Übrig bleiben 4 Abweichungen, die du prüfen musst — mehr nicht.',
    tools: ['PDF', 'Excel', 'ERP', 'Bank'],
    keywords: 'kontoauszug bankabgleich kontenabgleich bank buchungen erp monatsabschluss abstimmung finanzen buchhaltung',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Bank · Auszug Februar',
      in: 'kontoauszug_februar.xlsx',
      file: '214 Buchungen',
      steps: ['Liest den Auszug', 'Gleicht mit dem ERP ab', 'Markiert die Abweichungen'],
      out: { title: 'Kontoauszug abgeglichen', detail: '210 Zeilen stimmen · 4 Abweichungen zur Prüfung', pill: 'Erledigt', icon: 'check' },
    },
  },

  /* ============================= AUTOWERKSTÄTTEN ============================= */
  {
    id: 'orcamentista-oficina',
    category: 'oficinas',
    name: 'Reparatur-Kalkulator',
    pain: 'Kostenvoranschläge, die einen ganzen Nachmittag kosten: Teile suchen, Preise prüfen und alles aufschreiben.',
    does: [
      'Nimmt die Anfrage mit Kennzeichen, Modell und Fotos des Schadens entgegen.',
      'Bestimmt Reparatur, nötige Teile und Arbeitszeit.',
      'Erstellt den Kostenvoranschlag und schickt ihn zur Freigabe.',
    ],
    example:
      'Um 22 Uhr fragt ein Kunde, was der Kupplungswechsel bei seinem Golf kostet. Um 8 Uhr morgens liegt der Kostenvoranschlag versandfertig bereit.',
    tools: ['WhatsApp', 'E-Mail', 'Teilekatalog', 'PDF'],
    keywords: 'kostenvoranschlag angebot reparatur ersatzteile kfz werkstatt autohaus auto kupplung kalkulation',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Herr Kaiser · Kunde',
      in: 'Was kostet der Kupplungswechsel bei einem Golf 1.6 TDI?',
      steps: ['Erkennt das Modell', 'Sucht Teile und Arbeitszeit', 'Erstellt den Kostenvoranschlag'],
      out: { title: 'Kostenvoranschlag fertig', detail: 'Kupplung · Teile und Arbeitszeit', pill: 'Versendet', icon: 'doc' },
    },
  },
  {
    id: 'avisador-revisoes',
    category: 'oficinas',
    name: 'Service-Erinnerer',
    pain: 'Kunden vergessen Wartung und Hauptuntersuchung — und die Werkstatt verliert den Auftrag.',
    does: [
      'Vergleicht die Servicehistorie mit den Fristen für Wartung und HU/AU.',
      'Erinnert den Kunden per WhatsApp an den richtigen Termin.',
      'Schlägt Zeitfenster vor, bestätigt den Termin und erinnert am Vortag.',
    ],
    example:
      'Der Wagen von Herrn Weber ist seit der letzten Inspektion 15.000 km gefahren. Er bekommt eine WhatsApp, wählt Donnerstag um 9 Uhr und der Termin landet im Kalender.',
    tools: ['WhatsApp', 'SMS', 'Kalender', 'Excel'],
    keywords: 'wartung inspektion hu au hauptuntersuchung tüv service termine erinnerungen werkstatt autohaus kfz',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Werkstatt',
      in: 'Herr Weber, die Inspektion Ihres Wagens ist fällig. Möchten Sie einen Termin?',
      steps: ['Prüft die Historie', 'Schlägt freie Tage vor', 'Vereinbart und erinnert'],
      out: { title: 'Inspektion gebucht', detail: 'Donnerstag · 09:00', pill: 'Bestätigt', icon: 'calendar' },
    },
  },
  {
    id: 'seguidor-orcamentos',
    category: 'oficinas',
    name: 'Angebots-Nachfasser',
    pain: 'Kostenvoranschläge, die rausgehen und unbeantwortet in der Schublade verstauben.',
    does: [
      'Findet heraus, wer einen Kostenvoranschlag bekommen hat und nicht geantwortet hat.',
      'Schickt eine kurze Nachricht und fragt, ob der Kunde weitermachen möchte.',
      'Hält die Antwort fest und meldet dir nur die Fälle, bei denen ein Gespräch nötig ist.',
    ],
    example:
      'Von den 14 Kostenvoranschlägen der Woche lagen 9 ohne Antwort. Der Agent hat alle angeschrieben und zwei Reparaturen für Montag eingebucht.',
    tools: ['WhatsApp', 'E-Mail', 'CRM'],
    keywords: 'kostenvoranschläge angebote follow-up nachfassen nachverfolgung kunden antwort werkstatt autohaus',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Werkstatt',
      in: 'Guten Tag, Frau Lehmann. Haben Sie noch Fragen zum Kostenvoranschlag?',
      steps: ['Listet offene Kostenvoranschläge', 'Fragt nach, ohne zu drängen', 'Bucht alle ein, die weitermachen'],
      out: { title: '2 Reparaturen gebucht', detail: '9 Kostenvoranschläge nachverfolgt', pill: 'Erledigt', icon: 'calendar' },
    },
  },

  /* ========================== PRAXEN UND GESUNDHEIT ========================== */
  {
    id: 'recepcionista-clinica',
    category: 'clinicas',
    name: '24-Stunden-Rezeption',
    pain: 'Das Telefon klingelt, während du in der Sprechstunde bist. Am Ende des Tages türmen sich verpasste Anrufe und offene Termine.',
    does: [
      'Beantwortet WhatsApp, Anrufe und Nachrichten über die Website.',
      'Klärt Fragen zu Sprechzeiten und zur Vorbereitung auf den Termin.',
      'Vereinbart, verschiebt und storniert Termine in deinem Kalender.',
    ],
    example:
      'Um 21 Uhr fragt eine Patientin, ob sie alle Befunde mitbringen soll. Der Agent antwortet, erklärt es und bucht den Termin für Dienstag um 10:30 Uhr.',
    tools: ['WhatsApp', 'Telefon', 'Kalender', 'Website'],
    keywords: 'termine sprechstunde praxis zahnarzt arzt physiotherapie empfang telefon kalender praxisorganisation',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Marta · Patientin',
      in: 'Guten Abend, bekomme ich diese Woche noch einen Termin?',
      steps: ['Prüft den Kalender', 'Schlägt Zeiten vor', 'Bestätigt den Termin'],
      out: { title: 'Termin gebucht', detail: 'Dienstag · 10:30', pill: 'Bestätigt', icon: 'calendar' },
    },
  },
  {
    id: 'cacador-faltas',
    category: 'clinicas',
    name: 'No-Show-Jäger',
    pain: 'Patienten, die ihren Termin verstreichen lassen und die Lücke leer zurücklassen — oft ohne Absage.',
    does: [
      'Bestätigt jeden Termin 48 Stunden vorher.',
      'Sagt bei Absagen allen Bescheid, die auf der Warteliste stehen.',
      'Füllt die Lücke und aktualisiert den Kalender.',
    ],
    example:
      'Der 15-Uhr-Termin ist abgesagt worden. Der Agent informiert drei Personen auf der Warteliste; die erste antwortet in zwei Minuten und bekommt den Platz.',
    tools: ['WhatsApp', 'SMS', 'Kalender'],
    keywords: 'no-show ausfälle termine absagen warteliste bestätigungen praxis kalender nichterscheinen',
    demo: {
      kind: 'chat',
      channel: 'SMS',
      from: 'Kalender · Absage',
      in: 'Der Termin um 15:00 wurde abgesagt. 3 Personen stehen auf der Warteliste.',
      steps: ['Prüft den freien Platz', 'Informiert die Warteliste', 'Bucht die erste Antwort'],
      out: { title: 'Lücke gefüllt', detail: '15:00 · Antwort in 2 Minuten', pill: 'Gelöst', icon: 'calendar' },
    },
  },
  {
    id: 'recuperador-pacientes',
    category: 'clinicas',
    name: 'Patienten-Rückgewinnung',
    pain: 'Patienten, die nicht mehr kommen und an die sich niemand mehr erinnert.',
    does: [
      'Findet heraus, wer seit mehr als sechs Monaten nicht mehr da war.',
      'Schickt eine persönliche Nachricht zum Kontrolltermin.',
      'Bucht alle, die antworten, und gibt dir die Liste der Zurückgewonnenen.',
    ],
    example:
      '120 Patienten hatten seit über einem Jahr keinen Termin mehr. Der Agent hat alle im Namen der Praxis angeschrieben und die ersten Kontrolltermine gebucht.',
    tools: ['WhatsApp', 'E-Mail', 'Kalender'],
    keywords: 'patienten inaktiv kontrolltermin nachsorge vorsorge rückgewinnung praxis gesundheit',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Praxis',
      in: 'Guten Tag, Herr Brandt. Möchten Sie einen Kontrolltermin vereinbaren?',
      steps: ['Findet Langzeit-Ausbleiber', 'Schreibt persönlich an', 'Bucht alle, die antworten'],
      out: { title: 'Kontrolltermin gebucht', detail: 'Mittwoch · 11:00', pill: 'Gebucht', icon: 'calendar' },
    },
  },

  /* =============================== IMMOBILIEN =============================== */
  {
    id: 'qualificador-leads',
    category: 'imobiliarias',
    name: 'Lead-Qualifizierer',
    pain: 'Anzeigen mit Dutzenden Anfragen pro Tag und Makler:innen, die denen hinterherlaufen, die kein Interesse haben.',
    does: [
      'Antwortet in Sekunden auf jede Anfrage von Portalen und Social Media.',
      'Fragt das Wichtigste ab: Lage, Budget, Zeitrahmen und Finanzierung.',
      'Bucht die Besichtigung mit der richtigen Ansprechperson und schickt das ausgefüllte Profil mit.',
    ],
    example:
      'Um 23 Uhr fragt Herr Paul nach der 3-Zimmer-Wohnung aus der Anzeige. Er bekommt sofort eine Antwort, bestätigt die vorab genehmigte Finanzierung und hat am Samstag einen Besichtigungstermin.',
    tools: ['Portale', 'WhatsApp', 'E-Mail', 'Kalender'],
    keywords: 'leads immobilien anzeigen besichtigungen qualifizierung käufer miete portale makler interessenten',
    demo: {
      kind: 'chat',
      channel: 'Website',
      from: 'Herr Paul · Anzeige 3-Zimmer-Wohnung',
      in: 'Guten Abend, ist die 3-Zimmer-Wohnung noch verfügbar?',
      steps: ['Antwortet sofort', 'Qualifiziert in 4 Fragen', 'Bucht die Besichtigung'],
      out: { title: 'Besichtigung gebucht', detail: 'Samstag · 11:00 · Maklerin Frau Kraus', pill: 'Qualifiziert', icon: 'calendar' },
    },
  },
  {
    id: 'escritor-anuncios',
    category: 'imobiliarias',
    name: 'Anzeigentexter',
    pain: 'Dasselbe Objekt für fünf Portale aufbereiten, mit Beschreibungen, die immer halbfertig bleiben.',
    does: [
      'Bekommt Fotos, Wohnfläche, Zimmerzahl und Lage des Objekts.',
      'Schreibt Titel und Beschreibung für jedes Portal und die sozialen Netzwerke.',
      'Veröffentlicht auf der Website und liefert alles fertig zum Kopieren oder Einplanen.',
    ],
    example:
      '24 Fotos einer 4-Zimmer-Wohnung in Marinha Grande kommen an. In wenigen Minuten gibt es Text für das Portal, einen Instagram-Post und einen E-Mail-Text.',
    tools: ['Fotos', 'Portale', 'Instagram', 'Website'],
    keywords: 'anzeigen immobilien exposé beschreibungen fotos portale soziale medien immobilienmarketing',
    demo: {
      kind: 'form',
      channel: 'Website · Objekt',
      from: '4-Zimmer-Wohnung · Marinha Grande',
      in: '24 Fotos · 112 m² · 4 Zimmer · Garage',
      steps: ['Liest Daten und Fotos', 'Schreibt für jeden Kanal', 'Veröffentlicht und plant'],
      out: { title: 'Anzeige veröffentlicht', detail: 'Portal · Instagram · Website', pill: 'Fertig', icon: 'doc' },
    },
  },
  {
    id: 'documentos-escritura',
    category: 'imobiliarias',
    name: 'Unterlagen-Sammler',
    pain: 'Für den Notartermin fehlen immer Unterlagen — und du verbringst deine Tage damit, denselben Papierkram einzufordern.',
    does: [
      'Listet auf, welche Unterlagen jeder Seite noch fehlt.',
      'Fordert sie per WhatsApp oder E-Mail an und erklärt, wie man sie bekommt.',
      'Hakt jedes Dokument ab und informiert alle, sobald die Unterlagen vollständig sind.',
    ],
    example:
      'Der Käufer hat Grundbuchauszug und Energieausweis, ihm fehlt noch die Teilungserklärung. Der Agent fragt nach, erklärt, wo man sie bekommt, und meldet sich, sobald sie da ist.',
    tools: ['WhatsApp', 'E-Mail', 'Drive', 'PDF'],
    keywords: 'unterlagen notartermin beurkundung grundbuchauszug teilungserklärung energieausweis kaufvertrag immobilien kauf verkauf',
    demo: {
      kind: 'mail',
      channel: 'E-Mail',
      from: 'Käufer · Herr Vogt',
      in: 'Grundbuchauszug und Energieausweis habe ich geschickt. Was fehlt noch?',
      file: 'grundbuchauszug.pdf',
      steps: ['Prüft die Checkliste', 'Fordert an, was fehlt', 'Legt es im richtigen Ordner ab'],
      out: { title: 'Unterlagen fast komplett', detail: 'Es fehlt nur die Teilungserklärung', pill: 'In Bearbeitung', icon: 'doc' },
    },
  },

  /* ============================== RESTAURANTS =============================== */
  {
    id: 'gestor-reservas',
    category: 'restaurantes',
    name: 'Reservierungsmanager',
    pain: 'Reservierungsanfragen per WhatsApp und Instagram, während der Gastraum voll ist.',
    does: [
      'Beantwortet Reservierungsanfragen rund um die Uhr.',
      'Prüft die Verfügbarkeit und trägt den Tisch in den Kalender ein.',
      'Schickt die Bestätigung mit Uhrzeit und Adresse.',
    ],
    example:
      'Samstagabend um 20 Uhr gehen vier Reservierungsanfragen über Instagram ein. Der Agent bestätigt alle vier, verteilt die Tische und schickt die Bestätigungen.',
    tools: ['WhatsApp', 'Instagram', 'Kalender', 'Tischplan'],
    keywords: 'reservierungen reservierung restaurant tische whatsapp instagram termine gastronomie tischplan',
    demo: {
      kind: 'chat',
      channel: 'Instagram',
      from: 'Ines · Reservierung',
      in: 'Habt ihr heute um 20:30 Uhr einen Tisch für 4 Personen?',
      steps: ['Prüft den Kalender', 'Sucht den freien Tisch', 'Bestätigt die Details'],
      out: { title: 'Tisch bestätigt', detail: 'Heute · 20:30 · 4 Personen', pill: 'Bestätigt', icon: 'calendar' },
    },
  },
  {
    id: 'respostas-avaliacoes',
    category: 'restaurantes',
    name: 'Bewertungsmanager',
    pain: 'Bewertungen auf Google und TripAdvisor ohne Antwort — oder immer derselbe Satz kopiert.',
    does: [
      'Liest jede neue Bewertung und den Ton der Person, die sie geschrieben hat.',
      'Antwortet im Namen des Restaurants, mit der Stimme des Hauses.',
      'Markiert wiederkehrende Probleme und bittet zufriedene Gäste um eine Bewertung.',
    ],
    example:
      'Eine Kritik über die Wartezeit am Freitag wird höflich beantwortet, mit einem konkreten Vorschlag. Der Inhaber bekommt einen Hinweis: „Zum dritten Mal diesen Monat.“',
    tools: ['Google', 'TripAdvisor', 'Instagram'],
    keywords: 'bewertungen reviews google tripadvisor antworten restaurant reputation gastronomie',
    demo: {
      kind: 'review',
      channel: 'Google · Bewertung',
      from: 'Gast · 2 Sterne',
      in: 'Das Essen war super, aber wir haben 40 Minuten auf den Tisch gewartet.',
      steps: ['Liest die Bewertung', 'Schreibt die passende Antwort', 'Erkennt Muster'],
      out: { title: 'Antwort veröffentlicht', detail: 'Im Ton des Hauses, ohne Floskeln', pill: 'Veröffentlicht', icon: 'star' },
    },
  },
  {
    id: 'confirmador-reservas',
    category: 'restaurantes',
    name: 'Reservierungs-Bestätiger',
    pain: 'Leere Tische, weil Gäste reserviert haben und einfach nicht auftauchen.',
    does: [
      'Bestätigt die Reservierung 24 Stunden vorher per WhatsApp.',
      'Erinnert einmal, wenn keine Antwort kommt, und gibt den Tisch wieder frei.',
      'Besetzt den Tisch mit jemandem von der Warteliste.',
    ],
    example:
      'Eine Gruppe von sechs Personen bestätigt bis Mittag nicht. Der Agent gibt den Tisch frei und informiert die nächste Person auf der Liste, die in Minuten zusagt.',
    tools: ['WhatsApp', 'SMS', 'Kalender'],
    keywords: 'reservierungen bestätigung no-show tische warteliste restaurant gastronomie',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Restaurant',
      in: 'Bestätigen Sie Ihre Reservierung für heute um 20 Uhr für 6 Personen?',
      steps: ['Bittet um Bestätigung', 'Gibt frei, wenn keine Antwort kommt', 'Besetzt mit der Warteliste'],
      out: { title: 'Tisch besetzt', detail: '20:00 · Gruppe mit 6 Personen bestätigt', pill: 'Gelöst', icon: 'calendar' },
    },
  },

  /* ========================= HANDEL UND E-COMMERCE ========================== */
  {
    id: 'suporte-encomendas',
    category: 'retalho',
    name: 'Bestell-Support',
    pain: '„Wo bleibt meine Bestellung?“ — dutzendfach am Tag, per E-Mail, WhatsApp und Social Media.',
    does: [
      'Prüft den echten Bestellstatus in deinem System.',
      'Antwortet mit Sendungsnummer und voraussichtlichem Lieferdatum.',
      'Wickelt Umtausch und Rücksendungen ab und meldet dir Verzögerungen.',
    ],
    example:
      'Die Kundin fragt nach Bestellung 4821. Der Agent sieht, dass das Paket beim Versanddienstleister festhängt, erklärt ihr warum und meldet sich, sobald es weitergeht.',
    tools: ['E-Mail', 'WhatsApp', 'Instagram', 'Bestellsystem'],
    keywords: 'bestellungen support kunden sendungsverfolgung rücksendungen umtausch e-commerce onlineshop paket tracking',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Sofia · Kundin',
      in: 'Wo ist meine Bestellung? Sie hätte längst da sein müssen.',
      steps: ['Prüft die Bestellung', 'Sieht den echten Status', 'Antwortet mit Sendungsnummer'],
      out: { title: 'Antwort gesendet', detail: 'Bestellung 4821 · Lieferung morgen', pill: 'Erledigt', icon: 'package' },
    },
  },
  {
    id: 'repositor-catalogo',
    category: 'retalho',
    name: 'Katalog-Manager',
    pain: 'Endlose Lieferantentabellen, um Preise, Bestände und Beschreibungen Produkt für Produkt zu aktualisieren.',
    does: [
      'Nimmt die Lieferantentabelle als Excel- oder PDF-Datei entgegen.',
      'Aktualisiert Preise, Bestand und Beschreibungen im Katalog.',
      'Markiert Ausverkauftes und schlägt vor, was nachbestellt werden sollte.',
    ],
    example:
      'Der Lieferant schickt die neue Tabelle mit 600 Artikeln. Der Katalog ist aktualisiert und die Liste der Fehlbestände liegt fertig bei dir.',
    tools: ['Excel', 'PDF', 'Onlineshop', 'ERP'],
    keywords: 'katalog produkte bestand lagerbestand preise lieferanten tabellen import onlineshop pflege',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Lieferant · Neue Tabelle',
      in: 'preisliste_2027.xlsx',
      file: '600 Artikel',
      steps: ['Liest die Tabelle', 'Vergleicht mit dem Shop', 'Aktualisiert den Katalog'],
      out: { title: '600 Artikel aktualisiert', detail: '12 Fehlbestände markiert', pill: 'Erledigt', icon: 'package' },
    },
  },
  {
    id: 'recuperador-carrinhos',
    category: 'retalho',
    name: 'Warenkorb-Rückgewinnung',
    pain: 'Abgebrochene Warenkörbe, die niemand mehr anschreibt.',
    does: [
      'Erkennt Warenkörbe, die seit mehr als einer Stunde verlassen sind.',
      'Schickt eine hilfreiche Nachricht: Fragen, Versandkosten oder Zahlung.',
      'Holt alle zurück, die antworten, und sagt dir, wie viele Warenkörbe zurückgeholt wurden.',
    ],
    example:
      'Rita hat zwei Sneaker im Warenkorb liegen lassen. Sie bekommt eine Nachricht, ob ihre Größenfrage noch offen ist, und kommt zum Bezahlen zurück.',
    tools: ['Onlineshop', 'E-Mail', 'WhatsApp'],
    keywords: 'warenkorb abgebrochener warenkorb e-commerce rückgewinnung verkauf checkout onlineshop',
    demo: {
      kind: 'mail',
      channel: 'E-Mail',
      from: 'Rita · Abgebrochener Warenkorb',
      in: '2 Artikel warten noch in deinem Warenkorb.',
      steps: ['Erkennt den Warenkorb', 'Fragt, woran es hakt', 'Führt zurück zum Checkout'],
      out: { title: 'Kauf zurückgeholt', detail: 'Checkout fortgesetzt und bezahlt', pill: 'Erledigt', icon: 'package' },
    },
  },

  /* ============================== RECHTSANWÄLTE ============================== */
  {
    id: 'controlador-prazos',
    category: 'advogados',
    name: 'Fristenwächter',
    pain: 'Prozessfristen verstreut zwischen Benachrichtigungen, E-Mails und einer Excel-Tabelle.',
    does: [
      'Liest Benachrichtigungen und E-Mails und extrahiert die Termine und Fristen.',
      'Legt Erinnerungen vor Fristablauf und einen Wochenkalender an.',
      'Bereitet die Liste zum Abhaken vor — entscheidet aber nichts allein.',
    ],
    example:
      'Eine Benachrichtigung zur Klageerwiderung geht ein. Der Agent hält das Datum fest, legt Erinnerungen 10, 5 und 2 Tage vorher an und nimmt die Frist in die Montagsrunde auf.',
    tools: ['E-Mail', 'Akten', 'Kalender', 'Excel'],
    keywords: 'fristen prozessfristen benachrichtigungen akten anwälte kalender gerichtstermine kanzlei fristenkontrolle',
    demo: {
      kind: 'mail',
      channel: 'E-Mail',
      from: 'Benachrichtigung · Verfahren 214/27',
      in: 'Urteilsbenachrichtigung · Gericht Leiria',
      file: 'benachrichtigung.pdf',
      steps: ['Liest die Benachrichtigung', 'Berechnet die Frist', 'Legt Erinnerungen an'],
      out: { title: 'Frist erfasst', detail: 'Hinweise 10, 5 und 2 Tage vorher', pill: 'In Prüfung', icon: 'clock' },
    },
  },
  {
    id: 'triagem-casos',
    category: 'advogados',
    name: 'Erstkontakt-Triage',
    pain: 'Telefon und E-Mail voll mit Anfragen zu allem Möglichen — und Stunden gehen drauf, herauszufinden, was davon ein Fall ist.',
    does: [
      'Beantwortet den Erstkontakt und sammelt die wichtigsten Fakten.',
      'Fragt nach Art des Problems, Frist und Unterlagen.',
      'Leitet an das richtige Rechtsgebiet weiter und vereinbart ein Gespräch mit der entscheidenden Person.',
    ],
    example:
      'Um 23 Uhr geht eine Anfrage wegen einer fristlosen Kündigung ein. Der Agent sammelt die Daten, ordnet sie dem Arbeitsrecht zu und vereinbart ein Gespräch für Montag.',
    tools: ['Website', 'E-Mail', 'Telefon', 'Kalender'],
    keywords: 'neue mandanten erstkontakt triage mandatsaufnahme anwälte termine rechtsgebiet kanzlei arbeitsrecht',
    demo: {
      kind: 'chat',
      channel: 'Website',
      from: 'André · Neue Anfrage',
      in: 'Mir wurde fristlos gekündigt. Habe ich Chancen auf eine Klage?',
      steps: ['Sammelt die Fakten', 'Ordnet das Rechtsgebiet zu', 'Vereinbart den Termin'],
      out: { title: 'Gespräch vereinbart', detail: 'Montag · 15:00 · Arbeitsrecht', pill: 'Sortiert', icon: 'calendar' },
    },
  },

  /* ============================= FITNESSSTUDIOS ============================== */
  {
    id: 'recuperador-socios',
    category: 'ginasios',
    name: 'Mitglieder-Rückgewinnung',
    pain: 'Mitglieder, die weiterzahlen, aber nicht mehr auftauchen — bis sie kündigen.',
    does: [
      'Erkennt, wer seit zwei oder mehr Wochen nicht mehr im Studio war.',
      'Schickt eine persönliche Nachricht und fragt, was sich geändert hat.',
      'Schlägt einen anderen Tarif oder eine andere Zeit vor und bucht den nächsten Besuch.',
    ],
    example:
      'Michael hat seit einem Monat keinen Fuß mehr ins Studio gesetzt. Er bekommt eine einfache Nachricht, erzählt von seinem neuen Job und bucht seine Kurse auf 20 Uhr um.',
    tools: ['WhatsApp', 'SMS', 'Mitgliederverwaltung'],
    keywords: 'mitglieder inaktiv fitnessstudio kündigung bindung kurse rückgewinnung mitgliedschaft',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Fitnessstudio',
      in: 'Hallo Michael! Wir haben dich vermisst. Was hat sich bei dir verändert?',
      steps: ['Findet die Ausbleiber', 'Fragt, was sich geändert hat', 'Schlägt eine neue Zeit vor'],
      out: { title: 'Mitglied zurück', detail: 'Neuer Kurs gebucht · 20:00', pill: 'Zurückgewonnen', icon: 'calendar' },
    },
  },
  {
    id: 'vendedor-experimentais',
    category: 'ginasios',
    name: 'Probetraining-Verkäufer',
    pain: 'Leads von Instagram und der Website, die nach dem Preis fragen und nie zum Probetraining kommen.',
    does: [
      'Antwortet in Sekunden auf Social Media und Website.',
      'Beantwortet Fragen und schlägt Tage für das Probetraining vor.',
      'Bestätigt die Teilnahme und meldet sich erneut, wenn jemand nicht kommt.',
    ],
    example:
      'Eine Instagram-Nachricht fragt nach den Kurszeiten. Der Agent antwortet, schlägt Dienstag um 18 Uhr vor — und am Dienstag steht die Person im Studio.',
    tools: ['Instagram', 'WhatsApp', 'Website', 'Kalender'],
    keywords: 'probetraining leads fitnessstudio instagram whatsapp termine verkauf kurse anmeldung',
    demo: {
      kind: 'chat',
      channel: 'Instagram',
      from: 'Beatrice · Interessentin',
      in: 'Hallo! Welche Kurse habt ihr am späten Nachmittag?',
      steps: ['Antwortet sofort', 'Schlägt das Probetraining vor', 'Bestätigt und erinnert'],
      out: { title: 'Probetraining gebucht', detail: 'Dienstag · 18:00', pill: 'Bestätigt', icon: 'calendar' },
    },
  },

  /* ============================ BAU UND HANDWERK ============================ */
  {
    id: 'orcamentista-obras',
    category: 'construcao',
    name: 'Baukalkulator',
    pain: 'Kostenvoranschläge für Bauvorhaben von Hand erstellt, aus Aufmaßblättern und verstreuten Preisen.',
    does: [
      'Liest Pläne, Aufmaße und deine Preisliste.',
      'Berechnet Mengen je Leistungsbereich und setzt die Kosten an.',
      'Erstellt das Angebot und eine einfache Version für den Kunden.',
    ],
    example:
      'Das Aufmaß für ein Einfamilienhaus kommt als Excel-Datei. Der Agent ordnet die Leistungsbereiche, setzt deine Preise an und liefert das Angebot fertig zum Feintuning.',
    tools: ['Excel', 'Pläne als PDF', 'Kostenliste', 'PDF'],
    keywords: 'kostenvoranschlag bau bauunternehmen aufmaß leistungsverzeichnis baukalkulation handwerksbetriebe architekt',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Architekt · Aufmaß',
      in: 'aufmass_einfamilienhaus.xlsx',
      file: '9 Leistungsbereiche',
      steps: ['Liest das Aufmaß', 'Setzt deine Preise an', 'Erstellt das Angebot'],
      out: { title: 'Angebot erstellt', detail: '9 Leistungsbereiche · Kunde + intern', pill: 'Fertig', icon: 'doc' },
    },
  },
  {
    id: 'relator-obra',
    category: 'construcao',
    name: 'Baustellen-Reporter',
    pain: 'Bautenstände, die in WhatsApp-Chats verloren gehen, und Fotos, von denen niemand weiß, wo sie entstanden sind.',
    does: [
      'Fragt jeden Bauleiter per WhatsApp nach dem Stand auf seiner Baustelle.',
      'Sortiert Fotos und Notizen nach Bauabschnitt.',
      'Erstellt den Wochenbericht als PDF und markiert Verzögerungen.',
    ],
    example:
      'Freitag, 17 Uhr: Die drei Bauleiter haben geantwortet. Um 17:10 Uhr liegt der Wochenbericht mit Fotos und Prozentangaben fertig vor.',
    tools: ['WhatsApp', 'Fotos', 'Excel', 'PDF'],
    keywords: 'baustellenbericht bautagebuch fotos bau bauunternehmen bauleiter handwerksbetriebe wochenbericht',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Bauleiter · Abschnitt A',
      in: 'Heute wurde die Decke fertig und im 1. OG hat das Mauerwerk begonnen.',
      file: '4 Fotos',
      steps: ['Fragt jeden Abschnitt ab', 'Sortiert Fotos und Notizen', 'Erstellt den Bericht'],
      out: { title: 'Wochenbericht fertig', detail: '3 Abschnitte · 14 Fotos · PDF', pill: 'Versendet', icon: 'doc' },
    },
  },

  /* =========================== MARKETING UND WEB ============================ */
  {
    id: 'relator-clientes',
    category: 'marketing',
    name: 'Kunden-Reporter',
    pain: 'Monatliche Reports zu Anzeigen, Analytics und Social Media, die pro Kunde einen ganzen Tag kosten.',
    does: [
      'Sammelt die Zahlen von jeder Plattform und aus deinem CRM.',
      'Schreibt den Bericht in klarer Sprache: Was hat sich verändert und warum.',
      'Exportiert ihn als PDF im Agenturdesign und verschickt ihn an den Kunden.',
    ],
    example:
      'Am Monatsersten bekommen sieben Kunden ihren Monatsbericht mit Ergebnissen, Hinweisen und nächsten Schritten — ohne dass jemand Excel öffnet.',
    tools: ['Google Ads', 'Analytics', 'Meta', 'PDF'],
    keywords: 'berichte kunden agentur marketing ads analytics soziale medien pdf reporting',
    demo: {
      kind: 'sheet',
      channel: 'Plattformen',
      from: 'März · 7 Kunden',
      in: 'Daten aus Ads, Analytics und Social Media sind bereit.',
      steps: ['Sammelt die Zahlen', 'Schreibt die Zusammenfassung', 'Exportiert und versendet'],
      out: { title: '7 Berichte fertig', detail: 'PDF im Agenturdesign', pill: 'Versendet', icon: 'chart' },
    },
  },
  {
    id: 'prospetor-leads',
    category: 'marketing',
    name: 'Lead-Prospektor',
    pain: 'Jeden Tag neue Kunden finden und den Erstkontakt persönlich formulieren, ohne wie ein Roboter zu klingen.',
    does: [
      'Sucht Unternehmen, die zu deinem Wunschkunden passen.',
      'Prüft öffentliche Daten und Signale für Potenzial.',
      'Schreibt einen persönlichen Erstkontakt und legt ihn versandfertig ab.',
    ],
    example:
      'Du hast nach Zahnarztpraxen in Leipzig und Dresden gesucht. Der Agent liefert 22 geprüfte Profile und für jedes einen E-Mail-Entwurf — du gibst frei, bevor etwas rausgeht.',
    tools: ['Web', 'Excel', 'E-Mail', 'CRM'],
    keywords: 'akquise leads neukunden recherche e-mail outreach agentur prospecting',
    demo: {
      kind: 'form',
      channel: 'Recherche',
      from: 'Zahnarztpraxen · Leipzig und Dresden',
      in: 'Suche: Zahnarztpraxen in Leipzig und Dresden',
      steps: ['Filtert nach Kriterien', 'Prüft die Daten', 'Schreibt den Entwurf'],
      out: { title: '22 Profile fertig', detail: 'Mit E-Mail-Entwurf zur Freigabe', pill: 'Fertig', icon: 'check' },
    },
  },

  /* ================================ LOGISTIK ================================= */
  {
    id: 'recolhedor-comprovativos',
    category: 'logistica',
    name: 'Liefernachweis-Sammler',
    pain: 'Fahrern hinterhertelefonieren, weil Ablieferbelege zu spät, schief oder unleserlich ankommen.',
    does: [
      'Fordert den Beleg bei jedem Fahrer per WhatsApp an.',
      'Liest das Foto und prüft, ob es unterschrieben und lesbar ist.',
      'Ordnet es der richtigen Lieferung zu und markiert, was fehlt.',
    ],
    example:
      'Der Tag endet mit 46 Lieferungen. Der Agent hat bereits 41 Belege geprüft und eine Liste mit 5 Fahrern, bei denen er gerade nachfasst.',
    tools: ['WhatsApp', 'Fotos', 'Lieferverwaltung'],
    keywords: 'liefernachweis pod ablieferbeleg fahrer spedition logistik lieferungen belege',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Fahrer · Carlos',
      in: 'Lieferung erledigt, hier ist der Beleg.',
      file: 'Foto des Belegs',
      steps: ['Bei jedem Fahrer nachgefragt', 'Liest und prüft das Foto', 'Ordnet die Lieferung zu'],
      out: { title: '41 von 46 geprüft', detail: '5 noch unterwegs', pill: 'In Bearbeitung', icon: 'truck' },
    },
  },
  {
    id: 'informador-cargas',
    category: 'logistica',
    name: 'Fracht-Tracker',
    pain: 'Kunden und Fahrer am Telefon, die fragen: „Wo bleibt die Ladung?“',
    does: [
      'Prüft den echten Status in deinem Transportmanagementsystem.',
      'Antwortet per WhatsApp oder E-Mail mit Standort und voraussichtlicher Ankunft.',
      'Meldet sich proaktiv, wenn es zu Verzögerungen kommt.',
    ],
    example:
      'Ladung 318 hängt an der Grenze fest. Der Agent informiert die drei betroffenen Kunden, bevor sie anrufen und sich beschweren.',
    tools: ['WhatsApp', 'E-Mail', 'TMS', 'Karte'],
    keywords: 'fracht transporte sendungsverfolgung tracking verzögerungen kunden fahrer logistik lieferungen spedition',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Möbelfabrik Sommer · Kunde',
      in: 'Guten Morgen, ist unsere Ladung schon da?',
      steps: ['Prüft den Status', 'Sieht die Ankunftszeit', 'Antwortet und informiert'],
      out: { title: 'Antwort gesendet', detail: 'Ladung 318 · morgen bis 11 Uhr', pill: 'Erledigt', icon: 'truck' },
    },
  },

  /* ================================ APOTHEKEN ================================ */
  {
    id: 'encomendeiro-stock',
    category: 'farmacias',
    name: 'Bestellmanager',
    pain: 'Lagerlücken und Bestellungen beim Großhandel, die nach Gefühl getätigt werden — Produkt für Produkt.',
    does: [
      'Analysiert Verbrauch, Fehlbestände und Verfalldaten.',
      'Erstellt einen Bestellvorschlag je Großhändler.',
      'Exportiert die Bestellung, damit du sie prüfen und bestätigen kannst.',
    ],
    example:
      'Freitag ist Bestelltag. Der Agent stellt die Liste der Produkte zusammen, die kurz vor dem Ausverkauf stehen, und jener, die sich besser verkaufen als erwartet.',
    tools: ['Apothekensystem', 'Excel', 'Großhandel'],
    keywords: 'lager apotheke bestellungen großhandel fehlbestände verbrauch verfalldaten bestellvorschlag',
    demo: {
      kind: 'sheet',
      channel: 'Apothekensystem',
      from: 'Woche 13 · Verbrauch',
      in: '3 fast ausverkauft · 8 über dem Normalwert',
      steps: ['Analysiert den Verbrauch', 'Prognostiziert Fehlbestände', 'Erstellt die Bestellung'],
      out: { title: 'Bestellvorschlag fertig', detail: '11 Produkte · Liste zur Bestätigung', pill: 'Fertig', icon: 'package' },
    },
  },
  {
    id: 'avisador-receitas',
    category: 'farmacias',
    name: 'Rezept-Erinnerer',
    pain: 'Patienten, die ihre Medikamente absetzen, weil das Rezept abgelaufen ist oder bald abläuft.',
    does: [
      'Markiert Rezepte, die in den nächsten Tagen ablaufen.',
      'Bereitet die Erinnerung vor: Rezept verlängern lassen und in der Apotheke vorbeikommen.',
      'Apotheker:innen bestätigen jede Nachricht, bevor sie rausgeht.',
    ],
    example:
      'Zweihundert Rezepte laufen diesen Monat aus. Der Agent bereitet die Hinweise für alle mit Dauermedikation vor — und die Apotheke prüft jeden einzelnen.',
    tools: ['Apothekensystem', 'SMS', 'WhatsApp'],
    keywords: 'rezepte medikamente apotheke verlängerung erinnerungen chronisch kranke dauermedikation',
    demo: {
      kind: 'form',
      channel: 'System · Prüfung',
      from: 'Apotheke · Prüfung',
      in: '12 Rezepte für Dauermedikation laufen diese Woche aus.',
      steps: ['Erkennt ablaufende Rezepte', 'Bereitet die Hinweise vor', 'Wartet auf die Freigabe'],
      out: { title: 'Hinweise bereit', detail: '12 Patienten · warten auf Bestätigung', pill: 'In Prüfung', icon: 'clock' },
    },
  },

  /* ========================== HOTELLERIE UND TOURISMUS ======================= */
  {
    id: 'concierge-hospedes',
    category: 'hotelaria',
    name: 'Gäste-Concierge',
    pain: 'Vor jedem Aufenthalt dieselben Fragen: Check-in, Parken, Frühstück und was man sich ansehen sollte.',
    does: [
      'Beantwortet Fragen vor und während des Aufenthalts — in der Sprache der Gäste.',
      'Schickt Check-in-Infos, Codes und Empfehlungen zum richtigen Zeitpunkt.',
      'Meldet Sonderwünsche an der Rezeption und hält nach.',
    ],
    example:
      'Ein Paar aus Spanien fragt, ob es einen Parkplatz gibt und wann das Frühstück schließt. Der Agent antwortet auf Spanisch, mit Wegbeschreibung und Karte.',
    tools: ['WhatsApp', 'E-Mail', 'Buchungsplattformen', 'Website'],
    keywords: 'hotel ferienwohnung gäste check-in aufenthalt tourismus rezeption concierge',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Gast · Zimmer 12',
      in: 'Um wie viel Uhr schließt das Frühstück?',
      steps: ['Erkennt die Sprache', 'Prüft die Hausinformationen', 'Antwortet und bietet Hilfe an'],
      out: { title: 'Antwort gesendet', detail: 'Auf Spanisch · mit Zeiten und Karte', pill: 'Erledigt', icon: 'mail' },
    },
  },
  {
    id: 'gestor-reservas-diretas',
    category: 'hotelaria',
    name: 'Direktbuchungs-Manager',
    pain: 'Buchungsanfragen, die außerhalb der Rezeptionszeiten per E-Mail, WhatsApp und Instagram eingehen — und Provisionen, die bei den Plattformen bleiben.',
    does: [
      'Beantwortet Verfügbarkeits- und Preisanfragen in Minuten.',
      'Bestätigt Direktbuchungen, sendet die Zahlungsdaten und trägt sie in den Kalender ein.',
      'Schickt Aufenthaltsinfos und Erinnerungen vor der Anreise.',
    ],
    example:
      'Ein Paar fragt nach dem Zimmer mit Balkon im August. Es bekommt Verfügbarkeit, Konditionen und einen Link zur Direktbuchung — ohne die Plattform.',
    tools: ['E-Mail', 'WhatsApp', 'Instagram', 'Kalender'],
    keywords: 'hotel direktbuchung ferienwohnung plattformen tourismus zimmer buchungen reservierung',
    demo: {
      kind: 'mail',
      channel: 'E-Mail',
      from: 'Buchungsanfrage · August',
      in: 'Haben Sie ein Doppelzimmer mit Balkon vom 12. bis 15. August frei?',
      steps: ['Prüft die Verfügbarkeit', 'Sendet Konditionen und Link', 'Trägt die Buchung ein'],
      out: { title: 'Direktbuchung bestätigt', detail: '4 Nächte · Doppelzimmer mit Balkon', pill: 'Bestätigt', icon: 'calendar' },
    },
  },

  /* =============================== VERSICHERUNGEN ============================ */
  {
    id: 'avisador-renovacoes',
    category: 'seguros',
    name: 'Verlängerungs-Erinnerer',
    pain: 'Verträge, die jeden Monat zur Verlängerung anstehen, und Kunden, die erst merken, dass sie den Schutz verloren haben, wenn sie ihn brauchen.',
    does: [
      'Findet Policen, die in den nächsten 45 Tagen verlängert werden.',
      'Bereitet eine klare Übersicht vor: was verlängert wird und was sich ändert.',
      'Kontaktiert den Kunden und fordert die Unterlagen für die Verlängerung an.',
    ],
    example:
      'Die Inhaltsversicherung des Cafés von Herrn Rui läuft in drei Wochen aus. Der Agent informiert ihn, erklärt die Änderungen und fragt nach der Stromrechnung, um die Versicherungssumme anzupassen.',
    tools: ['E-Mail', 'WhatsApp', 'CRM', 'Versicherungssystem'],
    keywords: 'versicherungen policen verlängerungen makler vermittler kunde deckung schutz',
    demo: {
      kind: 'mail',
      channel: 'E-Mail',
      from: 'Police · Inhaltsversicherung',
      in: 'Läuft in 21 Tagen aus · Kunde Café Rui',
      steps: ['Prüft anstehende Verlängerungen', 'Bereitet die Übersicht vor', 'Fordert die Unterlagen an'],
      out: { title: 'Verlängerung läuft', detail: 'Übersicht gesendet · Unterlagen angefordert', pill: 'In Bearbeitung', icon: 'shield' },
    },
  },
  {
    id: 'triagem-sinistros',
    category: 'seguros',
    name: 'Schaden-Triage',
    pain: 'Schadenmeldungen per Telefon und E-Mail — und Tage, die draufgehen, immer dieselben Daten und Fotos nachzufordern.',
    does: [
      'Nimmt den Erstkontakt auf und sammelt das Wichtigste: Police, Datum, Beschreibung und Fotos.',
      'Prüft die Angaben und bereitet den Fall für die Versicherung vor.',
      'Nennt dem Kunden die Vorgangsnummer und hält ihn auf dem Laufenden.',
    ],
    example:
      'Ein Kunde hat um 7 Uhr morgens einen Unfall und schreibt eine WhatsApp. Mittags ist der Vorgang eröffnet und er muss nur noch die Angaben bestätigen.',
    tools: ['WhatsApp', 'E-Mail', 'Versicherung', 'Drive'],
    keywords: 'versicherungen schaden schadenmeldung unfall kunde versicherer schadenfall',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Kunde · Schadenmeldung',
      in: 'Ich hatte heute Morgen einen Unfall. Was muss ich jetzt tun?',
      steps: ['Sammelt die Daten', 'Fordert Fotos und Unterlagen an', 'Bereitet den Vorgang vor'],
      out: { title: 'Vorgang vorbereitet', detail: 'Fehlt nur noch die Bestätigung des Kunden', pill: 'Fertig', icon: 'shield' },
    },
  },

  /* =========================== RECRUITING UND HR ============================ */
  {
    id: 'triador-candidaturas',
    category: 'recrutamento',
    name: 'Bewerbungs-Triage',
    pain: 'Hunderte Bewerbungen auf dieselbe Stelle und Stunden damit verbracht, allen gleich zu antworten.',
    does: [
      'Liest Lebensläufe und Bewerbungen und ordnet sie der passenden Stelle zu.',
      'Antwortet jedem Bewerber mit einer Entscheidung oder den nächsten Schritten.',
      'Vereinbart Gespräche mit denen, die in die nächste Runde kommen.',
    ],
    example:
      'Eine Praxis bekommt 80 Bewerbungen für die Rezeption. Der Agent antwortet allen, vereinbart 9 Gespräche und übergibt dem Recruiter die sortierte Liste.',
    tools: ['E-Mail', 'LinkedIn', 'Excel', 'Kalender'],
    keywords: 'recruiting bewerbungen lebensläufe interviews stellen hr personal kandidaten bewerber',
    demo: {
      kind: 'mail',
      channel: 'E-Mail',
      from: 'Bewerbung · Rezeption',
      in: 'Anbei sende ich meinen Lebenslauf für die Stelle an der Rezeption.',
      file: 'lebenslauf_ana.pdf',
      steps: ['Liest den Lebenslauf', 'Vergleicht mit der Stelle', 'Antwortet und plant'],
      out: { title: '9 Gespräche vereinbart', detail: '80 Bewerbungen beantwortet', pill: 'Erledigt', icon: 'calendar' },
    },
  },
  {
    id: 'tutor-integracao',
    category: 'recrutamento',
    name: 'Onboarding-Begleiter',
    pain: 'Neue Mitarbeitende, die vor dem ersten Tag abspringen oder ohne fertige Unterlagen und Zugänge auftauchen.',
    does: [
      'Hält Kontakt zu jeder neuen Person bis zum ersten Arbeitstag.',
      'Fordert Unterlagen, Technik und Zugänge an und hakt sie ab.',
      'Schickt den Plan für die erste Woche und bestätigt, dass alles klappt.',
    ],
    example:
      'Rita hat am Freitag die Zusage bekommen. Sie bekommt sofort die Begrüßung, die Unterlagenliste und die Einladung für den ersten Tag am Montag um 9:30 Uhr.',
    tools: ['WhatsApp', 'E-Mail', 'Kalender', 'Drive'],
    keywords: 'recruiting hr onboarding einarbeitung neue mitarbeitende unterlagen erster tag personal',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Neue Kollegin · Rita',
      in: 'Ich habe die Zusage bekommen. Muss ich noch etwas schicken?',
      steps: ['Prüft die Unterlagen', 'Schickt die Liste des Fehlenden', 'Plant den ersten Tag'],
      out: { title: 'Erster Tag bestätigt', detail: 'Montag · 09:30', pill: 'Bestätigt', icon: 'calendar' },
    },
  },

  /* ========================= GROSSHANDEL UND DISTRIBUTION ==================== */
  {
    id: 'recolhedor-encomendas',
    category: 'distribuicao',
    name: 'Bestell-Erfasser',
    pain: 'Kundenbestellungen in E-Mails, PDFs und WhatsApp-Nachrichten, die jemand von Hand ins ERP tippen muss.',
    does: [
      'Liest Bestellungen als Text, Foto oder PDF.',
      'Gleicht die Artikel mit dem Katalog ab und prüft Mengen und Bestand.',
      'Erfasst die Bestellung im ERP und schickt dem Kunden die Bestätigung.',
    ],
    example:
      'Ein Kunde schickt um 21 Uhr ein Foto seiner Einkaufsliste. Um 8 Uhr steht die Bestellung im ERP, mit bestätigten Artikeln und markierten Fehlbeständen.',
    tools: ['E-Mail', 'WhatsApp', 'ERP', 'Excel'],
    keywords: 'großhandel distribution bestellungen erp großhändler katalog lagerbestand auftragserfassung',
    demo: {
      kind: 'mail',
      channel: 'E-Mail',
      from: 'Bestellung · Restaurant Zur Linde',
      in: 'Anbei unsere Wochenbestellung.',
      file: 'bestellung_18.pdf',
      steps: ['Liest die Bestellung', 'Prüft Artikel und Bestand', 'Erfasst sie im ERP'],
      out: { title: 'Bestellung erfasst', detail: '23 Artikel · 2 Fehlbestände markiert', pill: 'Erledigt', icon: 'package' },
    },
  },
  {
    id: 'cobrador-faturas',
    category: 'distribuicao',
    name: 'Mahnungs-Assistent',
    pain: 'Überfällige Rechnungen, die seit Wochen oder Monaten offen sind, weil niemand Zeit hat, ihnen nachzugehen.',
    does: [
      'Prüft, wer überfällige Rechnungen hat und wie lange schon.',
      'Schickt höfliche, persönliche Erinnerungen per E-Mail oder WhatsApp.',
      'Eskaliert die ältesten Fälle und meldet sich bei dir, wenn ein Anruf beim Kunden nötig ist.',
    ],
    example:
      'Ein Großhändler hat 38 überfällige Rechnungen. Der Agent verschickt die ersten Erinnerungen an alle und liefert dir eine kurze Liste der Fälle, die einen Anruf brauchen.',
    tools: ['ERP', 'E-Mail', 'WhatsApp', 'Excel'],
    keywords: 'mahnwesen mahnen zahlungserinnerung überfällige rechnungen zahlungen forderungen liquidität',
    demo: {
      kind: 'mail',
      channel: 'E-Mail',
      from: 'Rechnung · Nr. 2027/041',
      in: 'Seit 14 Tagen überfällig. Die Zahlung ist bei uns noch nicht eingegangen.',
      steps: ['Prüft den Verzug', 'Schickt die passende Erinnerung', 'Aktualisiert den Status'],
      out: { title: 'Erinnerung gesendet', detail: '14 Tage Verzug · Zahlung bis Freitag', pill: 'In Bearbeitung', icon: 'clock' },
    },
  },

  /* ========================= BILDUNG UND WEITERBILDUNG ====================== */
  {
    id: 'secretario-matriculas',
    category: 'educacao',
    name: 'Anmelde-Sekretariat',
    pain: 'Jeden Tag dieselben Fragen zu Kursen, Zeiten und Anmeldeunterlagen.',
    does: [
      'Beantwortet Anfragen zu Kursen und Kurszeiten.',
      'Erklärt den Ablauf und schickt die Liste der Unterlagen.',
      'Bestätigt die Anmeldung und vereinbart das Gespräch oder einen Besuch vor Ort.',
    ],
    example:
      'Ein Vater fragt nach der Sommeranmeldung. Der Agent schickt das Programm, erklärt den Ablauf und vereinbart einen Besuch der Schule für Samstag.',
    tools: ['Website', 'E-Mail', 'WhatsApp', 'Kalender'],
    keywords: 'bildung weiterbildung schule anmeldungen kurse schüler teilnehmende sommerkurs',
    demo: {
      kind: 'chat',
      channel: 'Website',
      from: 'Anfrage · Sommerkurs',
      in: 'Wie melde ich meinen Sohn für den Sommerkurs an?',
      steps: ['Prüft das Programm', 'Erklärt den Ablauf', 'Vereinbart den Besuch'],
      out: { title: 'Besuch vereinbart', detail: 'Samstag · 10:00 · Programm gesendet', pill: 'Bestätigt', icon: 'calendar' },
    },
  },
  {
    id: 'recuperador-alunos',
    category: 'educacao',
    name: 'Ehemaligen-Rückgewinnung',
    pain: 'Ehemalige, die einen Kurs abgeschlossen haben und nie wieder von der Schule hören — und neue Kurse, denen die Teilnehmenden fehlen.',
    does: [
      'Prüft, wer vor mehr als einem Jahr abgeschlossen hat und für wen sich ein Kontakt lohnt.',
      'Stellt die neuen Kurse vor und fragt nach dem nächsten Ziel.',
      'Vereinbart Gespräche mit allen, die sich weiterbilden möchten.',
    ],
    example:
      'Es gab 340 Ehemalige einer Sprachschule. Der Agent stellte die Herbstkurse vor und vereinbarte Anmeldegespräche mit allen, die reagiert haben.',
    tools: ['E-Mail', 'WhatsApp', 'CRM', 'Excel'],
    keywords: 'bildung weiterbildung ehemalige alumni frühere kurse anmeldungen sprachschule',
    demo: {
      kind: 'mail',
      channel: 'E-Mail',
      from: 'Ehemalige · Joana',
      in: 'Anfrage zum neuen Spanischkurs A2 am Samstag.',
      steps: ['Prüft, wer abgeschlossen hat', 'Stellt neue Kurse vor', 'Vereinbart ein Gespräch'],
      out: { title: 'Anmeldegespräch', detail: 'Freitag · 18:00', pill: 'Gebucht', icon: 'calendar' },
    },
  },
];
