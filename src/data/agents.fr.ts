/**
 * Catalogue d’agents — PontoFinal.site (FR)
 *
 * Chaque agent est un exemple de travail qu’un agent IA peut faire pour
 * une entreprise. Les descriptions sont des exemples illustratifs, pas
 * des promesses de résultat. Sans prix : l’évaluation se fait au cas par cas.
 */
import type { Agent, AgentCategory } from './agents';

export const CATEGORIES: AgentCategory[] = [
  { id: 'contabilidade', name: 'Comptabilité', who: 'Cabinets comptables, experts-comptables et aides-comptables.' },
  { id: 'oficinas', name: 'Garages automobiles', who: 'Garages, carrosseries, centres de contrôle technique et concessions.' },
  { id: 'clinicas', name: 'Cliniques et santé', who: 'Cliniques, cabinets médicaux, kinésithérapeutes et dentistes.' },
  { id: 'imobiliarias', name: 'Immobilier', who: 'Agences immobilières, conseillers indépendants et mandataires.' },
  { id: 'restaurantes', name: 'Restaurants', who: 'Restaurants, cafés, bars et salles de réception.' },
  { id: 'retalho', name: 'Commerce et e-commerce', who: 'Boutiques, boutiques en ligne et marques de produits.' },
  { id: 'advogados', name: 'Avocats', who: 'Cabinets d’avocats, avocats indépendants et juristes.' },
  { id: 'ginasios', name: 'Salles de sport', who: 'Salles de sport, studios, coachs personnels et box de cross-training.' },
  { id: 'construcao', name: 'Bâtiment et travaux', who: 'Entreprises générales, architectes et bureaux d’études.' },
  { id: 'marketing', name: 'Marketing et web', who: 'Agences, freelances et consultants marketing.' },
  { id: 'logistica', name: 'Logistique', who: 'Transporteurs, commissionnaires de transport et distributeurs.' },
  { id: 'farmacias', name: 'Pharmacies', who: 'Pharmacies de quartier et parapharmacies.' },
  { id: 'hotelaria', name: 'Hôtellerie et tourisme', who: 'Hôtels, locations saisonnières, auberges et expériences touristiques.' },
  { id: 'seguros', name: 'Assurance', who: 'Courtiers, agences et agents d’assurance.' },
  { id: 'recrutamento', name: 'Recrutement et RH', who: 'Agences de recrutement, cabinets RH et équipes de recrutement interne.' },
  { id: 'distribuicao', name: 'Distribution et vente en gros', who: 'Grossistes, distributeurs et entreprises de revente.' },
  { id: 'educacao', name: 'Éducation et formation', who: 'Écoles, centres de formation, professeurs particuliers et auto-écoles.' },
];

export const AGENTS: Agent[] = [
  /* ============================== COMPTABILITÉ ============================== */
  {
    id: 'lancador-faturas',
    category: 'contabilidade',
    name: 'Opérateur de saisie factures',
    pain: 'Des centaines de factures fournisseurs à lire, classer et saisir une par une, chaque mois.',
    does: [
      'Lit les factures et reçus qui arrivent par e-mail ou WhatsApp.',
      'Extrait le SIRET, la date, la TVA et classe chaque document.',
      'Saisit dans l’ERP et laisse les cas douteux dans une liste à vérifier.',
    ],
    example:
      'Un lot de 40 factures arrive dans la boîte du cabinet. L’agent saisit les 37 bonnes et met les 3 douteuses de côté en attendant un clic.',
    tools: ['E-mail', 'WhatsApp', 'ERP', 'PDF'],
    keywords: 'factures reçus fournisseurs TVA saisie écritures ERP classement documents comptable expert-comptable cabinet comptabilité',
    demo: {
      kind: 'mail',
      channel: 'E-mail',
      from: 'Fournisseur · Lot de mars',
      in: 'Factures de mars en pièce jointe. Bon courage !',
      file: '40 factures · PDF',
      steps: ['Lit et extrait les données', 'Classe par compte', 'Saisit dans l’ERP'],
      out: { title: '37 factures saisies', detail: '3 douteuses en attente de relecture', pill: 'Terminé', icon: 'doc' },
    },
  },
  {
    id: 'perseguidor-documentos',
    category: 'contabilidade',
    name: 'Chasseur de Documents',
    pain: 'Courir après les clients pour les factures et pièces manquantes — toujours les mêmes relances, toujours à la main.',
    does: [
      'Repère qui n’a pas encore envoyé les pièces du mois.',
      'Envoie une demande claire par e-mail ou WhatsApp, avec la liste de ce qui manque.',
      'Relance au bout de deux jours et vous prévient quand le dossier est complet.',
    ],
    example:
      'Mme Fernandes n’a pas envoyé trois factures. Elle reçoit la liste, puis la relance — et vous recevez une alerte quand le dossier est complet.',
    tools: ['E-mail', 'WhatsApp', 'Excel', 'ERP'],
    keywords: 'pièces manquantes documents clients factures relance recouvrement dossier clôture comptable',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Mme Fernandes · Cliente',
      in: 'Bonjour, qu’est-ce que je dois encore vous envoyer ?',
      steps: ['Vérifie ce qui manque', 'Envoie la bonne liste', 'Prévient quand tout arrive'],
      out: { title: 'Dossier complet', detail: '3 pièces sur 3 reçues', pill: 'Terminé', icon: 'check' },
    },
  },
  {
    id: 'conciliador-extratos',
    category: 'contabilidade',
    name: 'Rapprocheur de Relevés',
    pain: 'Des fins de mois à recouper le relevé bancaire avec les écritures, ligne par ligne, dans un Excel.',
    does: [
      'Lit le relevé bancaire en PDF ou Excel.',
      'Rapproche chaque mouvement des factures et des écritures.',
      'Montre les écarts et propose l’écriture qui convient.',
    ],
    example:
      'Le relevé de 214 lignes est rapproché de l’ERP en quelques minutes. Il reste 4 écarts à vérifier — rien de plus.',
    tools: ['PDF', 'Excel', 'ERP', 'Banque'],
    keywords: 'relevé bancaire rapprochement banque mouvements écritures factures ERP clôture comptes comptabilité',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Banque · Relevé de février',
      in: 'releve_fevrier.xlsx',
      file: '214 mouvements',
      steps: ['Lit le relevé', 'Rapproche avec l’ERP', 'Signale les écarts'],
      out: { title: 'Relevé rapproché', detail: '210 lignes justes · 4 écarts à vérifier', pill: 'Terminé', icon: 'check' },
    },
  },

  /* =========================== GARAGES AUTOMOBILES =========================== */
  {
    id: 'orcamentista-oficina',
    category: 'oficinas',
    name: 'Chiffreur de Réparations',
    pain: 'Des devis qui prennent tout un après-midi : chercher les pièces, vérifier les prix et tout rédiger.',
    does: [
      'Reçoit la demande avec l’immatriculation, le modèle et les photos des dégâts.',
      'Identifie la réparation, les pièces et le temps de main-d’œuvre.',
      'Prépare le devis et l’envoie pour validation.',
    ],
    example:
      'À 22 h, un client demande combien coûte le remplacement de l’embrayage de sa Golf. À 8 h, le devis est prêt à partir.',
    tools: ['WhatsApp', 'E-mail', 'Base de pièces', 'PDF'],
    keywords: 'devis réparation pièces mécanique garage automobile voiture véhicule embrayage atelier',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Rui · Client',
      in: 'Combien coûte le remplacement de l’embrayage sur une Golf 1.6 TDI ?',
      steps: ['Identifie le modèle', 'Cherche pièces et temps', 'Monte le devis'],
      out: { title: 'Devis prêt', detail: 'Embrayage · pièces et main-d’œuvre', pill: 'Envoyé', icon: 'doc' },
    },
  },
  {
    id: 'avisador-revisoes',
    category: 'oficinas',
    name: 'Relanceur de Révisions',
    pain: 'Des clients qui oublient la révision et le contrôle technique — et un garage qui perd la prestation.',
    does: [
      'Croise l’historique des interventions avec les échéances de révision et de contrôle technique.',
      'Prévient le client par WhatsApp avec la bonne date.',
      'Propose des créneaux, confirme le rendez-vous et rappelle la veille.',
    ],
    example:
      'La voiture de M. Martin a parcouru 15 000 km depuis la dernière révision. Il reçoit un WhatsApp, choisit jeudi à 9 h, et le rendez-vous s’affiche dans l’agenda.',
    tools: ['WhatsApp', 'SMS', 'Agenda', 'Excel'],
    keywords: 'révision contrôle technique automobile entretien rendez-vous rappels garage vidange',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Garage',
      in: 'M. Martin, il est temps de faire la révision de votre voiture. Souhaitez-vous prendre rendez-vous ?',
      steps: ['Consulte l’historique', 'Propose des créneaux', 'Réserve et rappelle'],
      out: { title: 'Révision réservée', detail: 'Jeudi · 09h00', pill: 'Confirmé', icon: 'calendar' },
    },
  },
  {
    id: 'seguidor-orcamentos',
    category: 'oficinas',
    name: 'Relanceur de Devis',
    pain: 'Des devis envoyés qui restent sans réponse et refroidissent dans le tiroir.',
    does: [
      'Repère qui a reçu un devis sans répondre.',
      'Envoie un message court pour demander si le client souhaite avancer.',
      'Note la réponse et ne vous signale que les cas qui méritent une conversation.',
    ],
    example:
      'Sur les 14 devis de la semaine, 9 étaient en suspens. L’agent a échangé avec chacun et a calé deux réparations pour lundi.',
    tools: ['WhatsApp', 'E-mail', 'CRM'],
    keywords: 'devis relance suivi propositions clients réponse garage atelier',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Garage',
      in: 'Bonjour Jeanne, avez-vous des questions sur le devis ?',
      steps: ['Liste les devis en suspens', 'Demande sans mettre la pression', 'Cale ceux qui veulent avancer'],
      out: { title: '2 réparations réservées', detail: '9 devis relancés', pill: 'Terminé', icon: 'calendar' },
    },
  },

  /* =========================== CLINIQUES ET SANTÉ =========================== */
  {
    id: 'recepcionista-clinica',
    category: 'clinicas',
    name: 'Réceptionniste 24h/24',
    pain: 'Le téléphone sonne pendant la consultation. En fin de journée, il y a des appels manqués et des rendez-vous à prendre.',
    does: [
      'Répond sur WhatsApp, au téléphone et aux messages du site.',
      'Renseigne sur les horaires et la préparation des consultations.',
      'Prend, décale et annule les rendez-vous dans votre agenda.',
    ],
    example:
      'À 21 h, une patiente demande si elle peut apporter tous ses examens. L’agent répond, la renseigne et fixe le rendez-vous à mardi 10 h 30.',
    tools: ['WhatsApp', 'Téléphone', 'Agenda', 'Site'],
    keywords: 'rendez-vous consultations clinique dentiste médecin kinésithérapie accueil téléphone agenda patient',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Marthe · Patiente',
      in: 'Bonsoir, est-ce possible de prendre rendez-vous cette semaine ?',
      steps: ['Consulte l’agenda', 'Propose des horaires', 'Confirme le rendez-vous'],
      out: { title: 'Consultation réservée', detail: 'Mardi · 10h30', pill: 'Confirmé', icon: 'calendar' },
    },
  },
  {
    id: 'cacador-faltas',
    category: 'clinicas',
    name: 'Chasseur de Rendez-vous Manqués',
    pain: 'Des patients qui ne viennent pas en consultation et laissent le créneau vide — souvent sans prévenir.',
    does: [
      'Confirme chaque rendez-vous 48 heures avant.',
      'En cas d’annulation, prévient les personnes sur la liste d’attente.',
      'Comble le créneau et met l’agenda à jour.',
    ],
    example:
      'Un rendez-vous de 15 h est annulé. L’agent a prévenu trois personnes sur liste d’attente ; la première a répondu en deux minutes et a pris le créneau.',
    tools: ['WhatsApp', 'SMS', 'Agenda'],
    keywords: 'rendez-vous manqués absences annulations liste d’attente confirmations clinique agenda patient',
    demo: {
      kind: 'chat',
      channel: 'SMS',
      from: 'Agenda · Annulation',
      in: 'Le rendez-vous de 15h00 a été annulé. 3 personnes sont sur liste d’attente.',
      steps: ['Vérifie le créneau libre', 'Prévient la liste d’attente', 'Réserve au premier qui répond'],
      out: { title: 'Créneau comblé', detail: '15h00 · réponse en 2 minutes', pill: 'Résolu', icon: 'calendar' },
    },
  },
  {
    id: 'recuperador-pacientes',
    category: 'clinicas',
    name: 'Réactivateur de Patients',
    pain: 'Des patients qui ne viennent plus et dont plus personne ne se souvient.',
    does: [
      'Repère ceux qui ne sont pas revenus depuis plus de six mois.',
      'Envoie un message personnel au sujet de la consultation de suivi.',
      'Prend rendez-vous pour ceux qui répondent et vous remet la liste des patients réactivés.',
    ],
    example:
      'Il y avait 120 patients sans consultation depuis plus d’un an. L’agent a écrit à chacun au nom de la clinique et a calé les premières consultations de suivi.',
    tools: ['WhatsApp', 'E-mail', 'Agenda'],
    keywords: 'patients inactifs consultations suivi dépistage retour clinique santé rappel',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Clinique',
      in: 'Bonjour M. Nuno, souhaitez-vous prendre rendez-vous pour votre consultation de suivi ?',
      steps: ['Repère les absents de longue date', 'Écrit un message personnel', 'Fixe les rendez-vous des intéressés'],
      out: { title: 'Consultation de suivi', detail: 'Mercredi · 11h00', pill: 'Réservé', icon: 'calendar' },
    },
  },

  /* =============================== IMMOBILIER =============================== */
  {
    id: 'qualificador-leads',
    category: 'imobiliarias',
    name: 'Qualificateur de Prospects',
    pain: 'Des annonces qui génèrent des dizaines de contacts par jour et des conseillers qui courent après ceux qui ne sont pas intéressés.',
    does: [
      'Répond en quelques secondes à chaque contact venu des portails et des réseaux sociaux.',
      'Pose les questions essentielles : secteur, budget, délai et financement.',
      'Fixe la visite avec le bon conseiller et envoie la fiche remplie.',
    ],
    example:
      'À 23 h, Paul se renseigne sur le T2 de l’annonce. Il reçoit une réponse immédiate, indique qu’il a un financement pré-accordé, et sa visite est fixée pour samedi.',
    tools: ['Portails', 'WhatsApp', 'E-mail', 'Calendrier'],
    keywords: 'prospects leads agence immobilière annonces visites qualification acheteurs location portails',
    demo: {
      kind: 'chat',
      channel: 'Site',
      from: 'Paul · Annonce du T2',
      in: 'Bonsoir, le T2 est-il toujours disponible ?',
      steps: ['Répond dans l’instant', 'Qualifie en 4 questions', 'Fixe la visite'],
      out: { title: 'Visite fixée', detail: 'Samedi · 11h00 · Conseiller Jean', pill: 'Qualifié', icon: 'calendar' },
    },
  },
  {
    id: 'escritor-anuncios',
    category: 'imobiliarias',
    name: 'Rédacteur d’Annonces',
    pain: 'Le même bien à publier sur cinq portails, avec des descriptions toujours inachevées.',
    does: [
      'Reçoit les photos, la surface, le nombre de pièces et la localisation du bien.',
      'Rédige le titre et la description pour chaque portail et pour les réseaux sociaux.',
      'Publie sur le site et laisse tout prêt à copier ou à programmer.',
    ],
    example:
      '24 photos d’un T3 à Nantes arrivent. En quelques minutes, il y a une description pour le portail, un post pour Instagram et un texte pour l’e-mail.',
    tools: ['Photos', 'Portails', 'Instagram', 'Site'],
    keywords: 'annonces immobilières descriptions photos portails réseaux sociaux agence immobilière marketing rédaction',
    demo: {
      kind: 'form',
      channel: 'Site · Bien',
      from: 'T3 · Nantes',
      in: '24 photos · 112 m² · 3 pièces · garage',
      steps: ['Lit les données et les photos', 'Rédige pour chaque canal', 'Publie et programme'],
      out: { title: 'Annonce publiée', detail: 'Portail · Instagram · site', pill: 'Prêt', icon: 'doc' },
    },
  },
  {
    id: 'documentos-escritura',
    category: 'imobiliarias',
    name: 'Collectionneur de Documents',
    pain: 'Il manque toujours des pièces pour l’acte notarié et vous passez votre temps à réclamer les mêmes papiers.',
    does: [
      'Dresse la liste des pièces manquantes pour chaque partie.',
      'Les réclame par WhatsApp ou e-mail et explique comment les obtenir.',
      'Valide chaque pièce et prévient tout le monde quand le dossier est prêt.',
    ],
    example:
      'L’acheteur a déjà fourni le titre de propriété et la fiche cadastrale ; il lui manque l’attestation de conformité. L’agent la réclame, explique où l’obtenir et prévient quand elle arrive.',
    tools: ['WhatsApp', 'E-mail', 'Drive', 'PDF'],
    keywords: 'pièces dossier acte notarié notaire certificats diagnostics cadastre immobilier achat vente',
    demo: {
      kind: 'mail',
      channel: 'E-mail',
      from: 'Acheteur · M. Vítor',
      in: 'J’ai déjà envoyé le titre de propriété et la fiche cadastrale. Que manque-t-il ?',
      file: 'acte_propriete.pdf',
      steps: ['Vérifie la checklist', 'Réclame ce qui manque', 'Range dans le bon dossier'],
      out: { title: 'Dossier presque prêt', detail: 'Il ne manque que l’attestation de conformité', pill: 'En cours', icon: 'doc' },
    },
  },

  /* =============================== RESTAURANTS =============================== */
  {
    id: 'gestor-reservas',
    category: 'restaurantes',
    name: 'Gestionnaire de Réservations',
    pain: 'Des demandes de réservation par WhatsApp et Instagram pendant que la salle est pleine.',
    does: [
      'Répond aux demandes de réservation à toute heure.',
      'Confirme la disponibilité et note la table dans l’agenda.',
      'Envoie la confirmation avec l’horaire et l’adresse.',
    ],
    example:
      'Un samedi à 20 h, quatre demandes de réservation arrivent par Instagram. L’agent confirme les quatre, organise les tables et envoie la confirmation.',
    tools: ['WhatsApp', 'Instagram', 'Agenda', 'Plan de salle'],
    keywords: 'réservations restaurant tables WhatsApp Instagram rendez-vous salle couverts',
    demo: {
      kind: 'chat',
      channel: 'Instagram',
      from: 'Inès · Réservation',
      in: 'Avez-vous une table pour 4 personnes ce soir à 20h30 ?',
      steps: ['Consulte l’agenda', 'Vérifie la table libre', 'Confirme les détails'],
      out: { title: 'Table confirmée', detail: 'Ce soir · 20h30 · 4 personnes', pill: 'Confirmé', icon: 'calendar' },
    },
  },
  {
    id: 'respostas-avaliacoes',
    category: 'restaurantes',
    name: 'Gestionnaire d’Avis',
    pain: 'Des avis Google et TripAdvisor sans réponse — ou toujours la même phrase copiée-collée.',
    does: [
      'Lit chaque nouvel avis et le ton de son auteur.',
      'Répond au nom du restaurant, avec la voix de la maison.',
      'Signale les problèmes récurrents et demande un avis aux clients satisfaits.',
    ],
    example:
      'Une critique sur l’attente du vendredi reçoit une réponse courtoise et une suggestion concrète. Le patron reçoit une alerte : « c’est la troisième fois ce mois-ci ».',
    tools: ['Google', 'TripAdvisor', 'Instagram'],
    keywords: 'avis google tripadvisor réponses restaurant réputation étoiles commentaires clients',
    demo: {
      kind: 'review',
      channel: 'Google · Avis',
      from: 'Client · 2 étoiles',
      in: 'La cuisine était très bonne, mais nous avons attendu 40 minutes avant d’avoir notre table.',
      steps: ['Lit l’avis', 'Rédige la bonne réponse', 'Alerte sur les récurrences'],
      out: { title: 'Réponse publiée', detail: 'Le ton de la maison, sans formules toutes faites', pill: 'Publié', icon: 'star' },
    },
  },
  {
    id: 'confirmador-reservas',
    category: 'restaurantes',
    name: 'Gestionnaire de confirmations',
    pain: 'Des tables vides parce que certains réservent et ne viennent pas.',
    does: [
      'Confirme la réservation 24 heures avant par WhatsApp.',
      'Sans réponse, relance une fois puis libère la table.',
      'Comble la table avec une personne sur liste d’attente.',
    ],
    example:
      'Un groupe de six ne confirme pas avant midi. L’agent libère la table et prévient la personne suivante sur la liste, qui accepte en quelques minutes.',
    tools: ['WhatsApp', 'SMS', 'Agenda'],
    keywords: 'réservations confirmation no-show tables liste d’attente restaurant annulation',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Restaurant',
      in: 'Confirmez-vous votre réservation de ce soir, 20 h, pour 6 personnes ?',
      steps: ['Demande confirmation', 'Libère sans réponse', 'Comble avec la liste'],
      out: { title: 'Table comblée', detail: '20h00 · groupe de 6 confirmé', pill: 'Résolu', icon: 'calendar' },
    },
  },

  /* ========================= COMMERCE ET E-COMMERCE ========================= */
  {
    id: 'suporte-encomendas',
    category: 'retalho',
    name: 'Support Commandes',
    pain: '« Où est ma commande ? » répété des dizaines de fois par jour, par e-mail, WhatsApp et réseaux sociaux.',
    does: [
      'Consulte l’état réel de la commande dans votre système.',
      'Répond avec le numéro de suivi et la date prévue.',
      'Gère les échanges et retours et vous alerte en cas de retard.',
    ],
    example:
      'La cliente demande des nouvelles de la commande 4821. L’agent voit qu’elle est bloquée chez le transporteur, lui explique pourquoi et la prévient dès qu’elle repart.',
    tools: ['E-mail', 'WhatsApp', 'Instagram', 'Gestion des commandes'],
    keywords: 'commandes support client suivi retours échanges e-commerce boutique en ligne livraison colis',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Sophie · Cliente',
      in: 'Où est ma commande ? Elle aurait déjà dû arriver.',
      steps: ['Consulte la commande', 'Voit l’état réel', 'Répond avec le suivi'],
      out: { title: 'Réponse envoyée', detail: 'Commande 4821 · livraison demain', pill: 'Terminé', icon: 'package' },
    },
  },
  {
    id: 'repositor-catalogo',
    category: 'retalho',
    name: 'Gestionnaire de catalogue',
    pain: 'Des tableaux fournisseurs interminables à mettre à jour : prix, stock et descriptions produit par produit.',
    does: [
      'Reçoit le tableau du fournisseur en Excel ou PDF.',
      'Met à jour les prix, le stock et les descriptions du catalogue.',
      'Signale les ruptures et suggère quoi réapprovisionner.',
    ],
    example:
      'Le fournisseur envoie le nouveau tableau de 600 articles. Le catalogue est à jour et la liste des ruptures vous arrive prête.',
    tools: ['Excel', 'PDF', 'Boutique en ligne', 'ERP'],
    keywords: 'catalogue produits stocks prix fournisseurs tableaux importation boutique en ligne e-commerce réassort',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Fournisseur · Nouveau tarif',
      in: 'tarif_produits_2027.xlsx',
      file: '600 articles',
      steps: ['Lit le tableau', 'Compare avec la boutique', 'Met à jour le catalogue'],
      out: { title: '600 articles mis à jour', detail: '12 ruptures signalées', pill: 'Terminé', icon: 'package' },
    },
  },
  {
    id: 'recuperador-carrinhos',
    category: 'retalho',
    name: 'Récupérateur de Paniers',
    pain: 'Des paniers abandonnés que plus personne ne relance.',
    does: [
      'Repère les paniers abandonnés depuis plus d’une heure.',
      'Envoie un message utile : questions, frais de port ou paiement.',
      'Finalise ceux qui reviennent et vous dit combien de paniers vous avez récupérés.',
    ],
    example:
      'Rita a laissé deux baskets dans son panier. Elle reçoit un message pour demander si la taille lui pose question et revient payer.',
    tools: ['Boutique en ligne', 'E-mail', 'WhatsApp'],
    keywords: 'paniers abandonnés e-commerce récupération ventes paiement boutique en ligne relance',
    demo: {
      kind: 'mail',
      channel: 'E-mail',
      from: 'Rita · Panier abandonné',
      in: '2 articles vous attendent toujours dans votre panier.',
      steps: ['Détecte le panier', 'Demande ce qui a bloqué', 'Ramène au paiement'],
      out: { title: 'Achat récupéré', detail: 'Paiement repris et réglé', pill: 'Terminé', icon: 'package' },
    },
  },

  /* ================================= AVOCATS ================================= */
  {
    id: 'controlador-prazos',
    category: 'advogados',
    name: 'Contrôleur de Délais',
    pain: 'Des délais de procédure éparpillés entre notifications, e-mails et une feuille Excel.',
    does: [
      'Lit les notifications et les e-mails et en extrait les dates des actes de procédure et d’échéance.',
      'Crée des alertes avant l’échéance et un agenda hebdomadaire.',
      'Prépare la liste pour que vous validiez — il ne décide rien tout seul.',
    ],
    example:
      'Une notification de jugement arrive. L’agent note la date, crée les rappels à 10, 5 et 2 jours et met l’échéance à l’ordre du jour de la réunion du lundi.',
    tools: ['E-mail', 'Dossiers', 'Calendrier', 'Excel'],
    keywords: 'délais procédures notifications dossiers avocats agenda actes juridiques échéances contentieux',
    demo: {
      kind: 'mail',
      channel: 'E-mail',
      from: 'Notification · Dossier 214/27',
      in: 'Notification de jugement · Tribunal judiciaire de Lyon',
      file: 'notification.pdf',
      steps: ['Lit la notification', 'Calcule le délai', 'Crée les alertes'],
      out: { title: 'Délai enregistré', detail: 'Rappels à 10, 5 et 2 jours', pill: 'En relecture', icon: 'clock' },
    },
  },
  {
    id: 'triagem-casos',
    category: 'advogados',
    name: 'Trieur de Nouveaux Dossiers',
    pain: 'Téléphone et boîte mail saturés de demandes en tout genre — et des heures perdues à démêler ce qui est vraiment un dossier.',
    does: [
      'Répond au premier contact et recueille les faits essentiels.',
      'Demande le type de litige, le délai et les pièces.',
      'Oriente vers le bon service et fixe un rendez-vous avec la personne qui décide.',
    ],
    example:
      'Un contact pour licenciement abusif arrive à 23 h. L’agent recueille les dates, identifie le droit social et fixe un rendez-vous pour lundi.',
    tools: ['Site', 'E-mail', 'Téléphone', 'Calendrier'],
    keywords: 'nouveaux dossiers triage contacts avocats rendez-vous droit social juridique litige',
    demo: {
      kind: 'chat',
      channel: 'Site',
      from: 'André · Nouveau contact',
      in: 'J’ai été licencié sans motif valable. Puis-je contester ?',
      steps: ['Recueille les faits', 'Identifie le service', 'Fixe le rendez-vous'],
      out: { title: 'Rendez-vous fixé', detail: 'Lundi · 15h00 · Droit social', pill: 'Trié', icon: 'calendar' },
    },
  },

  /* ============================= SALLES DE SPORT ============================= */
  {
    id: 'recuperador-socios',
    category: 'ginasios',
    name: 'Réactivateur d’Adhérents',
    pain: 'Des adhérents qui continuent de payer mais ne viennent plus, jusqu’à résilier.',
    does: [
      'Repère ceux qui ne sont pas venus depuis deux semaines ou plus.',
      'Envoie un message personnel pour demander ce qui a changé.',
      'Propose de changer de formule ou de créneau et fixe la prochaine visite.',
    ],
    example:
      'Miguel n’avait pas mis les pieds à la salle depuis un mois. Il reçoit un message simple, explique que son travail a changé et décale ses cours à 20 h.',
    tools: ['WhatsApp', 'SMS', 'Gestion des adhérents'],
    keywords: 'adhérents inactifs salle de sport résiliation fidélisation cours retour abonnés',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agent · Salle de sport',
      in: 'Bonjour Miguel ! Vous nous manquez. Qu’est-ce qui a changé ?',
      steps: ['Repère les absents', 'Demande ce qui a changé', 'Propose un nouveau créneau'],
      out: { title: 'Adhérent de retour', detail: 'Nouveau cours réservé · 20h00', pill: 'Réactivé', icon: 'calendar' },
    },
  },
  {
    id: 'vendedor-experimentais',
    category: 'ginasios',
    name: 'Vendeur de Cours d’Essai',
    pain: 'Des prospects Instagram et du site qui demandent le prix et ne viennent jamais essayer.',
    does: [
      'Répond en quelques secondes sur les réseaux et sur le site.',
      'Répond aux questions et propose des créneaux pour le cours d’essai.',
      'Confirme la présence et relance en cas d’absence.',
    ],
    example:
      'Un message Instagram demande les horaires. L’agent répond, propose mardi à 18 h, et mardi la personne est au studio.',
    tools: ['Instagram', 'WhatsApp', 'Site', 'Calendrier'],
    keywords: 'cours d’essai prospects salle de sport instagram WhatsApp rendez-vous ventes inscriptions',
    demo: {
      kind: 'chat',
      channel: 'Instagram',
      from: 'Béatrice · Prospect',
      in: 'Bonjour ! Quels cours avez-vous en fin de journée ?',
      steps: ['Répond dans l’instant', 'Propose le cours d’essai', 'Confirme et rappelle'],
      out: { title: 'Cours d’essai réservé', detail: 'Mardi · 18h00', pill: 'Confirmé', icon: 'calendar' },
    },
  },

  /* ============================ BÂTIMENT ET TRAVAUX ============================ */
  {
    id: 'orcamentista-obras',
    category: 'construcao',
    name: 'Chiffreur de Chantiers',
    pain: 'Des devis de travaux faits à la main, à partir de métrés et de prix éparpillés.',
    does: [
      'Lit les plans, les métrés et votre grille de prix.',
      'Calcule les quantités par lot et applique les coûts.',
      'Génère le devis et une version simplifiée pour le client.',
    ],
    example:
      'Le métré d’une maison arrive en Excel. L’agent organise les lots, applique vos prix et renvoie le devis prêt à ajuster.',
    tools: ['Excel', 'Plans PDF', 'Grille de coûts', 'PDF'],
    keywords: 'devis travaux chantier métrés lots entreprise du bâtiment artisan architecte chiffrage',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Architecte · Métrés',
      in: 'metres_maison.xlsx',
      file: '9 lots',
      steps: ['Lit le métré', 'Applique vos prix', 'Génère le devis'],
      out: { title: 'Devis généré', detail: '9 lots · version client et version interne', pill: 'Prêt', icon: 'doc' },
    },
  },
  {
    id: 'relator-obra',
    category: 'construcao',
    name: 'Rapporteur de Chantier',
    pain: 'Des comptes rendus de chantier perdus dans les conversations WhatsApp et des photos dont plus personne ne sait d’où elles viennent.',
    does: [
      'Demande le point du jour à chaque chef d’équipe, par WhatsApp.',
      'Classe photos et notes par zone de travail.',
      'Monte le rapport hebdomadaire en PDF et signale les retards.',
    ],
    example:
      'Vendredi, 17 h : les trois chefs d’équipe ont répondu. À 17 h 10, le rapport de la semaine est prêt, avec photos et pourcentages.',
    tools: ['WhatsApp', 'Photos', 'Excel', 'PDF'],
    keywords: 'compte rendu chantier rapport photos entreprise du bâtiment chefs d’équipe avancement travaux',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Chef d’équipe · Zone A',
      in: 'Aujourd’hui la dalle est coulée et la maçonnerie du niveau 1 a commencé.',
      file: '4 photos',
      steps: ['Interroge chaque zone', 'Classe photos et notes', 'Monte le rapport'],
      out: { title: 'Rapport hebdomadaire prêt', detail: '3 zones · 14 photos · PDF', pill: 'Envoyé', icon: 'doc' },
    },
  },

  /* ============================ MARKETING ET WEB ============================ */
  {
    id: 'relator-clientes',
    category: 'marketing',
    name: 'Rédacteur de Rapports Clients',
    pain: 'Des rapports mensuels de publicité, d’analytics et de réseaux sociaux qui prennent une journée entière par client.',
    does: [
      'Collecte les chiffres de chaque plateforme et de votre CRM.',
      'Rédige le rapport en langage clair : ce qui a changé et pourquoi.',
      'Exporte en PDF aux couleurs de l’agence et l’envoie au client.',
    ],
    example:
      'Le 1er du mois, les sept clients reçoivent le rapport du mois avec résultats, alertes et prochaines étapes — sans que personne n’ouvre Excel.',
    tools: ['Google Ads', 'Analytics', 'Meta', 'PDF'],
    keywords: 'rapports clients agence marketing publicité ads analytics réseaux sociaux PDF reporting',
    demo: {
      kind: 'sheet',
      channel: 'Plateformes',
      from: 'Mars · 7 clients',
      in: 'Données Ads, Analytics et réseaux prêtes.',
      steps: ['Collecte les chiffres', 'Rédige la synthèse', 'Exporte et envoie'],
      out: { title: '7 rapports prêts', detail: 'PDF aux couleurs de l’agence', pill: 'Envoyés', icon: 'chart' },
    },
  },
  {
    id: 'prospetor-leads',
    category: 'marketing',
    name: 'Prospecteur de Clients',
    pain: 'Trouver de nouveaux clients chaque jour et personnaliser le premier contact sans avoir l’air d’un robot.',
    does: [
      'Cherche des entreprises qui correspondent à votre client idéal.',
      'Vérifie les données publiques et les signaux d’opportunité.',
      'Rédige un premier contact personnel et le laisse prêt à envoyer.',
    ],
    example:
      'Vous avez demandé des cabinets dentaires à Lyon et à Grenoble. L’agent renvoie 22 fiches vérifiées et un brouillon d’e-mail pour chacune — vous validez avant l’envoi.',
    tools: ['Web', 'Excel', 'E-mail', 'CRM'],
    keywords: 'prospection prospects leads nouveaux clients recherche e-mail outreach agence commercial',
    demo: {
      kind: 'form',
      channel: 'Recherche',
      from: 'Cabinets dentaires · Lyon et Grenoble',
      in: 'Recherche : cabinets dentaires à Lyon et Grenoble',
      steps: ['Filtre selon les critères', 'Vérifie les données', 'Rédige le brouillon'],
      out: { title: '22 fiches prêtes', detail: 'Avec un brouillon d’e-mail à valider', pill: 'Prêt', icon: 'check' },
    },
  },

  /* ================================ LOGISTIQUE ================================ */
  {
    id: 'recolhedor-comprovativos',
    category: 'logistica',
    name: 'Collecteur de Bons de Livraison',
    pain: 'Courir après les chauffeurs pour des preuves de livraison qui arrivent en retard, de travers ou illisibles.',
    does: [
      'Demande la preuve à chaque chauffeur par WhatsApp.',
      'Lit la photo et vérifie qu’elle est signée et lisible.',
      'La rattache à la bonne commande et signale ce qui manque.',
    ],
    example:
      'La journée se termine avec 46 livraisons. L’agent a déjà 41 preuves validées et une liste de 5 chauffeurs qu’il relance.',
    tools: ['WhatsApp', 'Photos', 'Gestion des livraisons'],
    keywords: 'preuves de livraison POD chauffeurs transporteur logistique bons de livraison colis',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Chauffeur · Carlos',
      in: 'Livraison faite, voici le bon.',
      file: 'photo du bon de livraison',
      steps: ['A relancé chaque chauffeur', 'Lit et valide la photo', 'Rattache à la livraison'],
      out: { title: '41 validées sur 46', detail: '5 demandes encore en route', pill: 'En cours', icon: 'truck' },
    },
  },
  {
    id: 'informador-cargas',
    category: 'logistica',
    name: 'Traceur de Chargements',
    pain: 'Des clients et des chauffeurs au téléphone pour demander « où est passé le chargement ? ».',
    does: [
      'Consulte l’état réel dans votre système de gestion.',
      'Répond par WhatsApp ou e-mail avec la localisation et l’heure prévue.',
      'Prévient spontanément en cas de retard.',
    ],
    example:
      'Le chargement 318 a pris du retard à la frontière. L’agent prévient les trois clients concernés avant qu’ils n’appellent pour se plaindre.',
    tools: ['WhatsApp', 'E-mail', 'TMS', 'Carte'],
    keywords: 'chargements transports suivi retards clients chauffeurs logistique livraisons fret',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Usine Dufour · Client',
      in: 'Bonjour, notre chargement est-il arrivé ?',
      steps: ['Consulte l’état', 'Vérifie l’heure prévue', 'Répond et alerte'],
      out: { title: 'Réponse envoyée', detail: 'Chargement 318 · demain avant 11 h', pill: 'Terminé', icon: 'truck' },
    },
  },

  /* ================================ PHARMACIES ================================ */
  {
    id: 'encomendeiro-stock',
    category: 'farmacias',
    name: 'Gestionnaire de Réassort',
    pain: 'Des ruptures de stock et des commandes au grossiste-répartiteur faites au doigt mouillé, produit par produit.',
    does: [
      'Regarde les consommations, les ruptures et les dates de péremption.',
      'Prépare une proposition de commande par grossiste-répartiteur.',
      'Exporte la commande pour que vous la vérifiiez et la validiez.',
    ],
    example:
      'Le vendredi, c’est jour de commande. L’agent prépare la liste des produits en risque de rupture et de ceux qui se vendent plus que prévu.',
    tools: ['Logiciel de la pharmacie', 'Excel', 'Grossiste-répartiteur'],
    keywords: 'stock pharmacie commandes grossiste-répartiteur ruptures consommations péremption réassort',
    demo: {
      kind: 'sheet',
      channel: 'Logiciel de la pharmacie',
      from: 'Semaine 13 · Consommations',
      in: '3 en rupture · 8 au-dessus de la normale',
      steps: ['Analyse les consommations', 'Anticipe les ruptures', 'Prépare la commande'],
      out: { title: 'Commande proposée', detail: '11 produits · liste prête à valider', pill: 'Prêt', icon: 'package' },
    },
  },
  {
    id: 'avisador-receitas',
    category: 'farmacias',
    name: 'Relanceur d’Ordonnances',
    pain: 'Des patients qui arrêtent leur traitement parce que l’ordonnance a expiré ou va expirer.',
    does: [
      'Signale les ordonnances qui arrivent à expiration dans les prochains jours.',
      'Prépare le message au patient pour renouveler l’ordonnance et passer à la pharmacie.',
      'Le pharmacien valide avant tout envoi.',
    ],
    example:
      'Deux cents ordonnances arrivent à échéance ce mois-ci. L’agent prépare les messages pour les patients en traitement au long cours — et le pharmacien relit chacun d’eux.',
    tools: ['Logiciel de la pharmacie', 'SMS', 'WhatsApp'],
    keywords: 'ordonnances médicaments pharmacie renouvellement rappels patients chroniques traitements',
    demo: {
      kind: 'form',
      channel: 'Système · Relecture',
      from: 'Pharmacien · Relecture',
      in: '12 ordonnances de traitement au long cours expirent cette semaine.',
      steps: ['Repère les ordonnances à échéance', 'Prépare les messages', 'Attend le pharmacien'],
      out: { title: 'Messages prêts', detail: '12 patients · en attente de validation', pill: 'En relecture', icon: 'clock' },
    },
  },

  /* =========================== HÔTELLERIE ET TOURISME =========================== */
  {
    id: 'concierge-hospedes',
    category: 'hotelaria',
    name: 'Concierge Clients',
    pain: 'Toujours les mêmes messages avant chaque séjour : arrivée, parking, petit-déjeuner et que visiter.',
    does: [
      'Répond aux questions avant et pendant le séjour, dans la langue du client.',
      'Envoie les instructions d’arrivée, les codes et les recommandations au bon moment.',
      'Transmet les demandes particulières à la réception et assure le suivi.',
    ],
    example:
      'Un couple allemand demande s’il y a un parking et jusqu’à quelle heure est servi le petit-déjeuner. L’agent répond en allemand, avec les consignes et le plan.',
    tools: ['WhatsApp', 'E-mail', 'Plateformes', 'Site'],
    keywords: 'hôtel location saisonnière clients check-in arrivée séjour tourisme réception concierge',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Client · Chambre 12',
      in: 'Jusqu’à quelle heure est servi le petit-déjeuner ?',
      steps: ['Reconnaît la langue', 'Consulte les infos de la maison', 'Répond et propose son aide'],
      out: { title: 'Réponse envoyée', detail: 'En allemand · horaires et plan inclus', pill: 'Terminé', icon: 'mail' },
    },
  },
  {
    id: 'gestor-reservas-diretas',
    category: 'hotelaria',
    name: 'Réservations Directes',
    pain: 'Des réservations qui arrivent par e-mail, WhatsApp et Instagram en dehors des heures de réception — et des commissions qui partent aux plateformes.',
    does: [
      'Répond aux demandes de disponibilité et de tarif en quelques minutes.',
      'Confirme les réservations directes, envoie les modalités de paiement et les note dans l’agenda.',
      'Envoie les informations de séjour et des rappels avant l’arrivée.',
    ],
    example:
      'Un couple se renseigne sur la chambre avec balcon en août. Il reçoit les disponibilités, les conditions et un lien de réservation directe — sans passer par la plateforme.',
    tools: ['E-mail', 'WhatsApp', 'Instagram', 'Calendrier'],
    keywords: 'hôtel réservations directes location saisonnière booking plateformes tourisme chambres gîte',
    demo: {
      kind: 'mail',
      channel: 'E-mail',
      from: 'Demande de réservation · Août',
      in: 'Avez-vous une chambre double avec balcon du 12 au 15 août ?',
      steps: ['Confirme la disponibilité', 'Envoie conditions et lien', 'Enregistre la réservation'],
      out: { title: 'Réservation directe confirmée', detail: '4 nuits · chambre double avec balcon', pill: 'Confirmé', icon: 'calendar' },
    },
  },

  /* ================================= ASSURANCE ================================= */
  {
    id: 'avisador-renovacoes',
    category: 'seguros',
    name: 'Relanceur de Renouvellements',
    pain: 'Des contrats à renouveler tous les mois et des clients qui découvrent qu’ils n’ont plus de couverture seulement le jour où ils en ont besoin.',
    does: [
      'Repère les contrats à échéance dans les 45 prochains jours.',
      'Prépare un résumé clair de ce qui se renouvelle et de ce qui change.',
      'Contacte le client et réunit les pièces pour le renouvellement.',
    ],
    example:
      'L’assurance multirisque du café de M. Rui expire dans trois semaines. L’agent le prévient, explique ce qui change et demande la facture d’électricité pour actualiser le capital garanti.',
    tools: ['E-mail', 'WhatsApp', 'CRM', 'Logiciel d’assurance'],
    keywords: 'assurance contrats renouvellements courtiers agents client couverture échéances multirisque',
    demo: {
      kind: 'mail',
      channel: 'E-mail',
      from: 'Contrat · Multirisque',
      in: 'Expire dans 21 jours · client Café Rui',
      steps: ['Repère les renouvellements', 'Prépare le résumé', 'Demande les pièces'],
      out: { title: 'Renouvellement lancé', detail: 'Résumé envoyé · pièces demandées', pill: 'En cours', icon: 'shield' },
    },
  },
  {
    id: 'triagem-sinistros',
    category: 'seguros',
    name: 'Trieur de Sinistres',
    pain: 'Des sinistres déclarés par téléphone et par e-mail, avec des jours perdus à réclamer les mêmes informations et les mêmes photos.',
    does: [
      'Prend le premier contact et recueille l’essentiel : contrat, date, description et photos.',
      'Vérifie les informations et prépare le dossier pour l’assureur.',
      'Donne au client le numéro de dossier et le tient au courant à chaque étape.',
    ],
    example:
      'Un client accroche sa voiture à 7 h du matin et écrit sur WhatsApp. À midi, le dossier est ouvert et il n’a plus qu’à confirmer les informations.',
    tools: ['WhatsApp', 'E-mail', 'Assureur', 'Drive'],
    keywords: 'assurance sinistres accidents déclarations client assureur expert constat',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Client · Sinistre',
      in: 'J’ai eu un accrochage ce matin. Que dois-je faire maintenant ?',
      steps: ['Recueille les informations', 'Demande photos et pièces', 'Prépare le dossier'],
      out: { title: 'Dossier préparé', detail: 'Il ne manque que la confirmation du client', pill: 'Prêt', icon: 'shield' },
    },
  },

  /* ============================ RECRUTEMENT ET RH ============================ */
  {
    id: 'triador-candidaturas',
    category: 'recrutamento',
    name: 'Trieur de Candidatures',
    pain: 'Des centaines de candidatures pour un même poste et des heures à répondre à tout le monde de la même façon.',
    does: [
      'Lit les CV et les candidatures et les classe par poste.',
      'Répond à chaque candidat avec une décision ou les prochaines étapes.',
      'Fixe les entretiens avec ceux qui passent à l’étape suivante.',
    ],
    example:
      'Une clinique reçoit 80 candidatures pour un poste d’accueil. L’agent répond à toutes, fixe 9 entretiens et remet au recruteur la liste classée.',
    tools: ['E-mail', 'LinkedIn', 'Excel', 'Calendrier'],
    keywords: 'recrutement candidatures CV entretiens postes RH candidats embauche',
    demo: {
      kind: 'mail',
      channel: 'E-mail',
      from: 'Candidature · Accueil',
      in: 'Vous trouverez ci-joint mon CV pour le poste d’accueil.',
      file: 'cv_ana.pdf',
      steps: ['Lit le CV', 'Compare avec le poste', 'Répond et planifie'],
      out: { title: '9 entretiens fixés', detail: '80 candidatures traitées', pill: 'Terminé', icon: 'calendar' },
    },
  },
  {
    id: 'tutor-integracao',
    category: 'recrutamento',
    name: 'Tuteur d’Intégration',
    pain: 'Des recrues qui renoncent avant le premier jour ou qui arrivent sans leurs documents et leurs accès prêts.',
    does: [
      'Garde le contact avec chaque personne recrutée jusqu’au premier jour.',
      'Réclame et vérifie les documents, le matériel et les accès.',
      'Envoie le programme de la première semaine et confirme la présence.',
    ],
    example:
      'Rita a reçu la proposition vendredi. Elle reçoit aussitôt le message de bienvenue, la liste des documents et l’invitation pour le premier jour, lundi à 9 h 30.',
    tools: ['WhatsApp', 'E-mail', 'Calendrier', 'Drive'],
    keywords: 'recrutement RH intégration onboarding nouveaux collaborateurs documents premier jour embauche',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Nouvelle recrue · Rita',
      in: 'J’ai bien reçu la proposition. Dois-je envoyer autre chose ?',
      steps: ['Vérifie les documents', 'Envoie la liste manquante', 'Fixe le premier jour'],
      out: { title: 'Premier jour confirmé', detail: 'Lundi · 09h30', pill: 'Confirmé', icon: 'calendar' },
    },
  },

  /* ========================= DISTRIBUTION ET GROSSISTES ========================= */
  {
    id: 'recolhedor-encomendas',
    category: 'distribuicao',
    name: 'Collecteur de Commandes',
    pain: 'Des commandes clients dans des e-mails, des PDF et des WhatsApp que quelqu’un doit recopier à la main dans l’ERP.',
    does: [
      'Lit les commandes en texte, en photo ou en PDF.',
      'Croise les articles avec le catalogue et vérifie quantités et stock.',
      'Enregistre dans l’ERP et envoie la confirmation au client.',
    ],
    example:
      'Un client envoie à 21 h la photo de sa liste de courses. À 8 h, la commande est déjà dans l’ERP, articles confirmés et manques signalés.',
    tools: ['E-mail', 'WhatsApp', 'ERP', 'Excel'],
    keywords: 'grossistes distributeurs commandes ERP grossiste-répartiteur catalogue stock saisie',
    demo: {
      kind: 'mail',
      channel: 'E-mail',
      from: 'Commande · Restaurant Le Soleil',
      in: 'Ci-joint notre commande hebdomadaire.',
      file: 'commande_18.pdf',
      steps: ['Lit la commande', 'Vérifie articles et stock', 'Enregistre dans l’ERP'],
      out: { title: 'Commande enregistrée', detail: '23 articles · 2 manques signalés', pill: 'Terminé', icon: 'package' },
    },
  },
  {
    id: 'cobrador-faturas',
    category: 'distribuicao',
    name: 'Relanceur de Factures',
    pain: 'Des factures échues depuis des semaines ou des mois que personne n’a le temps de relancer.',
    does: [
      'Repère les factures échues et depuis combien de temps.',
      'Envoie des rappels courtois et personnalisés par e-mail ou WhatsApp.',
      'Escalade les dossiers les plus anciens et vous alerte quand il est temps de parler au client.',
    ],
    example:
      'Un distributeur a 38 factures en retard. L’agent envoie les premiers rappels à tous et vous remet une liste courte des dossiers qui méritent un coup de fil.',
    tools: ['ERP', 'E-mail', 'WhatsApp', 'Excel'],
    keywords: 'recouvrement factures échues paiements dettes clients trésorerie relances impayés',
    demo: {
      kind: 'mail',
      channel: 'E-mail',
      from: 'Facture · V/Réf. 2027/041',
      in: 'Échue depuis 14 jours. Nous n’avons toujours pas reçu le paiement.',
      steps: ['Vérifie le retard', 'Envoie le bon rappel', 'Met à jour le statut'],
      out: { title: 'Rappel envoyé', detail: '14 jours · paiement d’ici vendredi', pill: 'En cours', icon: 'clock' },
    },
  },

  /* ========================== ÉDUCATION ET FORMATION ========================== */
  {
    id: 'secretario-matriculas',
    category: 'educacao',
    name: 'Secrétaire aux Inscriptions',
    pain: 'Toujours les mêmes questions sur les formations, les horaires et les pièces de candidature.',
    does: [
      'Répond aux demandes d’information sur les formations et les horaires.',
      'Explique la procédure et envoie la liste des pièces.',
      'Confirme l’inscription et fixe l’entretien ou la visite de l’établissement.',
    ],
    example:
      'Un parent demande des nouvelles de l’inscription d’été. L’agent envoie le programme, explique la procédure et fixe la visite de l’école pour samedi.',
    tools: ['Site', 'E-mail', 'WhatsApp', 'Calendrier'],
    keywords: 'éducation formation école inscriptions cours élèves stagiaires étudiants secrétariat',
    demo: {
      kind: 'chat',
      channel: 'Site',
      from: 'Demande · Cours d’été',
      in: 'Comment inscrire mon fils au cours d’été ?',
      steps: ['Consulte le programme', 'Explique la procédure', 'Fixe la visite'],
      out: { title: 'Visite fixée', detail: 'Samedi · 10h00 · programme envoyé', pill: 'Confirmé', icon: 'calendar' },
    },
  },
  {
    id: 'recuperador-alunos',
    category: 'educacao',
    name: 'Réactivateur d’Anciens Élèves',
    pain: 'Des élèves qui ont terminé une formation et n’ont plus jamais entendu parler de l’école — et de nouveaux cours qui ont besoin de remplir leurs groupes.',
    does: [
      'Repère ceux qui ont terminé il y a plus d’un an et pour qui un contact a du sens.',
      'Présente les nouvelles formations et demande quel est le prochain objectif.',
      'Fixe des rendez-vous avec ceux qui veulent continuer à se former.',
    ],
    example:
      'Une école de langues avait 340 anciens élèves. L’agent a présenté les cours d’automne et fixé des rendez-vous d’inscription avec ceux qui ont répondu.',
    tools: ['E-mail', 'WhatsApp', 'CRM', 'Excel'],
    keywords: 'éducation formation anciens élèves alumni cours inscriptions école langues',
    demo: {
      kind: 'mail',
      channel: 'E-mail',
      from: 'Ancienne élève · Joana',
      in: 'Se renseigne sur le nouveau cours d’allemand A2 du samedi.',
      steps: ['Repère les anciens élèves', 'Présente les nouvelles formations', 'Fixe le rendez-vous'],
      out: { title: 'Rendez-vous d’inscription', detail: 'Vendredi · 18h00', pill: 'Réservé', icon: 'calendar' },
    },
  },
];
