/**
 * Dicionário de interface — PT-PT (fonte de verdade).
 *
 * Regras para os textos:
 *  - `<em>...</em>` marca a parte em itálico vermelho (o componente <Rich> trata disso).
 *  - `{placeholders}` são substituídos por `format()` — nunca os removas nas traduções.
 *  - Os arrays têm de manter exatamente o mesmo número de itens e a mesma ordem.
 *  - Os "units" (agentOne/agentMany/resultOne/resultMany) são usados para singular/plural.
 */
import type { DeepString } from './types';

const pt = {
  meta: {
    homeTitle: 'Automações com IA para empresas — PontoFinal.site by Lucca | Leiria',
    homeDescription:
      'PontoFinal.site by Lucca — automações com IA, agentes de IA, sites e landing pages para empresas. Tratamos do trabalho repetitivo. Diagnóstico gratuito e sem compromisso.',
    agentsTitle: 'Catálogo de agentes de IA — PontoFinal.site by Lucca',
    agentsDescription:
      'PontoFinal.site by Lucca — agentes de IA para contabilidade, oficinas, clínicas, hotelaria, seguros, logística e mais. Encontra o agente certo para o teu negócio e pede uma avaliação gratuita.',
  },
  common: {
    email: 'geral@pontofinal.site',
    location: 'Leiria, Portugal',
    loading: 'A carregar…',
  },
  nav: {
    agents: 'Agentes',
    services: 'Serviços',
    how: 'Como funciona',
    faq: 'Perguntas',
    contact: 'Contacto',
    cta: 'Diagnóstico gratuito',
    homeLabel: 'PontoFinal.site by Lucca — início',
    mainNav: 'Navegação principal',
    mobileNav: 'Menu móvel',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    language: 'Idioma',
    languageChoose: 'Escolher idioma',
  },
  footer: {
    tagline1: 'Automações com IA, agentes, sites e landing pages.',
    tagline2: 'Feitos em Leiria, a trabalhar para todo o mundo.',
    navTitle: 'Navegar',
    navAgents: 'Agentes de IA',
    contactTitle: 'Contacto',
    legalTitle: 'Legal',
    terms: 'Termos e Condições',
    privacy: 'Política de Privacidade',
    admin: 'Admin',
    rights: '© 2026 PontoFinal.site by Lucca. Todos os direitos reservados.',
    support: 'Suporte:',
  },
  pipeline: {
    steps: ['Pedido novo no site', 'A IA responde e pergunta', 'Cliente qualificado', 'Reunião marcada'],
    aria: 'Exemplo de uma automação a trabalhar: entra um pedido no site, a IA responde, o cliente fica qualificado e a reunião é marcada.',
    live: 'A trabalhar por ti',
    badge: 'AUTOMAÇÕES · AGENTES · SITES ·',
    m1Who: 'Ana Martins',
    m1From: 'Pedido pelo site',
    m1Text: '«Olá! Queria um orçamento para pintar um apartamento T2.»',
    aiName: 'Assistente IA',
    aiStatus: 'A responder agora',
    aiText: '«Claro, Ana! Em que zona é e para quando precisas?»',
    qualified: 'Qualificado',
    recName: 'Ana Martins',
    recServiceLabel: 'Serviço',
    recService: 'Pintura · T2',
    recZoneLabel: 'Zona',
    recZone: 'Leiria',
    recWhenLabel: 'Quando',
    recWhen: 'Este mês',
    eventTitle: 'Visita marcada',
    eventWhen: 'Quinta-feira · 10:30',
    eventWho: 'Ana Martins · Pintura T2',
  },
  visuals: {
    flow: {
      email: 'Email',
      form: 'Formulário',
      whatsapp: 'WhatsApp',
      crm: 'CRM',
      report: 'Relatório',
    },
    chat: ['Têm vaga para amanhã às 10h?', 'Temos sim! Queres que reserve?', 'Sim, por favor.', 'Reservado. Até amanhã às 10h!'],
    site: {
      url: 'oficina-joao.pt',
      tabs: ['Início', 'Serviços', 'Contactos'],
    },
    landing: {
      cta: 'Quero saber mais',
      done: 'Pedido enviado',
    },
  },
  home: {
    h1a: 'O trabalho',
    h1b: 'chato fica',
    h1c: 'com a <em>IA</em>.',
    sub: 'Criamos automações, agentes de IA, sites e landing pages feitos à medida do teu negócio. Trabalham por ti 24 horas por dia.',
    cta1: 'Pedir diagnóstico gratuito',
    cta2: 'Ver serviços',
    marquee: ['Automações com IA', 'Agentes de IA', 'Sites', 'Landing pages', 'Ferramentas internas'],
    servicesTitle1: 'Do trabalho repetitivo',
    servicesTitle2: 'ao site que vende.',
    servicesLead:
      'Podes começar por uma coisa ou juntar tudo. Cada projeto é desenhado à medida do teu negócio — sem pacotes genéricos, sem complicações.',
    cardA: {
      title: 'Automações com IA',
      desc: 'Ligamos as ferramentas que já usas e pomos a IA a tratar do trabalho repetitivo: respostas, propostas, relatórios e follow-ups.',
      tags: ['Respostas automáticas', 'Relatórios', 'Propostas', 'Follow-ups'],
    },
    cardB: {
      title: 'Agentes de IA',
      desc: 'Assistentes que respondem, qualificam e marcam reuniões no teu site e no WhatsApp. A qualquer hora, sem deixar ninguém à espera.',
      tags: ['Site', 'WhatsApp', 'Marcações'],
      link: 'Ver catálogo de agentes',
    },
    cardC: {
      title: 'Sites para negócios',
      desc: 'Sites rápidos, bonitos e feitos para passar confiança a quem te visita — e para aparecer no Google.',
      tags: ['Design à medida', 'Rápidos no telemóvel', 'SEO incluído'],
    },
    cardD: {
      title: 'Landing pages',
      desc: 'Páginas focadas num único objetivo: transformar quem clica em cliente. Perfeitas para anúncios, campanhas e lançamentos.',
      tags: ['Campanhas', 'Anúncios', 'Lançamentos'],
    },
    alsoBefore: 'Também construímos ',
    alsoStrong: 'ferramentas internas',
    alsoAfter: ' à medida: painéis, CRMs, calculadoras e geradores.',
    alsoLink: 'Falar do meu projeto',
    processTitle1: 'Simples do início',
    processTitle2: 'ao fim.',
    processLead: 'Do primeiro contacto à automação a trabalhar por ti. Sem complicações e sem surpresas.',
    process: [
      {
        title: 'Diagnóstico gratuito',
        text: 'Conversamos sobre o teu negócio e descobrimos onde estás a perder tempo. Sem custo e sem compromisso.',
      },
      {
        title: 'Plano e orçamento',
        text: 'Desenhamos a solução certa para o teu caso e enviamos um orçamento fechado. Sem surpresas.',
      },
      {
        title: 'Construção e integração',
        text: 'Construímos, ligamos às tuas ferramentas e testamos contigo até estar tudo a funcionar.',
      },
      {
        title: 'Lançamento e acompanhamento',
        text: 'Pomos tudo a trabalhar e ficamos por perto para afinar, atualizar e dar suporte.',
      },
    ],
    faqTitle1: 'Perguntas',
    faqTitle2: 'frequentes.',
    faqLeadBefore: 'Ficou alguma dúvida? Escreve-nos para ',
    faqLeadAfter: '.',
    contactTitle: 'Vamos pôr a <em>IA</em> a trabalhar para ti?',
    contactLead:
      'Conta-nos o que te tira tempo. O diagnóstico é gratuito e sem compromisso — respondemos o mais rápido possível.',
    contactPoints: ['Diagnóstico gratuito', 'Orçamento fechado, sem surpresas', 'Sem compromisso'],
    locationNote: 'Leiria, Portugal · a trabalhar em todo o mundo',
  },
  compare: {
    title1: 'Antes perdias horas.',
    title2: 'Agora é automático.',
    groupLabel: 'Comparar antes e depois da automação',
    before: 'Antes',
    after: 'Depois',
    beforeItems: [
      'Respondes às mesmas perguntas todo o dia.',
      'Coplas dados entre o email, o Excel e o CRM.',
      'Os pedidos esperam horas por uma resposta.',
      'Relatórios e propostas levam uma tarde inteira.',
    ],
    afterItems: [
      'A IA responde em segundos, a qualquer hora.',
      'Os dados entram sozinhos onde precisam de estar.',
      'Cada pedido é respondido e encaminhado na hora.',
      'Relatórios e propostas saem prontos, sem tocares num dedo.',
    ],
  },
  faq: [
    {
      q: 'Quanto custa automatizar o meu negócio?',
      a: 'Depende do que precisas. O diagnóstico é gratuito: analisamos o teu caso e enviamos um orçamento fechado, sem surpresas.',
    },
    {
      q: 'Quanto tempo demora a ficar pronto?',
      a: 'Depois do diagnóstico recebes um prazo concreto. A maioria dos projetos fica a funcionar em poucas semanas.',
    },
    {
      q: 'Preciso de saber programar?',
      a: 'Não. Tratamos de tudo: desenhamos, construímos, ligamos às ferramentas que já usas e ficamos por perto para dar suporte.',
    },
    {
      q: 'Funciona com as ferramentas que já uso?',
      a: 'Sim. Ligamos as automações às ferramentas do dia a dia — WhatsApp, email, folhas de cálculo, calendários e CRMs.',
    },
    {
      q: 'Já tenho um site. Isso é um problema?',
      a: 'Não. Podemos melhorar o que já tens, criar um site novo ou fazer apenas uma landing page para uma campanha.',
    },
    {
      q: 'O que acontece depois de enviar o formulário?',
      a: 'Entramos em contacto para perceber o teu negócio e marcamos o diagnóstico gratuito. Sem compromisso.',
    },
  ],
  form: {
    nameLabel: 'Nome e empresa',
    namePlaceholder: 'Ex.: Ana Martins — Oficina Martins',
    methodLabel: 'Como preferes ser contactado?',
    phone: 'Telefone',
    email: 'E-mail',
    phonePlaceholder: 'Ex.: 912 345 678',
    emailPlaceholder: 'Ex.: ana@empresa.pt',
    phoneSr: 'Telefone ou WhatsApp',
    emailSr: 'E-mail',
    error: 'Não foi possível enviar o formulário. Tenta novamente ou escreve para geral@pontofinal.site.',
    sending: 'A enviar…',
  },
  contactForm: {
    legend: 'O que precisas?',
    svcAutomations: 'Automações com IA',
    svcAgent: 'Agentes de IA',
    svcSite: 'Site',
    svcLanding: 'Landing page',
    svcUnsure: 'Ainda não sei',
    descLabel: 'O que te tira mais tempo?',
    descPlaceholder:
      'Ex.: respondo às mesmas perguntas por WhatsApp todo o dia e passo os dados para o Excel à mão.',
    submit: 'Pedir diagnóstico gratuito',
    successTitle: 'Recebemos o teu pedido.',
    successText: 'Entramos em contacto o mais rápido possível. Obrigado!',
    reset: 'Enviar outro pedido',
  },
  agentDemo: {
    statusNew: 'Novo pedido',
    statusWorking: 'A trabalhar',
    statusDone: 'Concluído',
    agentWorking: 'Agente a trabalhar',
  },
  agentForm: {
    chosen: 'Agente escolhido',
    selectLabel: 'Que agente te interessa?',
    generalOption: 'Ainda não sei — quero uma avaliação geral',
    descLabel: 'Como funciona hoje esse processo?',
    descPlaceholder:
      'Ex.: recebo as faturas por email, lanço-as à mão no ERP e perco horas no fecho do mês.',
    submitFixed: 'Pedir avaliação para a minha empresa',
    submitGeneric: 'Pedir avaliação gratuita',
    successTitle: 'Recebemos o teu pedido.',
    successAgent:
      'Vamos analisar o teu processo e dizer-te se este agente é o certo para a tua empresa. Entramos em contacto o mais rápido possível.',
    successGeneric:
      'Vamos analisar o teu caso e dizer-te qual é o agente certo para a tua empresa. Entramos em contacto o mais rápido possível.',
    close: 'Fechar',
    reset: 'Enviar outro pedido',
  },
  agents: {
    kicker: 'Catálogo de agentes de IA',
    h1a: 'A dor do teu',
    h1b: 'negócio tem',
    h1c: '<em>agente</em>.',
    sub: '{n} agentes para os problemas chatos que se repetem todos os dias em cada setor. Encontra o teu, vê o exemplo e pede uma avaliação para a tua empresa.',
    ctaExplore: 'Explorar o catálogo',
    ctaHow: 'Como funciona',
    note: 'Sem preços de tabela: primeiro percebemos o teu caso, depois dizemos quanto custa.',
    badge: 'AGENTES · CATÁLOGO · IA ·',
    finder: {
      live: 'À procura do agente certo',
      aria: 'Pesquisa no catálogo: «{q}» encontra {agent}.',
      scanning: 'A analisar {n} agentes',
      found: 'Encontrado',
      footLeft: '{n} agentes · pesquisa por setor ou problema',
      footRight: 'Ex.: «orçamentos»',
      queries: ['oficina', 'faturas', 'marcações', 'reservas'],
    },
    catalogTitle: 'Encontra o teu <em>agente</em>.',
    catalogLead:
      'Pesquisa pelo setor ou pelo problema. Por exemplo: «faturas», «marcações» ou «orçamentos».',
    searchLabel: 'Pesquisar agentes por setor ou problema',
    searchPlaceholder: 'Pesquisa por setor ou problema. Ex.: faturas, marcações, orçamentos',
    searchPlaceholderShort: 'Setor ou problema. Ex.: faturas',
    searchClear: 'Limpar pesquisa',
    filterLabel: 'Filtrar por setor',
    all: 'Todos',
    units: {
      agentOne: 'agente',
      agentMany: 'agentes',
      resultOne: 'resultado',
      resultMany: 'resultados',
    },
    countAll: '{shown} de {total} agentes',
    forQuery: 'para «{q}»',
    groupKicker: 'Setor {n}',
    cardLabel: 'O que o agente faz',
    exampleLabel: 'Exemplo',
    cardCta: 'Pedir avaliação',
    toolsAria: 'Ferramentas',
    emptyTitle: 'Nenhum agente encontrado.',
    emptyFor: 'Nenhum agente encontrado para «{q}».',
    emptyIn: 'Nenhum agente encontrado em {cat}.',
    emptyForIn: 'Nenhum agente encontrado em {cat} para «{q}».',
    emptyBody:
      'Pode ser que a tua dor ainda não tenha nome no catálogo — mas se é trabalho repetitivo, provavelmente dá para automatizar. Conta-nos o teu caso.',
    emptyCta: 'Pedir uma avaliação',
    emptyClear: 'Limpar pesquisa',
    howTitle: 'Da pesquisa ao agente a <em>trabalhar</em>.',
    howLead:
      'Quatro passos simples. Sem pacotes fechados e sem surpresas: o agente é desenhado à volta do teu processo.',
    howSteps: [
      {
        title: 'Escolhe o agente',
        text: 'Pesquisa pelo teu setor ou pela dor. Vê o exemplo animado, o que o agente faz e com que ferramentas trabalha.',
      },
      {
        title: 'Pede a avaliação',
        text: 'Conta-nos como funciona hoje o teu processo. A avaliação é gratuita e sem compromisso.',
      },
      {
        title: 'Desenhamos para ti',
        text: 'Analisamos o teu caso e afinamos o agente: regras, ferramentas, acessos e limites.',
      },
      {
        title: 'Fica a trabalhar',
        text: 'Testamos contigo, ligamos tudo às tuas ferramentas e ficamos por perto para afinar o que for preciso.',
      },
    ],
    trustKicker: 'O que fica sempre do teu lado',
    trust: [
      {
        title: 'Aprovação humana onde é preciso',
        text: 'Pagamentos, envios legais ou dados sensíveis só avançam com o teu OK.',
      },
      {
        title: 'Trabalha com o que já usas',
        text: 'WhatsApp, email, Excel, agenda e o teu software de gestão.',
      },
      {
        title: 'Acessos autorizados por ti',
        text: 'O agente liga-se às ferramentas da tua empresa com as permissões que definires.',
      },
      {
        title: 'Registo de tudo o que faz',
        text: 'Cada ação fica registada para veres o que aconteceu e poderes corrigir.',
      },
    ],
    evalTitle: 'Diz-nos qual é a dor. Nós dizemos qual é o <em>agente</em>.',
    evalLead:
      'Preenche o formulário. Analisamos o teu processo, confirmamos se este agente é o certo — ou se há outro melhor — e dizemos-te como ficaria para a tua empresa.',
    evalPoints: [
      'Avaliação gratuita e sem compromisso',
      'Resposta personalizada ao teu processo',
      'O agente é afinado à tua empresa',
    ],
    evalLocation: 'Leiria, Portugal · a trabalhar em todo o mundo',
    modalKicker: 'Avaliação para a tua empresa',
    modalClose: 'Fechar',
  },
};

export default pt;
export type Messages = DeepString<typeof pt>;
