/**
 * Diccionario de interfaz — ES (español de España).
 *
 * Reglas para los textos:
 *  - `<em>...</em>` marca la parte en cursiva roja (el componente <Rich> se encarga de eso).
 *  - `{placeholders}` los sustituye `format()` — nunca eliminarlos en las traducciones.
 *  - Los arrays tienen que mantener exactamente el mismo número de elementos y el mismo orden.
 */
import type { Messages } from './dict.pt';

const es: Messages = {
  meta: {
    homeTitle: 'Automatizaciones con IA para empresas — PontoFinal.site by Lucca | Leiria',
    homeDescription:
      'PontoFinal.site by Lucca — automatizaciones con IA, agentes de IA, webs y landing pages para negocios en Portugal y en toda Europa. Nos ocupamos del trabajo repetitivo. Diagnóstico gratuito y sin compromiso.',
    agentsTitle: 'Catálogo de agentes de IA — PontoFinal.site by Lucca',
    agentsDescription:
      'PontoFinal.site by Lucca — agentes de IA para asesorías, talleres, clínicas, hoteles, seguros, logística y mucho más. Encuentra el agente adecuado para tu negocio y pide una evaluación gratuita.',
  },
  common: {
    email: 'geral@pontofinal.site',
    location: 'Leiria, Portugal',
    loading: 'Cargando…',
  },
  nav: {
    agents: 'Agentes',
    services: 'Servicios',
    how: 'Cómo funciona',
    faq: 'Preguntas',
    contact: 'Contacto',
    cta: 'Diagnóstico gratuito',
    homeLabel: 'PontoFinal.site by Lucca — inicio',
    mainNav: 'Navegación principal',
    mobileNav: 'Menú móvil',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
    languageChoose: 'Elegir idioma',
  },
  footer: {
    tagline1: 'Automatizaciones con IA, agentes, webs y landing pages.',
    tagline2: 'Hechos en Leiria, trabajando para todo el mundo.',
    navTitle: 'Navegar',
    navAgents: 'Agentes de IA',
    contactTitle: 'Contacto',
    legalTitle: 'Legal',
    terms: 'Términos y Condiciones',
    privacy: 'Política de Privacidad',
    admin: 'Admin',
    rights: '© 2026 PontoFinal.site by Lucca. Todos los derechos reservados.',
    support: 'Soporte:',
  },
  pipeline: {
    steps: ['Nuevo pedido en la web', 'La IA responde y pregunta', 'Cliente cualificado', 'Reunión agendada'],
    aria: 'Ejemplo de una automatización en marcha: entra un pedido en la web, la IA responde, el cliente queda cualificado y se agenda la reunión.',
    live: 'Trabajando por ti',
    badge: 'AUTOMATIZACIONES · AGENTES · WEBS ·',
    m1Who: 'Ana Martín',
    m1From: 'Pedido desde la web',
    m1Text: '«¡Hola! Quería un presupuesto para pintar un piso de dos habitaciones.»',
    aiName: 'Asistente IA',
    aiStatus: 'Respondiendo ahora',
    aiText: '«¡Claro, Ana! ¿En qué zona es y para cuándo lo necesitas?»',
    qualified: 'Cualificado',
    recName: 'Ana Martín',
    recServiceLabel: 'Servicio',
    recService: 'Pintura · Piso de 2 habitaciones',
    recZoneLabel: 'Zona',
    recZone: 'Leiria',
    recWhenLabel: 'Cuándo',
    recWhen: 'Este mes',
    eventTitle: 'Visita agendada',
    eventWhen: 'Jueves · 10:30',
    eventWho: 'Ana Martín · Pintura de 2 habitaciones',
  },
  visuals: {
    flow: {
      email: 'Email',
      form: 'Formulario',
      whatsapp: 'WhatsApp',
      crm: 'CRM',
      report: 'Informe',
    },
    chat: ['¿Tenéis hueco para mañana a las 10:00?', '¡Sí, tenemos! ¿Quieres que te lo reserve?', 'Sí, por favor.', 'Reservado. ¡Hasta mañana a las 10:00!'],
    site: {
      url: 'taller-ana.es',
      tabs: ['Inicio', 'Servicios', 'Contacto'],
    },
    landing: {
      cta: 'Quiero saber más',
      done: 'Pedido enviado',
    },
  },
  home: {
    h1a: 'El trabajo',
    h1b: 'aburrido lo',
    h1c: 'hace la <em>IA</em>.',
    sub: 'Creamos automatizaciones, agentes de IA, webs y landing pages a medida para tu negocio. Trabajan por ti las 24 horas del día.',
    cta1: 'Pedir diagnóstico gratuito',
    cta2: 'Ver servicios',
    marquee: ['Automatizaciones con IA', 'Agentes de IA', 'Webs', 'Landing pages', 'Herramientas internas'],
    servicesTitle1: 'Del trabajo repetitivo',
    servicesTitle2: 'a la web que vende.',
    servicesLead:
      'Puedes empezar por una cosa o juntarlo todo. Cada proyecto se diseña a medida para tu negocio: sin paquetes genéricos y sin complicaciones.',
    cardA: {
      title: 'Automatizaciones con IA',
      desc: 'Conectamos las herramientas que ya usas y ponemos a la IA a hacer el trabajo repetitivo: respuestas, propuestas, informes y seguimientos.',
      tags: ['Respuestas automáticas', 'Informes', 'Propuestas', 'Seguimientos'],
    },
    cardB: {
      title: 'Agentes de IA',
      desc: 'Asistentes que responden, cualifican y agendan reuniones en tu web y en WhatsApp. A cualquier hora, sin dejar a nadie esperando.',
      tags: ['Web', 'WhatsApp', 'Citas'],
      link: 'Ver catálogo de agentes',
    },
    cardC: {
      title: 'Webs para negocios',
      desc: 'Webs rápidas, bonitas y hechas para dar confianza a quien te visita, y para aparecer en Google.',
      tags: ['Diseño a medida', 'Rápidas en el móvil', 'SEO incluido'],
    },
    cardD: {
      title: 'Landing pages',
      desc: 'Páginas centradas en un único objetivo: convertir a quien hace clic en cliente. Perfectas para anuncios, campañas y lanzamientos.',
      tags: ['Campañas', 'Anuncios', 'Lanzamientos'],
    },
    alsoBefore: 'También construimos ',
    alsoStrong: 'herramientas internas',
    alsoAfter: ' a medida: paneles, CRMs, calculadoras y generadores.',
    alsoLink: 'Hablar de mi proyecto',
    processTitle1: 'Sencillo del principio',
    processTitle2: 'al final.',
    processLead: 'Del primer contacto a la automatización trabajando por ti. Sin complicaciones y sin sorpresas.',
    process: [
      {
        title: 'Diagnóstico gratuito',
        text: 'Hablamos de tu negocio y descubrimos dónde estás perdiendo tiempo. Sin coste y sin compromiso.',
      },
      {
        title: 'Plan y presupuesto',
        text: 'Diseñamos la solución adecuada para tu caso y te enviamos un presupuesto cerrado. Sin sorpresas.',
      },
      {
        title: 'Construcción e integración',
        text: 'Lo construimos, lo conectamos a tus herramientas y lo probamos contigo hasta que todo funcione.',
      },
      {
        title: 'Lanzamiento y seguimiento',
        text: 'Lo ponemos todo en marcha y nos quedamos cerca para ajustar, actualizar y darte soporte.',
      },
    ],
    faqTitle1: 'Preguntas',
    faqTitle2: 'frecuentes.',
    faqLeadBefore: '¿Te ha quedado alguna duda? Escríbenos a ',
    faqLeadAfter: '.',
    contactTitle: '¿Ponemos a la <em>IA</em> a trabajar para ti?',
    contactLead:
      'Cuéntanos qué te quita tiempo. El diagnóstico es gratuito y sin compromiso: respondemos lo antes posible.',
    contactPoints: ['Diagnóstico gratuito', 'Presupuesto cerrado, sin sorpresas', 'Sin compromiso'],
    locationNote: 'Leiria, Portugal · trabajando en todo el mundo',
  },
  compare: {
    title1: 'Antes perdías horas.',
    title2: 'Ahora es automático.',
    groupLabel: 'Comparar antes y después de la automatización',
    before: 'Antes',
    after: 'Después',
    beforeItems: [
      'Respondes a las mismas preguntas todo el día.',
      'Copias datos entre el email, el Excel y el CRM.',
      'Los pedidos esperan horas por una respuesta.',
      'Informes y propuestas se llevan una tarde entera.',
    ],
    afterItems: [
      'La IA responde en segundos, a cualquier hora.',
      'Los datos entran solos donde tienen que estar.',
      'Cada pedido se responde y se deriva al momento.',
      'Informes y propuestas salen listos, sin mover un dedo.',
    ],
  },
  faq: [
    {
      q: '¿Cuánto cuesta automatizar mi negocio?',
      a: 'Depende de lo que necesites. El diagnóstico es gratuito: analizamos tu caso y te enviamos un presupuesto cerrado, sin sorpresas.',
    },
    {
      q: '¿Cuánto tiempo se tarda en tenerlo listo?',
      a: 'Después del diagnóstico recibes un plazo concreto. La mayoría de los proyectos empiezan a funcionar en pocas semanas.',
    },
    {
      q: '¿Necesito saber programar?',
      a: 'No. Nos encargamos de todo: diseñamos, construimos, conectamos con las herramientas que ya usas y nos quedamos cerca para darte soporte.',
    },
    {
      q: '¿Funciona con las herramientas que ya uso?',
      a: 'Sí. Conectamos las automatizaciones con las herramientas del día a día: WhatsApp, email, hojas de cálculo, calendarios y CRMs.',
    },
    {
      q: 'Ya tengo una web. ¿Es un problema?',
      a: 'No. Podemos mejorar lo que ya tienes, crear una web nueva o hacer solo una landing page para una campaña.',
    },
    {
      q: '¿Qué pasa después de enviar el formulario?',
      a: 'Nos ponemos en contacto para entender tu negocio y agendar el diagnóstico gratuito. Sin compromiso.',
    },
  ],
  form: {
    nameLabel: 'Nombre y empresa',
    namePlaceholder: 'Ej.: Ana Martín — Taller Martín',
    methodLabel: '¿Cómo prefieres que te contactemos?',
    phone: 'Teléfono',
    email: 'Email',
    phonePlaceholder: 'Ej.: 612 345 678',
    emailPlaceholder: 'Ej.: ana@empresa.es',
    phoneSr: 'Teléfono o WhatsApp',
    emailSr: 'Email',
    error: 'No se ha podido enviar el formulario. Inténtalo de nuevo o escribe a geral@pontofinal.site.',
    sending: 'Enviando…',
  },
  contactForm: {
    legend: '¿Qué necesitas?',
    svcAutomations: 'Automatizaciones con IA',
    svcAgent: 'Agentes de IA',
    svcSite: 'Web',
    svcLanding: 'Landing page',
    svcUnsure: 'Todavía no lo sé',
    descLabel: '¿Qué es lo que más tiempo te quita?',
    descPlaceholder:
      'Ej.: respondo a las mismas preguntas por WhatsApp todo el día y paso los datos al Excel a mano.',
    submit: 'Pedir diagnóstico gratuito',
    successTitle: 'Hemos recibido tu solicitud.',
    successText: 'Nos pondremos en contacto lo antes posible. ¡Gracias!',
    reset: 'Enviar otra solicitud',
  },
  agentDemo: {
    statusNew: 'Nuevo pedido',
    statusWorking: 'Trabajando',
    statusDone: 'Completado',
    agentWorking: 'Agente trabajando',
  },
  agentForm: {
    chosen: 'Agente elegido',
    selectLabel: '¿Qué agente te interesa?',
    generalOption: 'Todavía no lo sé — quiero una evaluación general',
    descLabel: '¿Cómo funciona hoy ese proceso?',
    descPlaceholder:
      'Ej.: recibo las facturas por email, las registro a mano en el ERP y pierdo horas en el cierre del mes.',
    submitFixed: 'Pedir evaluación para mi empresa',
    submitGeneric: 'Pedir evaluación gratuita',
    successTitle: 'Hemos recibido tu solicitud.',
    successAgent:
      'Vamos a analizar tu proceso y decirte si este agente es el adecuado para tu empresa. Nos pondremos en contacto lo antes posible.',
    successGeneric:
      'Vamos a analizar tu caso y decirte cuál es el agente adecuado para tu empresa. Nos pondremos en contacto lo antes posible.',
    close: 'Cerrar',
    reset: 'Enviar otra solicitud',
  },
  agents: {
    kicker: 'Catálogo de agentes de IA',
    h1a: 'El dolor de tu',
    h1b: 'negocio tiene',
    h1c: '<em>agente</em>.',
    sub: '{n} agentes para los problemas de siempre que se repiten cada día en cada sector. Encuentra el tuyo, mira el ejemplo y pide una evaluación para tu empresa.',
    ctaExplore: 'Explorar el catálogo',
    ctaHow: 'Cómo funciona',
    note: 'Sin tarifas fijas: primero entendemos tu caso y después te decimos cuánto cuesta.',
    badge: 'AGENTES · CATÁLOGO · IA ·',
    finder: {
      live: 'Buscando el agente adecuado',
      aria: 'Búsqueda en el catálogo: «{q}» encuentra {agent}.',
      scanning: 'Analizando {n} agentes',
      found: 'Encontrado',
      footLeft: '{n} agentes · búsqueda por sector o problema',
      footRight: 'Ej.: «presupuestos»',
      queries: ['taller', 'facturas', 'citas', 'reservas'],
    },
    catalogTitle: 'Encuentra tu <em>agente</em>.',
    catalogLead:
      'Busca por sector o por problema. Por ejemplo: «facturas», «citas» o «presupuestos».',
    searchLabel: 'Buscar agentes por sector o problema',
    searchPlaceholder: 'Busca por sector o problema. Ej.: facturas, citas, presupuestos',
    searchPlaceholderShort: 'Sector o problema…',
    searchClear: 'Borrar búsqueda',
    filterLabel: 'Filtrar por sector',
    all: 'Todos',
    units: {
      agentOne: 'agente',
      agentMany: 'agentes',
      resultOne: 'resultado',
      resultMany: 'resultados',
    },
    countAll: '{shown} de {total} agentes',
    forQuery: 'para «{q}»',
    groupKicker: 'Sector {n}',
    cardLabel: 'Qué hace el agente',
    exampleLabel: 'Ejemplo',
    cardCta: 'Pedir evaluación',
    toolsAria: 'Herramientas',
    emptyTitle: 'No se ha encontrado ningún agente.',
    emptyFor: 'No se ha encontrado ningún agente para «{q}».',
    emptyIn: 'No se ha encontrado ningún agente en {cat}.',
    emptyForIn: 'No se ha encontrado ningún agente en {cat} para «{q}».',
    emptyBody:
      'Puede que tu problema todavía no tenga nombre en el catálogo, pero si es trabajo repetitivo, seguramente se puede automatizar. Cuéntanos tu caso.',
    emptyCta: 'Pedir una evaluación',
    emptyClear: 'Borrar búsqueda',
    howTitle: 'De la búsqueda al agente <em>trabajando</em>.',
    howLead:
      'Cuatro pasos sencillos. Sin paquetes cerrados y sin sorpresas: el agente se diseña alrededor de tu proceso.',
    howSteps: [
      {
        title: 'Elige el agente',
        text: 'Busca por tu sector o por el problema. Mira el ejemplo animado, qué hace el agente y con qué herramientas trabaja.',
      },
      {
        title: 'Pide la evaluación',
        text: 'Cuéntanos cómo funciona hoy tu proceso. La evaluación es gratuita y sin compromiso.',
      },
      {
        title: 'Lo diseñamos para ti',
        text: 'Analizamos tu caso y ajustamos el agente: reglas, herramientas, accesos y límites.',
      },
      {
        title: 'Se queda trabajando',
        text: 'Lo probamos contigo, lo conectamos todo a tus herramientas y nos quedamos cerca para ajustar lo que haga falta.',
      },
    ],
    trustKicker: 'Lo que siempre está de tu lado',
    trust: [
      {
        title: 'Aprobación humana donde hace falta',
        text: 'Pagos, envíos con efectos legales o datos sensibles solo avanzan con tu OK.',
      },
      {
        title: 'Trabaja con lo que ya usas',
        text: 'WhatsApp, email, Excel, agenda y tu software de gestión.',
      },
      {
        title: 'Accesos autorizados por ti',
        text: 'El agente se conecta a las herramientas de tu empresa con los permisos que tú definas.',
      },
      {
        title: 'Registro de todo lo que hace',
        text: 'Cada acción queda registrada para que veas qué ha pasado y puedas corregir.',
      },
    ],
    evalTitle: 'Dinos cuál es el problema. Nosotros te decimos cuál es el <em>agente</em>.',
    evalLead:
      'Rellena el formulario. Analizamos tu proceso, confirmamos si este agente es el adecuado —o si hay otro mejor— y te decimos cómo quedaría para tu empresa.',
    evalPoints: [
      'Evaluación gratuita y sin compromiso',
      'Respuesta personalizada a tu proceso',
      'El agente se ajusta a tu empresa',
    ],
    evalLocation: 'Leiria, Portugal · trabajando en todo el mundo',
    modalKicker: 'Evaluación para tu empresa',
    modalClose: 'Cerrar',
  },
};

export default es;
