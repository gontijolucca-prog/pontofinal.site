/**
 * Catálogo de agentes (ES) — PontoFinal.site
 *
 * Cada agente es un ejemplo del trabajo que un agente de IA puede hacer
 * por un negocio. Las descripciones son ejemplos ilustrativos, no
 * promesas de resultados. Sin precios: la evaluación se hace caso a caso.
 */

import type { Agent, AgentCategory } from './agents';

export const CATEGORIES: AgentCategory[] = [
  { id: 'contabilidade', name: 'Asesorías y gestorías', who: 'Asesorías laborales y fiscales, gestorías y contables.' },
  { id: 'oficinas', name: 'Talleres mecánicos', who: 'Talleres, chapisterías, centros de ITV y concesionarios.' },
  { id: 'clinicas', name: 'Clínicas y salud', who: 'Clínicas, consultas, fisioterapia y odontología.' },
  { id: 'imobiliarias', name: 'Inmobiliarias', who: 'Agencias inmobiliarias, consultores independientes y agentes.' },
  { id: 'restaurantes', name: 'Restaurantes', who: 'Restaurantes, cafeterías, bares y espacios para eventos.' },
  { id: 'retalho', name: 'Comercio minorista y e-commerce', who: 'Tiendas físicas, tiendas online y marcas de producto.' },
  { id: 'advogados', name: 'Abogados', who: 'Despachos de abogados, abogados y procuradores.' },
  { id: 'ginasios', name: 'Gimnasios', who: 'Gimnasios, estudios, entrenadores personales y boxes de crossfit.' },
  { id: 'construcao', name: 'Construcción y obra', who: 'Constructoras, arquitectos y estudios de proyectos.' },
  { id: 'marketing', name: 'Marketing y web', who: 'Agencias, freelancers y consultores de marketing.' },
  { id: 'logistica', name: 'Logística', who: 'Transportistas, transitarios y distribuidores.' },
  { id: 'farmacias', name: 'Farmacias', who: 'Farmacias comunitarias y parafarmacias.' },
  { id: 'hotelaria', name: 'Hoteles y turismo', who: 'Hoteles, alojamientos turísticos, hostales y experiencias.' },
  { id: 'seguros', name: 'Seguros', who: 'Corredores, agencias y mediadores de seguros.' },
  { id: 'recrutamento', name: 'Selección de personal y RR. HH.', who: 'Agencias de selección, consultoras de RR. HH. y equipos de talento.' },
  { id: 'distribuicao', name: 'Distribución y mayoristas', who: 'Mayoristas, distribuidores y empresas de reventa.' },
  { id: 'educacao', name: 'Educación y formación', who: 'Escuelas, centros de formación, profesores particulares y autoescuelas.' },
];

export const AGENTS: Agent[] = [
  /* ============================ ASESORÍAS Y GESTORÍAS ============================ */
  {
    id: 'lancador-faturas',
    category: 'contabilidade',
    name: 'Registrador de Facturas',
    pain: 'Cientos de facturas de proveedores para leer, clasificar y registrar una a una, todos los meses.',
    does: [
      'Lee facturas y recibos que llegan por email o WhatsApp.',
      'Extrae el NIF, la fecha y el IVA, y clasifica cada documento.',
      'Lo registra en el ERP y deja las dudas en una lista para que las revises.',
    ],
    example:
      'Llega un lote de 40 facturas al email de la asesoría. El agente registra las 37 correctas y deja las 3 dudosas esperando un clic.',
    tools: ['Email', 'WhatsApp', 'ERP', 'PDF'],
    keywords: 'facturas recibos proveedores IVA asientos registros ERP clasificación documentos asesor fiscal gestor contable',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Proveedor · Lote de marzo',
      in: 'Facturas de marzo adjuntas. ¡Buen trabajo!',
      file: '40 facturas · PDF',
      steps: ['Lee y extrae los datos', 'Clasifica por cuenta', 'Registra en el ERP'],
      out: { title: '37 facturas registradas', detail: '3 dudosas esperando revisión', pill: 'Completado', icon: 'doc' },
    },
  },
  {
    id: 'perseguidor-documentos',
    category: 'contabilidade',
    name: 'Perseguidor de Documentos',
    pain: 'Ir detrás de los clientes por facturas y documentos que faltan: siempre las mismas peticiones, siempre a mano.',
    does: [
      'Ve quién todavía no ha enviado los documentos del mes.',
      'Envía una petición clara por email o WhatsApp, con la lista de lo que falta.',
      'Hace un recordatorio a los dos días y te avisa cuando está completo.',
    ],
    example:
      'Doña Fernanda no ha enviado tres facturas. Recibe la lista, recibe el recordatorio, y tú recibes un aviso cuando el expediente está completo.',
    tools: ['Email', 'WhatsApp', 'Excel', 'ERP'],
    keywords: 'documentos pendientes clientes facturas recordatorio cobro expediente cierre asesoría gestoría',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Doña Fernanda · Cliente',
      in: 'Buenas tardes, ¿qué falta por enviar?',
      steps: ['Confirma qué falta', 'Envía la lista correcta', 'Avisa cuando llega'],
      out: { title: 'Expediente completo', detail: '3 de 3 documentos recibidos', pill: 'Completado', icon: 'check' },
    },
  },
  {
    id: 'conciliador-extratos',
    category: 'contabilidade',
    name: 'Conciliador de Extractos',
    pain: 'Cierres de mes cruzando el extracto del banco con los asientos, línea a línea, en un Excel.',
    does: [
      'Lee el extracto bancario en PDF o Excel.',
      'Cruza cada movimiento con las facturas y los asientos.',
      'Muestra las diferencias y sugiere el asiento correcto.',
    ],
    example:
      'El extracto de 214 líneas se cruza con el ERP en minutos. Quedan 4 diferencias para revisar y nada más.',
    tools: ['PDF', 'Excel', 'ERP', 'Banco'],
    keywords: 'extracto bancario conciliación banco movimientos asientos ERP cierre contable cuentas',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Banco · Extracto de febrero',
      in: 'extracto_febrero.xlsx',
      file: '214 movimientos',
      steps: ['Lee el extracto', 'Lo cruza con el ERP', 'Marca las diferencias'],
      out: { title: 'Extracto conciliado', detail: '210 líneas correctas · 4 diferencias por revisar', pill: 'Completado', icon: 'check' },
    },
  },

  /* ============================== TALLERES MECÁNICOS ============================== */
  {
    id: 'orcamentista-oficina',
    category: 'oficinas',
    name: 'Presupuestador de Reparaciones',
    pain: 'Presupuestos que se llevan una tarde entera: buscar piezas, confirmar precios y escribirlo todo.',
    does: [
      'Recibe la solicitud con matrícula, modelo y fotos del daño.',
      'Identifica la reparación, las piezas y los tiempos de mano de obra.',
      'Prepara el presupuesto y lo envía para su aprobación.',
    ],
    example:
      'A las 22:00, un cliente pregunta cuánto cuesta cambiar el embrague de su Golf. A las 8:00 de la mañana, el presupuesto está listo para enviar.',
    tools: ['WhatsApp', 'Email', 'Catálogo de piezas', 'PDF'],
    keywords: 'presupuesto reparación piezas mecánica taller automóvil coche vehículo embrague',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Rui · Cliente',
      in: '¿Cuánto cuesta cambiar el embrague de un Golf 1.6 TDI?',
      steps: ['Identifica el modelo', 'Busca piezas y tiempo', 'Monta el presupuesto'],
      out: { title: 'Presupuesto listo', detail: 'Embrague · piezas y mano de obra', pill: 'Enviado', icon: 'doc' },
    },
  },
  {
    id: 'avisador-revisoes',
    category: 'oficinas',
    name: 'Avisador de Revisiones',
    pain: 'Clientes que se olvidan de la revisión y de la ITV, y un taller que pierde el servicio.',
    does: [
      'Cruza el historial de trabajos con los plazos de revisión e ITV.',
      'Avisa al cliente por WhatsApp con la fecha exacta.',
      'Propone horarios, confirma la cita y le recuerda la víspera.',
    ],
    example:
      'El coche del Sr. Antonio ha hecho ya 15.000 km desde la última revisión. Recibe un WhatsApp, elige el jueves a las 9:00 y la cita aparece en la agenda.',
    tools: ['WhatsApp', 'SMS', 'Agenda', 'Excel'],
    keywords: 'revisión ITV inspección automóvil mantenimiento citas recordatorios taller',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agente · Taller',
      in: 'Sr. Antonio, ya toca la revisión de su coche. ¿Quiere pedir cita?',
      steps: ['Ve el historial', 'Propone días libres', 'Agenda y recuerda'],
      out: { title: 'Revisión agendada', detail: 'Jueves · 09:00', pill: 'Confirmado', icon: 'calendar' },
    },
  },
  {
    id: 'seguidor-orcamentos',
    category: 'oficinas',
    name: 'Seguidor de Presupuestos',
    pain: 'Presupuestos enviados que se quedan sin respuesta y se enfrían en el cajón.',
    does: [
      'Ve quién recibió un presupuesto y no ha respondido.',
      'Envía un mensaje corto para preguntar si quiere seguir adelante.',
      'Registra la respuesta y solo te avisa de los casos que piden conversación.',
    ],
    example:
      'De los 14 presupuestos de la semana, 9 estaban parados. El agente habló con todos y agendó dos reparaciones para el lunes.',
    tools: ['WhatsApp', 'Email', 'CRM'],
    keywords: 'presupuestos seguimiento propuestas clientes respuesta taller',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agente · Taller',
      in: 'Buenas tardes, Juana. ¿Te ha quedado alguna duda sobre el presupuesto?',
      steps: ['Lista los presupuestos parados', 'Pregunta sin presionar', 'Agenda a quien quiere avanzar'],
      out: { title: '2 reparaciones agendadas', detail: '9 presupuestos con seguimiento', pill: 'Completado', icon: 'calendar' },
    },
  },

  /* ============================ CLÍNICAS Y SALUD ============================ */
  {
    id: 'recepcionista-clinica',
    category: 'clinicas',
    name: 'Recepcionista 24 Horas',
    pain: 'Suena el teléfono mientras estás en consulta. Al final del día hay llamadas perdidas y citas sin agendar.',
    does: [
      'Responde a WhatsApp, llamadas y mensajes de la web.',
      'Resuelve dudas sobre horarios y preparación de las consultas.',
      'Agenda, cambia y cancela en tu calendario.',
    ],
    example:
      'A las 21:00, una paciente pregunta si puede llevar todas las pruebas. El agente responde, aclara la duda y agenda la consulta para el martes a las 10:30.',
    tools: ['WhatsApp', 'Teléfono', 'Agenda', 'Web'],
    keywords: 'citas consultas clínica dentista médico fisioterapia recepción teléfono agenda',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Marta · Paciente',
      in: 'Buenas noches, ¿se puede pedir cita esta semana?',
      steps: ['Mira la agenda', 'Propone horarios', 'Confirma la cita'],
      out: { title: 'Consulta agendada', detail: 'Martes · 10:30', pill: 'Confirmado', icon: 'calendar' },
    },
  },
  {
    id: 'cacador-faltas',
    category: 'clinicas',
    name: 'Cazador de Ausencias',
    pain: 'Pacientes que faltan a la consulta y dejan el hueco vacío, muchas veces sin avisar.',
    does: [
      'Confirma cada cita 48 horas antes.',
      'Si alguien cancela, avisa a quien está en la lista de espera.',
      'Rellena el hueco y actualiza la agenda.',
    ],
    example:
      'Se ha caído una consulta de las 15:00. El agente avisó a tres personas de la lista de espera; la primera respondió en dos minutos y se quedó con el hueco.',
    tools: ['WhatsApp', 'SMS', 'Agenda'],
    keywords: 'ausencias plantones consultas cancelaciones lista de espera confirmaciones clínica agenda',
    demo: {
      kind: 'chat',
      channel: 'SMS',
      from: 'Agenda · Cancelación',
      in: 'Han cancelado la consulta de las 15:00. Hay 3 personas en espera.',
      steps: ['Confirma el hueco libre', 'Avisa a la lista de espera', 'Agenda al primero que responde'],
      out: { title: 'Hueco cubierto', detail: '15:00 · respuesta en 2 minutos', pill: 'Resuelto', icon: 'calendar' },
    },
  },
  {
    id: 'recuperador-pacientes',
    category: 'clinicas',
    name: 'Recuperador de Pacientes',
    pain: 'Pacientes que han dejado de venir y de los que ya nadie se acuerda.',
    does: [
      'Identifica a quien no vuelve desde hace más de seis meses.',
      'Envía un mensaje personal sobre la consulta de seguimiento.',
      'Agenda a quien responde y te da la lista de recuperados.',
    ],
    example:
      'Había 120 pacientes sin consulta desde hacía más de un año. El agente habló con todos en nombre de la clínica y agendó las primeras consultas de seguimiento.',
    tools: ['WhatsApp', 'Email', 'Agenda'],
    keywords: 'pacientes inactivos consultas seguimiento revisión retorno clínica salud',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agente · Clínica',
      in: 'Hola, Sr. Nuno. ¿Quiere pedir cita para la revisión?',
      steps: ['Ve quién falta desde hace meses', 'Escribe un mensaje personal', 'Agenda a quien responde'],
      out: { title: 'Consulta de seguimiento', detail: 'Miércoles · 11:00', pill: 'Agendado', icon: 'calendar' },
    },
  },

  /* ============================== INMOBILIARIAS ============================== */
  {
    id: 'qualificador-leads',
    category: 'imobiliarias',
    name: 'Cualificador de Leads',
    pain: 'Anuncios con decenas de contactos al día y asesores corriendo detrás de los que no tienen interés.',
    does: [
      'Responde en segundos a cada contacto de portales y redes.',
      'Pregunta lo esencial: zona, presupuesto, plazo y financiación.',
      'Agenda la visita con el asesor adecuado y envía la ficha rellena.',
    ],
    example:
      'A las 23:00, el Sr. Pablo pregunta por el piso de dos habitaciones del anuncio. Recibe respuesta al momento, dice que tiene financiación preaprobada y se queda con visita agendada para el sábado.',
    tools: ['Portales', 'WhatsApp', 'Email', 'Calendario'],
    keywords: 'leads inmobiliaria anuncios visitas cualificación compradores alquiler portales',
    demo: {
      kind: 'chat',
      channel: 'Web',
      from: 'Pablo · Anuncio del piso',
      in: 'Buenas noches, ¿el piso de dos habitaciones sigue disponible?',
      steps: ['Responde al momento', 'Cualifica en 4 preguntas', 'Agenda la visita'],
      out: { title: 'Visita agendada', detail: 'Sábado · 11:00 · Asesor Juan', pill: 'Cualificado', icon: 'calendar' },
    },
  },
  {
    id: 'escritor-anuncios',
    category: 'imobiliarias',
    name: 'Redactor de Anuncios',
    pain: 'El mismo inmueble para publicar en cinco portales, con descripciones que nunca se terminan.',
    does: [
      'Recibe fotos, superficie, habitaciones y ubicación del inmueble.',
      'Escribe título y descripción para cada portal y para las redes.',
      'Publica en la web y lo deja todo listo para copiar o programar.',
    ],
    example:
      'Llegan 24 fotos de un piso de tres habitaciones en Salamanca. En minutos hay descripción para el portal, publicación para Instagram y texto para el email.',
    tools: ['Fotos', 'Portales', 'Instagram', 'Web'],
    keywords: 'anuncios inmuebles descripciones fotos portales redes sociales inmobiliaria marketing',
    demo: {
      kind: 'form',
      channel: 'Web · Inmueble',
      from: '3 hab. · Salamanca',
      in: '24 fotos · 112 m² · 3 habitaciones · garaje',
      steps: ['Lee los datos y las fotos', 'Escribe para cada canal', 'Publica y programa'],
      out: { title: 'Anuncio publicado', detail: 'Portal · Instagram · web', pill: 'Listo', icon: 'doc' },
    },
  },
  {
    id: 'documentos-escritura',
    category: 'imobiliarias',
    name: 'Recopilador de Documentos',
    pain: 'Siempre faltan documentos para la firma en notaría y te pasas la vida pidiendo los mismos papeles.',
    does: [
      'Lista los documentos que le faltan a cada parte.',
      'Los pide por WhatsApp o email y explica cómo conseguirlos.',
      'Confirma cada uno y avisa a todo el mundo cuando el expediente está listo.',
    ],
    example:
      'El comprador ya tiene la nota simple y el certificado energético; le falta la cédula de habitabilidad. El agente se la pide, le explica dónde conseguirla y avisa cuando llega.',
    tools: ['WhatsApp', 'Email', 'Drive', 'PDF'],
    keywords: 'documentos notaría escritura nota simple certificado energético cédula de habitabilidad expediente inmobiliaria compraventa',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Comprador · Sr. Víctor',
      in: 'Ya he enviado la nota simple y el certificado energético. ¿Qué falta?',
      file: 'nota_simple.pdf',
      steps: ['Revisa la lista', 'Pide lo que falta', 'Guarda en la carpeta correcta'],
      out: { title: 'Expediente casi listo', detail: 'Solo falta la cédula de habitabilidad', pill: 'En curso', icon: 'doc' },
    },
  },

  /* ============================== RESTAURANTES ============================== */
  {
    id: 'gestor-reservas',
    category: 'restaurantes',
    name: 'Gestor de Reservas',
    pain: 'Mensajes de reserva por WhatsApp e Instagram mientras el salón está lleno.',
    does: [
      'Responde a peticiones de reserva a cualquier hora.',
      'Confirma disponibilidad y apunta la mesa en la agenda.',
      'Envía la confirmación con horario y ubicación.',
    ],
    example:
      'Un sábado a las 20:00 llegan cuatro peticiones de reserva por Instagram. El agente confirma las cuatro, organiza las mesas y manda la confirmación.',
    tools: ['WhatsApp', 'Instagram', 'Agenda', 'Plano de mesas'],
    keywords: 'reservas restaurante mesas WhatsApp Instagram citas salón',
    demo: {
      kind: 'chat',
      channel: 'Instagram',
      from: 'Inés · Reserva',
      in: '¿Tenéis mesa para 4 personas hoy a las 20:30?',
      steps: ['Consulta la agenda', 'Busca la mesa libre', 'Confirma los detalles'],
      out: { title: 'Mesa confirmada', detail: 'Hoy · 20:30 · 4 personas', pill: 'Confirmado', icon: 'calendar' },
    },
  },
  {
    id: 'respostas-avaliacoes',
    category: 'restaurantes',
    name: 'Gestor de Reseñas',
    pain: 'Reseñas en Google y TripAdvisor sin responder, o siempre con la misma frase copiada.',
    does: [
      'Lee cada nueva reseña y el tono de quien la ha escrito.',
      'Responde en nombre del restaurante, con la voz de la casa.',
      'Señala problemas repetidos y pide reseña a los clientes satisfechos.',
    ],
    example:
      'Una crítica sobre la espera los viernes recibe una respuesta educada y una propuesta concreta. El dueño recibe un aviso: «es la tercera vez este mes».',
    tools: ['Google', 'TripAdvisor', 'Instagram'],
    keywords: 'reseñas reviews Google TripAdvisor respuestas restaurante reputación opiniones',
    demo: {
      kind: 'review',
      channel: 'Google · Reseña',
      from: 'Cliente · 2 estrellas',
      in: 'La comida estaba buenísima, pero esperamos 40 minutos por la mesa.',
      steps: ['Lee la reseña', 'Escribe la respuesta adecuada', 'Avisa de los patrones'],
      out: { title: 'Respuesta publicada', detail: 'Tono de la casa, sin frases hechas', pill: 'Publicado', icon: 'star' },
    },
  },
  {
    id: 'confirmador-reservas',
    category: 'restaurantes',
    name: 'Confirmador de Reservas',
    pain: 'Mesas vacías por quienes reservaron y luego no aparecieron.',
    does: [
      'Confirma la reserva 24 horas antes por WhatsApp.',
      'Si no hay respuesta, recuerda una vez y libera la mesa.',
      'Ocupa la mesa con quien está en la lista de espera.',
    ],
    example:
      'Un grupo de seis no confirma hasta el mediodía. El agente libera la mesa y avisa a la siguiente persona de la lista, que acepta en minutos.',
    tools: ['WhatsApp', 'SMS', 'Agenda'],
    keywords: 'reservas confirmación no-show mesas lista de espera restaurante',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agente · Restaurante',
      in: '¿Confirmas la reserva de hoy a las 20:00 para 6 personas?',
      steps: ['Pide confirmación', 'Libera si no responde', 'Ocupa con la lista'],
      out: { title: 'Mesa cubierta', detail: '20:00 · grupo de 6 confirmado', pill: 'Resuelto', icon: 'calendar' },
    },
  },

  /* ============================ COMERCIO MINORISTA Y E-COMMERCE ============================ */
  {
    id: 'suporte-encomendas',
    category: 'retalho',
    name: 'Atención de Pedidos',
    pain: '«¿Dónde está mi pedido?» repetido decenas de veces al día, por email, WhatsApp y redes.',
    does: [
      'Consulta el estado real del pedido en tu sistema.',
      'Responde con el número de seguimiento y la fecha prevista.',
      'Gestiona cambios y devoluciones y te avisa de los retrasos.',
    ],
    example:
      'La clienta pregunta por el pedido 4821. El agente ve que está retenido en la empresa de transporte, le explica por qué y le avisa en cuanto sale.',
    tools: ['Email', 'WhatsApp', 'Instagram', 'Sistema de pedidos'],
    keywords: 'pedidos atención al cliente seguimiento devoluciones cambios e-commerce tienda online',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Sofía · Cliente',
      in: '¿Dónde está mi pedido? Ya tendría que haber llegado.',
      steps: ['Consulta el pedido', 'Ve el estado real', 'Responde con el seguimiento'],
      out: { title: 'Respuesta enviada', detail: 'Pedido 4821 · llega mañana', pill: 'Completado', icon: 'package' },
    },
  },
  {
    id: 'repositor-catalogo',
    category: 'retalho',
    name: 'Actualizador de Catálogo',
    pain: 'Tablas interminables de proveedores para actualizar precios, stock y descripciones producto a producto.',
    does: [
      'Recibe la tabla del proveedor en Excel o PDF.',
      'Actualiza precios, stock y descripciones en el catálogo.',
      'Marca roturas de stock y sugiere qué reponer.',
    ],
    example:
      'El proveedor envía la tabla nueva de 600 artículos. El catálogo queda actualizado y la lista de roturas te llega ya hecha.',
    tools: ['Excel', 'PDF', 'Tienda online', 'ERP'],
    keywords: 'catálogo productos stock precios proveedores tablas importación tienda online',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Proveedor · Tabla nueva',
      in: 'tabla_precios_2027.xlsx',
      file: '600 artículos',
      steps: ['Lee la tabla', 'Compara con la tienda', 'Actualiza el catálogo'],
      out: { title: '600 artículos actualizados', detail: '12 roturas señaladas', pill: 'Completado', icon: 'package' },
    },
  },
  {
    id: 'recuperador-carrinhos',
    category: 'retalho',
    name: 'Recuperador de Carritos',
    pain: 'Carritos de compra abandonados que nadie vuelve a contactar.',
    does: [
      'Detecta carritos abandonados desde hace más de una hora.',
      'Envía un mensaje útil: dudas, gastos de envío o pago.',
      'Cierra la venta con quien vuelve y te dice cuántos carritos has recuperado.',
    ],
    example:
      'Rita ha dejado unas zapatillas en el carrito. Recibe un mensaje preguntando si tiene dudas con la talla y vuelve para pagar.',
    tools: ['Tienda online', 'Email', 'WhatsApp'],
    keywords: 'carritos abandonados e-commerce recuperación ventas checkout tienda online',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Rita · Carrito abandonado',
      in: 'Te has dejado 2 artículos esperando en el carrito.',
      steps: ['Detecta el carrito', 'Pregunta qué faltó', 'Lo lleva de vuelta al pago'],
      out: { title: 'Compra recuperada', detail: 'Compra retomada y pagada', pill: 'Completado', icon: 'package' },
    },
  },

  /* ================================ ABOGADOS ================================ */
  {
    id: 'controlador-prazos',
    category: 'advogados',
    name: 'Controlador de Plazos',
    pain: 'Plazos procesales repartidos entre notificaciones, emails y una hoja de Excel.',
    does: [
      'Lee notificaciones y emails y extrae las fechas de los actos.',
      'Crea alertas antes del vencimiento y una agenda semanal.',
      'Prepara la lista para que la confirmes: no decide nada por su cuenta.',
    ],
    example:
      'Entra una notificación de contestación a la demanda. El agente apunta la fecha, crea los avisos a 10, 5 y 2 días y pone el plazo en la reunión del lunes.',
    tools: ['Email', 'Expedientes', 'Calendario', 'Excel'],
    keywords: 'plazos procesales notificaciones expedientes abogados agenda actos judiciales',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Notificación · Proc. 214/27',
      in: 'Notificación de sentencia · Juzgado de Salamanca',
      file: 'notificacion.pdf',
      steps: ['Lee la notificación', 'Calcula el plazo', 'Crea alertas'],
      out: { title: 'Plazo registrado', detail: 'Avisos a 10, 5 y 2 días', pill: 'En revisión', icon: 'clock' },
    },
  },
  {
    id: 'triagem-casos',
    category: 'advogados',
    name: 'Triaje de Nuevos Casos',
    pain: 'Teléfono y email llenos de consultas de todo tipo, y horas perdidas averiguando qué es un caso.',
    does: [
      'Responde al primer contacto y recoge los hechos esenciales.',
      'Pregunta el tipo de problema, el plazo y los documentos.',
      'Lo deriva al área adecuada y agenda reunión con quien decide.',
    ],
    example:
      'Una consulta sobre un despido improcedente llega a las 23:00. El agente recoge las fechas, identifica el área laboral y agenda reunión para el lunes.',
    tools: ['Web', 'Email', 'Teléfono', 'Calendario'],
    keywords: 'nuevos casos triaje contactos abogados reuniones área jurídica despido',
    demo: {
      kind: 'chat',
      channel: 'Web',
      from: 'Andrés · Nuevo contacto',
      in: 'Me han despedido sin motivo. ¿Puedo reclamar?',
      steps: ['Recoge los hechos', 'Identifica el área', 'Agenda la reunión'],
      out: { title: 'Reunión agendada', detail: 'Lunes · 15:00 · Laboral', pill: 'Triado', icon: 'calendar' },
    },
  },

  /* ================================= GIMNASIOS ================================= */
  {
    id: 'recuperador-socios',
    category: 'ginasios',
    name: 'Recuperador de Socios',
    pain: 'Socios que siguen pagando pero dejan de aparecer hasta que cancelan.',
    does: [
      'Detecta a quien no viene desde hace dos semanas o más.',
      'Envía un mensaje personal y pregunta qué ha cambiado.',
      'Propone cambiar de plan o de horario y agenda la próxima visita.',
    ],
    example:
      'Miguel llevaba un mes sin pisar el gimnasio. Recibe un mensaje sencillo, dice que el trabajo ha cambiado y se pasa a las clases de las 20:00.',
    tools: ['WhatsApp', 'SMS', 'Gestión de socios'],
    keywords: 'socios inactivos gimnasio cancelación retención clases retorno',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agente · Gimnasio',
      in: '¡Hola, Miguel! Te echamos de menos. ¿Qué ha cambiado?',
      steps: ['Ve quién ha faltado', 'Pregunta qué ha cambiado', 'Propone un nuevo horario'],
      out: { title: 'Socio de vuelta', detail: 'Nueva clase agendada · 20:00', pill: 'Recuperado', icon: 'calendar' },
    },
  },
  {
    id: 'vendedor-experimentais',
    category: 'ginasios',
    name: 'Vendedor de Clases de Prueba',
    pain: 'Leads de Instagram y de la web que preguntan el precio y nunca llegan a probar.',
    does: [
      'Responde en segundos a las redes y a la web.',
      'Resuelve dudas y propone días para la clase de prueba.',
      'Confirma la asistencia y vuelve a contactar si no aparece.',
    ],
    example:
      'Un mensaje en Instagram pregunta por los horarios. El agente responde, sugiere el martes a las 18:00 y el martes la persona ya está en el estudio.',
    tools: ['Instagram', 'WhatsApp', 'Web', 'Calendario'],
    keywords: 'clases de prueba leads gimnasio instagram WhatsApp citas ventas',
    demo: {
      kind: 'chat',
      channel: 'Instagram',
      from: 'Beatriz · Lead',
      in: '¡Hola! ¿Qué clases tenéis a última hora de la tarde?',
      steps: ['Responde al momento', 'Propone la prueba', 'Confirma y recuerda'],
      out: { title: 'Clase de prueba agendada', detail: 'Martes · 18:00', pill: 'Confirmado', icon: 'calendar' },
    },
  },

  /* ============================== CONSTRUCCIÓN Y OBRA ============================== */
  {
    id: 'orcamentista-obras',
    category: 'construcao',
    name: 'Presupuestador de Obras',
    pain: 'Presupuestos de obra hechos a mano, a partir de mediciones y precios dispersos.',
    does: [
      'Lee planos, mediciones y tu tabla de precios.',
      'Calcula cantidades por capítulo y aplica los costes.',
      'Genera el presupuesto y una versión sencilla para el cliente.',
    ],
    example:
      'Llega la medición de una vivienda unifamiliar en Excel. El agente organiza los capítulos, aplica tus precios y devuelve el presupuesto listo para que lo ajustes.',
    tools: ['Excel', 'Planos PDF', 'Tabla de costes', 'PDF'],
    keywords: 'presupuestos obras construcción mediciones capítulos contratista arquitecto',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Arquitecto · Mediciones',
      in: 'mediciones_vivienda.xlsx',
      file: '9 capítulos',
      steps: ['Lee la medición', 'Aplica tus precios', 'Genera el presupuesto'],
      out: { title: 'Presupuesto generado', detail: '9 capítulos · versión cliente e interna', pill: 'Listo', icon: 'doc' },
    },
  },
  {
    id: 'relator-obra',
    category: 'construcao',
    name: 'Redactor de Partes de Obra',
    pain: 'Partes de obra perdidos en conversaciones de WhatsApp y fotos que nadie sabe de dónde son.',
    does: [
      'Pide el parte de obra a cada encargado, por WhatsApp.',
      'Organiza fotos y notas por frente de trabajo.',
      'Monta el informe semanal en PDF y señala los retrasos.',
    ],
    example:
      'Viernes, 17:00: los tres encargados ya han respondido. A las 17:10, el informe de la semana está listo con fotos y porcentajes.',
    tools: ['WhatsApp', 'Fotos', 'Excel', 'PDF'],
    keywords: 'partes de obra informe fotos obra contratista encargados',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Encargado · Frente A',
      in: 'Hoy se ha hecho el forjado y ha empezado la albañilería de la planta 1.',
      file: '4 fotos',
      steps: ['Pregunta a cada frente', 'Organiza fotos y notas', 'Monta el informe'],
      out: { title: 'Informe semanal listo', detail: '3 frentes · 14 fotos · PDF', pill: 'Enviado', icon: 'doc' },
    },
  },

  /* ============================== MARKETING Y WEB ============================== */
  {
    id: 'relator-clientes',
    category: 'marketing',
    name: 'Redactor de Informes de Clientes',
    pain: 'Informes mensuales de anuncios, analítica y redes que se llevan un día entero por cliente.',
    does: [
      'Recopila las cifras de cada plataforma y de tu CRM.',
      'Escribe el informe en lenguaje sencillo: qué ha cambiado y por qué.',
      'Lo exporta en PDF con la marca de la agencia y lo envía al cliente.',
    ],
    example:
      'El día 1, los siete clientes reciben el informe del mes con resultados, alertas y próximos pasos, sin que nadie abra el Excel.',
    tools: ['Google Ads', 'Analytics', 'Meta', 'PDF'],
    keywords: 'informes memoria clientes agencia marketing ads analítica redes sociales PDF',
    demo: {
      kind: 'sheet',
      channel: 'Plataformas',
      from: 'Marzo · 7 clientes',
      in: 'Datos de Ads, Analytics y redes listos.',
      steps: ['Recopila las cifras', 'Escribe el resumen', 'Exporta y envía'],
      out: { title: '7 informes listos', detail: 'PDF con la marca de la agencia', pill: 'Enviados', icon: 'chart' },
    },
  },
  {
    id: 'prospetor-leads',
    category: 'marketing',
    name: 'Prospector de Leads',
    pain: 'Encontrar nuevos clientes cada día y personalizar el primer contacto sin parecer un robot.',
    does: [
      'Busca negocios que encajan con tu cliente ideal.',
      'Confirma datos públicos y señales de oportunidad.',
      'Escribe un primer contacto personal y lo deja listo para enviar.',
    ],
    example:
      'Pediste clínicas dentales en Salamanca y Valladolid. El agente devuelve 22 fichas verificadas y un borrador de email para cada una; tú apruebas antes de que salga.',
    tools: ['Web', 'Excel', 'Email', 'CRM'],
    keywords: 'prospección leads nuevos clientes investigación email outreach agencia',
    demo: {
      kind: 'form',
      channel: 'Búsqueda',
      from: 'Clínicas dentales · Salamanca',
      in: 'Búsqueda: clínicas dentales en Salamanca y Valladolid',
      steps: ['Filtra por los criterios', 'Confirma los datos', 'Escribe el borrador'],
      out: { title: '22 fichas listas', detail: 'Con borrador de email para aprobar', pill: 'Listo', icon: 'check' },
    },
  },

  /* ================================= LOGÍSTICA ================================= */
  {
    id: 'recolhedor-comprovativos',
    category: 'logistica',
    name: 'Recogedor de Albaranes',
    pain: 'Correr detrás de los conductores por albaranes firmados que llegan tarde, torcidos o ilegibles.',
    does: [
      'Pide el albarán a cada conductor por WhatsApp.',
      'Lee la foto y comprueba si está firmada y se lee bien.',
      'Lo asocia al pedido correcto y señala lo que falta.',
    ],
    example:
      'El día termina con 46 entregas. El agente ya tiene 41 albaranes validados y una lista de 5 conductores a los que está reclamando el suyo.',
    tools: ['WhatsApp', 'Fotos', 'Sistema de entregas'],
    keywords: 'albaranes justificantes de entrega POD conductores transportista logística entregas',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Conductor · Carlos',
      in: 'Entrega hecha, aquí está el papel.',
      file: 'foto del albarán',
      steps: ['Se lo pidió a cada conductor', 'Lee y valida la foto', 'Lo asocia a la entrega'],
      out: { title: '41 de 46 validados', detail: '5 albaranes aún en camino', pill: 'En curso', icon: 'truck' },
    },
  },
  {
    id: 'informador-cargas',
    category: 'logistica',
    name: 'Rastreador de Cargas',
    pain: 'Clientes y conductores al teléfono preguntando «¿dónde está la carga?».',
    does: [
      'Consulta el estado real en tu sistema de gestión.',
      'Responde por WhatsApp o email con la ubicación y la hora prevista.',
      'Avisa de forma proactiva cuando hay un retraso.',
    ],
    example:
      'La carga 318 se ha retrasado en la frontera. El agente avisa a los tres clientes afectados antes de que llamen para reclamar.',
    tools: ['WhatsApp', 'Email', 'TMS', 'Mapa'],
    keywords: 'cargas transportes seguimiento retrasos clientes conductores logística entregas',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Fábrica García · Cliente',
      in: 'Buenos días, ¿ha llegado ya nuestra carga?',
      steps: ['Consulta el estado', 'Ve la hora prevista', 'Responde y avisa'],
      out: { title: 'Respuesta enviada', detail: 'Carga 318 · mañana antes de las 11:00', pill: 'Completado', icon: 'truck' },
    },
  },

  /* ================================== FARMACIAS ================================== */
  {
    id: 'encomendeiro-stock',
    category: 'farmacias',
    name: 'Gestor de Pedidos',
    pain: 'Roturas de stock y pedidos al mayorista hechos a ojo, producto a producto.',
    does: [
      'Mira consumos, roturas y caducidades.',
      'Prepara una propuesta de pedido por mayorista.',
      'Exporta el pedido para que lo revises y lo confirmes.',
    ],
    example:
      'El viernes toca pedido. El agente prepara la lista de productos en riesgo de rotura y de los que venden más de lo esperado.',
    tools: ['Sistema de la farmacia', 'Excel', 'Mayorista'],
    keywords: 'stock farmacia pedidos mayorista roturas consumos caducidades',
    demo: {
      kind: 'sheet',
      channel: 'Sistema de la farmacia',
      from: 'Semana 13 · Consumos',
      in: '3 en rotura · 8 por encima de lo normal',
      steps: ['Analiza consumos', 'Anticipa roturas', 'Prepara el pedido'],
      out: { title: 'Pedido propuesto', detail: '11 productos · propuesta lista para confirmar', pill: 'Listo', icon: 'package' },
    },
  },
  {
    id: 'avisador-receitas',
    category: 'farmacias',
    name: 'Avisador de Recetas',
    pain: 'Pacientes que dejan de tomar la medicación porque la receta ha caducado o está a punto de hacerlo.',
    does: [
      'Señala las recetas que van a caducar en los próximos días.',
      'Prepara el aviso al paciente para renovar la receta y pasarse por la farmacia.',
      'El farmacéutico confirma antes de cualquier envío.',
    ],
    example:
      'Doscientas recetas caducan este mes. El agente prepara los avisos para quienes tienen medicación crónica, y el farmacéutico revisa cada uno.',
    tools: ['Sistema de la farmacia', 'SMS', 'WhatsApp'],
    keywords: 'recetas medicación farmacia renovación avisos pacientes crónicos',
    demo: {
      kind: 'form',
      channel: 'Sistema · Revisión',
      from: 'Farmacéutico · Revisión',
      in: '12 recetas de medicación crónica caducan esta semana.',
      steps: ['Detecta recetas a punto de caducar', 'Prepara los avisos', 'Espera al farmacéutico'],
      out: { title: 'Avisos listos', detail: '12 clientes · esperando confirmación', pill: 'En revisión', icon: 'clock' },
    },
  },

  /* ============================= HOTELES Y TURISMO ============================= */
  {
    id: 'concierge-hospedes',
    category: 'hotelaria',
    name: 'Concierge de Huéspedes',
    pain: 'Los mismos mensajes antes de cada estancia: check-in, aparcamiento, desayuno y qué visitar.',
    does: [
      'Responde a dudas antes y durante la estancia, en el idioma del huésped.',
      'Envía instrucciones de check-in, códigos y recomendaciones en el momento adecuado.',
      'Traslada las peticiones especiales a recepción y hace seguimiento.',
    ],
    example:
      'Una pareja alemana pregunta si hay aparcamiento y a qué hora cierra el desayuno. El agente responde en alemán, con las instrucciones y el mapa.',
    tools: ['WhatsApp', 'Email', 'Plataformas', 'Web'],
    keywords: 'hotel alojamiento turístico huéspedes check-in estancia turismo recepción',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Huésped · Habitación 12',
      in: '¿A qué hora cierra el desayuno?',
      steps: ['Detecta el idioma', 'Consulta la información de la casa', 'Responde y ofrece ayuda'],
      out: { title: 'Respuesta enviada', detail: 'En alemán · con horario y mapa', pill: 'Completado', icon: 'mail' },
    },
  },
  {
    id: 'gestor-reservas-diretas',
    category: 'hotelaria',
    name: 'Gestor de Reservas Directas',
    pain: 'Reservas que llegan por email, WhatsApp e Instagram fuera del horario de recepción, y comisiones que se quedan en las plataformas.',
    does: [
      'Responde a peticiones de disponibilidad y presupuesto en minutos.',
      'Confirma reservas directas, envía los datos de pago y lo registra en la agenda.',
      'Envía los datos de la estancia y recordatorios antes de la llegada.',
    ],
    example:
      'Una pareja pregunta por la habitación con balcón en agosto. Recibe disponibilidad, condiciones y enlace de reserva directa, sin pasar por la plataforma.',
    tools: ['Email', 'WhatsApp', 'Instagram', 'Calendario'],
    keywords: 'hotel reservas directas alojamiento booking plataformas turismo habitaciones',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Solicitud de reserva · Agosto',
      in: '¿Tenéis habitación doble con balcón del 12 al 15 de agosto?',
      steps: ['Confirma disponibilidad', 'Envía condiciones y enlace', 'Registra la reserva'],
      out: { title: 'Reserva directa hecha', detail: '4 noches · habitación doble con balcón', pill: 'Confirmado', icon: 'calendar' },
    },
  },

  /* ================================== SEGUROS ================================== */
  {
    id: 'avisador-renovacoes',
    category: 'seguros',
    name: 'Avisador de Renovaciones',
    pain: 'Pólizas que renovar todos los meses y clientes que solo descubren que han perdido la cobertura cuando la necesitan.',
    does: [
      'Ve las pólizas que se renuevan en los próximos 45 días.',
      'Prepara un resumen claro de lo que se renueva y de lo que cambia.',
      'Contacta al cliente y recoge los documentos para la renovación.',
    ],
    example:
      'El seguro multirriesgo del bar de Rui caduca en tres semanas. El agente le avisa, le explica qué cambia y le pide la factura de la luz para actualizar el capital.',
    tools: ['Email', 'WhatsApp', 'CRM', 'Sistema de seguros'],
    keywords: 'seguros pólizas renovaciones corredores mediadores cliente cobertura',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Póliza · Multirriesgo',
      in: 'Caduca en 21 días · cliente Bar Rui',
      steps: ['Ve las renovaciones próximas', 'Prepara el resumen', 'Pide los documentos'],
      out: { title: 'Renovación en marcha', detail: 'Resumen enviado · documentos pedidos', pill: 'En curso', icon: 'shield' },
    },
  },
  {
    id: 'triagem-sinistros',
    category: 'seguros',
    name: 'Triaje de Siniestros',
    pain: 'Siniestros comunicados por teléfono y email, con días perdidos pidiendo los mismos datos y fotos.',
    does: [
      'Recibe el primer contacto y recoge lo esencial: póliza, fecha, descripción y fotos.',
      'Confirma los datos y prepara el expediente para la aseguradora.',
      'Da al cliente el número de expediente y le mantiene al día en cada paso.',
    ],
    example:
      'Un cliente tiene un accidente con el coche a las 7:00 y escribe por WhatsApp. A mediodía, el expediente ya está abierto y solo tiene que confirmar los datos.',
    tools: ['WhatsApp', 'Email', 'Aseguradora', 'Drive'],
    keywords: 'seguros siniestros accidentes partes cliente aseguradora',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Cliente · Siniestro',
      in: 'He tenido un accidente con el coche esta mañana. ¿Qué hago ahora?',
      steps: ['Recoge los datos', 'Pide fotos y documentos', 'Prepara el expediente'],
      out: { title: 'Expediente preparado', detail: 'Solo falta la confirmación del cliente', pill: 'Listo', icon: 'shield' },
    },
  },

  /* =============================== SELECCIÓN DE PERSONAL Y RR. HH. =============================== */
  {
    id: 'triador-candidaturas',
    category: 'recrutamento',
    name: 'Triaje de Candidaturas',
    pain: 'Cientos de candidaturas para la misma vacante y horas respondiendo a todos de la misma manera.',
    does: [
      'Lee currículums y candidaturas y los organiza por vacante.',
      'Responde a cada candidato con una decisión o los próximos pasos.',
      'Agenda entrevistas con quienes pasan a la siguiente fase.',
    ],
    example:
      'Una clínica recibe 80 candidaturas para recepcionista. El agente responde a todas, agenda 9 entrevistas y entrega a la reclutadora la lista ordenada.',
    tools: ['Email', 'LinkedIn', 'Excel', 'Calendario'],
    keywords: 'reclutamiento selección candidaturas currículums entrevistas vacantes RR. HH. candidatos',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Candidatura · Recepcionista',
      in: 'Adjunto mi currículum para la vacante de recepcionista.',
      file: 'cv_ana.pdf',
      steps: ['Lee el currículum', 'Lo compara con la vacante', 'Responde y agenda'],
      out: { title: '9 entrevistas agendadas', detail: '80 candidaturas respondidas', pill: 'Completado', icon: 'calendar' },
    },
  },
  {
    id: 'tutor-integracao',
    category: 'recrutamento',
    name: 'Tutor de Incorporación',
    pain: 'Contratados que se echan atrás antes del primer día o que llegan sin los documentos y accesos listos.',
    does: [
      'Mantiene el contacto con cada persona contratada hasta su primer día.',
      'Pide y confirma documentos, equipamiento y accesos.',
      'Envía el plan de la primera semana y confirma la asistencia.',
    ],
    example:
      'Rita recibió la oferta el viernes. Al momento recibe la bienvenida, la lista de documentos y la invitación para el primer día a las 9:30 del lunes.',
    tools: ['WhatsApp', 'Email', 'Calendario', 'Drive'],
    keywords: 'reclutamiento RR. HH. onboarding incorporación nuevos colaboradores documentos primer día',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Nueva colaboradora · Rita',
      in: 'He recibido la oferta. ¿Tengo que enviar algo más?',
      steps: ['Confirma la documentación', 'Envía la lista de lo que falta', 'Agenda el primer día'],
      out: { title: 'Primer día confirmado', detail: 'Lunes · 09:30', pill: 'Confirmado', icon: 'calendar' },
    },
  },

  /* ============================ DISTRIBUCIÓN Y MAYORISTAS ============================ */
  {
    id: 'recolhedor-encomendas',
    category: 'distribuicao',
    name: 'Recogedor de Pedidos',
    pain: 'Pedidos de clientes en emails, PDFs y WhatsApps que alguien tiene que copiar a mano al ERP.',
    does: [
      'Lee pedidos en texto, foto o PDF.',
      'Coteja los artículos con el catálogo y confirma cantidades y stock.',
      'Registra en el ERP y responde al cliente con la confirmación.',
    ],
    example:
      'Un cliente envía a las 21:00 una foto de su lista de la compra. A las 8:00, el pedido ya está en el ERP con los artículos confirmados y los que faltan señalados.',
    tools: ['Email', 'WhatsApp', 'ERP', 'Excel'],
    keywords: 'mayoristas distribuidores pedidos ERP almacén catálogo stock',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Pedido · Restaurante El Sol',
      in: 'Te adjunto nuestro pedido semanal.',
      file: 'pedido_18.pdf',
      steps: ['Lee el pedido', 'Comprueba artículos y stock', 'Registra en el ERP'],
      out: { title: 'Pedido registrado', detail: '23 artículos · 2 pendientes señalados', pill: 'Completado', icon: 'package' },
    },
  },
  {
    id: 'cobrador-faturas',
    category: 'distribuicao',
    name: 'Cobrador de Facturas',
    pain: 'Facturas vencidas hace semanas o meses que nadie tiene tiempo de ir a cobrar.',
    does: [
      'Ve quién tiene facturas vencidas y desde hace cuánto.',
      'Envía recordatorios educados y personalizados por email o WhatsApp.',
      'Escala los casos más antiguos y te avisa cuando toca hablar con el cliente.',
    ],
    example:
      'Una distribuidora tiene 38 facturas atrasadas. El agente envía los primeros recordatorios a todos y te devuelve una lista corta de los casos que necesitan llamada.',
    tools: ['ERP', 'Email', 'WhatsApp', 'Excel'],
    keywords: 'cobros facturas vencidas pagos deudas clientes tesorería morosidad',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Factura · Ref. 2027/041',
      in: 'Venció hace 14 días. Aún no hemos recibido el pago.',
      steps: ['Confirma el retraso', 'Envía el recordatorio adecuado', 'Actualiza el estado'],
      out: { title: 'Recordatorio enviado', detail: '14 días · pago hasta el viernes', pill: 'En curso', icon: 'clock' },
    },
  },

  /* ============================= EDUCACIÓN Y FORMACIÓN ============================= */
  {
    id: 'secretario-matriculas',
    category: 'educacao',
    name: 'Secretario de Matrículas',
    pain: 'Las mismas preguntas sobre cursos, horarios y documentos de admisión todos los días.',
    does: [
      'Responde a solicitudes de información sobre cursos y horarios.',
      'Explica el proceso y envía la lista de documentos.',
      'Confirma la matrícula y agenda la entrevista o la visita al centro.',
    ],
    example:
      'Un padre pregunta por la inscripción de verano. El agente envía el programa, explica el proceso y agenda la visita al centro para el sábado.',
    tools: ['Web', 'Email', 'WhatsApp', 'Calendario'],
    keywords: 'educación formación escuela colegio matrículas inscripciones cursos alumnos estudiantes',
    demo: {
      kind: 'chat',
      channel: 'Web',
      from: 'Solicitud · Curso de verano',
      in: '¿Cómo inscribo a mi hijo en el curso de verano?',
      steps: ['Consulta el programa', 'Explica el proceso', 'Agenda la visita'],
      out: { title: 'Visita agendada', detail: 'Sábado · 10:00 · programa enviado', pill: 'Confirmado', icon: 'calendar' },
    },
  },
  {
    id: 'recuperador-alunos',
    category: 'educacao',
    name: 'Recuperador de Antiguos Alumnos',
    pain: 'Alumnos que terminaron un curso y no han vuelto a saber nada de la escuela, y nuevos cursos que necesitan grupo.',
    does: [
      'Ve quién terminó hace más de un año y tiene sentido contactar.',
      'Presenta los nuevos cursos y pregunta cuál es el próximo objetivo.',
      'Agenda reuniones con quien quiere seguir formándose.',
    ],
    example:
      'Había 340 antiguos alumnos de una escuela de idiomas. El agente presentó los cursos de otoño y agendó reuniones de inscripción con quienes respondieron.',
    tools: ['Email', 'WhatsApp', 'CRM', 'Excel'],
    keywords: 'educación formación antiguos alumnos exalumnos cursos inscripciones escuela',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Exalumna · Juana',
      in: 'Pregunta por el nuevo curso de alemán A2 de los sábados.',
      steps: ['Ve quién terminó', 'Presenta los nuevos cursos', 'Agenda la reunión'],
      out: { title: 'Reunión de inscripción', detail: 'Viernes · 18:00', pill: 'Agendado', icon: 'calendar' },
    },
  },
];
