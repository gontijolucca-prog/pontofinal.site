/**
 * Catálogo de agentes — PontoFinal.site
 *
 * Cada agente é um exemplo de trabalho que um agente de IA pode fazer
 * por um negócio. As descrições são exemplos ilustrativos, não
 * promessas de resultados. Sem preços: a avaliação é feita caso a caso.
 */

export type DemoKind = 'chat' | 'mail' | 'sheet' | 'form' | 'review';

export type DemoIcon =
  | 'check'
  | 'calendar'
  | 'doc'
  | 'mail'
  | 'star'
  | 'package'
  | 'truck'
  | 'clock'
  | 'chart'
  | 'shield';

export type AgentDemoData = {
  kind: DemoKind;
  channel: string;
  from: string;
  in: string;
  file?: string;
  steps: [string, string, string];
  out: { title: string; detail: string; pill: string; icon: DemoIcon };
};

export type Agent = {
  id: string;
  category: string;
  name: string;
  pain: string;
  does: [string, string, string];
  example: string;
  tools: string[];
  keywords: string;
  demo: AgentDemoData;
};

export type AgentCategory = {
  id: string;
  name: string;
  who: string;
};

export const CATEGORIES: AgentCategory[] = [
  { id: 'contabilidade', name: 'Contabilidade', who: 'Escritórios de contabilidade, contabilistas e TOCs.' },
  { id: 'oficinas', name: 'Oficinas auto', who: 'Oficinas, bate-chapas, centros de inspeção e stands.' },
  { id: 'clinicas', name: 'Clínicas e saúde', who: 'Clínicas, consultórios, fisioterapia e medicina dentária.' },
  { id: 'imobiliarias', name: 'Imobiliárias', who: 'Imobiliárias, consultores independentes e mediadoras.' },
  { id: 'restaurantes', name: 'Restaurantes', who: 'Restaurantes, cafés, bares e espaços de eventos.' },
  { id: 'retalho', name: 'Retalho e e-commerce', who: 'Lojas de rua, lojas online e marcas de produto.' },
  { id: 'advogados', name: 'Advogados', who: 'Sociedades de advogados, advogados e solicitadores.' },
  { id: 'ginasios', name: 'Ginásios', who: 'Ginásios, estúdios, personal trainers e boxes.' },
  { id: 'construcao', name: 'Construção e obras', who: 'Empreiteiros, arquitetos e gabinetes de projetos.' },
  { id: 'marketing', name: 'Marketing e web', who: 'Agências, freelancers e consultores de marketing.' },
  { id: 'logistica', name: 'Logística', who: 'Transportadoras, agências de carga e distribuidores.' },
  { id: 'farmacias', name: 'Farmácias', who: 'Farmácias comunitárias e parafarmácias.' },
  { id: 'hotelaria', name: 'Hotelaria e turismo', who: 'Hotéis, alojamento local, hostels e experiências.' },
  { id: 'seguros', name: 'Seguros', who: 'Corretores, agências e mediadores de seguros.' },
  { id: 'recrutamento', name: 'Recrutamento e RH', who: 'Agências de recrutamento, consultoras de RH e equipas de recrutamento.' },
  { id: 'distribuicao', name: 'Distribuição e grossistas', who: 'Grossistas, distribuidores e empresas de revenda.' },
  { id: 'educacao', name: 'Educação e formação', who: 'Escolas, centros de formação, explicadores e escolas de condução.' },
];

export const AGENTS: Agent[] = [
  /* ============================ CONTABILIDADE ============================ */
  {
    id: 'lancador-faturas',
    category: 'contabilidade',
    name: 'Lançador de Faturas',
    pain: 'Centenas de faturas de fornecedores para ler, classificar e lançar uma a uma, todos os meses.',
    does: [
      'Lê faturas e recibos que chegam por email ou WhatsApp.',
      'Extrai NIF, data, IVA e classifica cada documento.',
      'Lança no ERP e deixa as dúvidas numa lista para reveres.',
    ],
    example:
      'Chega um lote de 40 faturas ao email do escritório. O agente lança as 37 certas e põe as 3 duvidosas à espera de um clique.',
    tools: ['Email', 'WhatsApp', 'ERP', 'PDF'],
    keywords: 'faturas recibos fornecedores IVA lançamentos ERP classificação documentos contabilista TOC',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Fornecedor · Lote de março',
      in: 'Faturas de março em anexo. Bom trabalho!',
      file: '40 faturas · PDF',
      steps: ['Lê e extrai os dados', 'Classifica por conta', 'Lança no ERP'],
      out: { title: '37 faturas lançadas', detail: '3 duvidosas à espera de revisão', pill: 'Concluído', icon: 'doc' },
    },
  },
  {
    id: 'perseguidor-documentos',
    category: 'contabilidade',
    name: 'Perseguidor de Documentos',
    pain: 'Andar atrás dos clientes por faturas e documentos em falta — sempre os mesmos pedidos, sempre à mão.',
    does: [
      'Vê quem ainda não enviou os documentos do mês.',
      'Envia um pedido claro por email ou WhatsApp, com a lista do que falta.',
      'Faz lembrete ao fim de dois dias e avisa-te quando estiver completo.',
    ],
    example:
      'A Dona Fernanda não mandou três faturas. Recebe a lista, recebe o lembrete, e tu recebes um aviso quando o dossiê fica completo.',
    tools: ['Email', 'WhatsApp', 'Excel', 'ERP'],
    keywords: 'documentos em falta clientes faturas lembrete cobrança dossier fecho contabilista',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Dona Fernanda · Cliente',
      in: 'Boa tarde, o que é que falta enviar?',
      steps: ['Confirma o que falta', 'Envia a lista certa', 'Avisa quando chega'],
      out: { title: 'Dossiê completo', detail: '3 de 3 documentos recebidos', pill: 'Concluído', icon: 'check' },
    },
  },
  {
    id: 'conciliador-extratos',
    category: 'contabilidade',
    name: 'Conciliador de Extratos',
    pain: 'Finais de mês a cruzar o extrato do banco com os lançamentos, linha a linha, num Excel.',
    does: [
      'Lê o extrato bancário em PDF ou Excel.',
      'Cruza cada movimento com as faturas e os lançamentos.',
      'Mostra as diferenças e sugere o lançamento certo.',
    ],
    example:
      'O extrato de 214 linhas é confrontado com o ERP em minutos. Ficam 4 diferenças para reveres — e mais nada.',
    tools: ['PDF', 'Excel', 'ERP', 'Banco'],
    keywords: 'extrato bancário conciliação banco movimentos lançamentos ERP fecho contas',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Banco · Extrato de fevereiro',
      in: 'extrato_fevereiro.xlsx',
      file: '214 movimentos',
      steps: ['Lê o extrato', 'Cruza com o ERP', 'Marca as diferenças'],
      out: { title: 'Extrato conciliado', detail: '210 linhas certas · 4 diferenças para rever', pill: 'Concluído', icon: 'check' },
    },
  },

  /* ============================== OFICINAS AUTO ============================== */
  {
    id: 'orcamentista-oficina',
    category: 'oficinas',
    name: 'Orçamentista de Reparações',
    pain: 'Orçamentos que levam uma tarde inteira: procurar peças, confirmar preços e escrever tudo.',
    does: [
      'Recebe o pedido com matrícula, modelo e fotos do dano.',
      'Identifica a reparação, as peças e os tempos de mão de obra.',
      'Prepara o orçamento e envia-o para aprovação.',
    ],
    example:
      'Às 22h, um cliente pergunta quanto custa trocar a embraiagem do Golf dele. Às 8h da manhã, o orçamento está pronto a enviar.',
    tools: ['WhatsApp', 'Email', 'Tabela de peças', 'PDF'],
    keywords: 'orçamento reparação peças mecânica oficina automóvel carro viatura embraiagem',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Rui · Cliente',
      in: 'Quanto custa trocar a embraiagem de um Golf 1.6 TDI?',
      steps: ['Identifica o modelo', 'Procura peças e tempo', 'Monta o orçamento'],
      out: { title: 'Orçamento pronto', detail: 'Embraiagem · peças e mão de obra', pill: 'Enviado', icon: 'doc' },
    },
  },
  {
    id: 'avisador-revisoes',
    category: 'oficinas',
    name: 'Avisador de Revisões',
    pain: 'Clientes que se esquecem da revisão e da inspeção — e a oficina que perde o serviço.',
    does: [
      'Cruza o histórico de trabalhos com os prazos de revisão e inspeção.',
      'Avisa o cliente por WhatsApp com a data certa.',
      'Propõe horários, confirma a marcação e lembra na véspera.',
    ],
    example:
      'O carro do Sr. António faz 15.000 km desde a última revisão. Recebe um WhatsApp, escolhe quinta-feira às 9h e a marcação aparece na agenda.',
    tools: ['WhatsApp', 'SMS', 'Agenda', 'Excel'],
    keywords: 'revisão inspeção automóvel IPO manutenção marcações lembretes oficina',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agente · Oficina',
      in: 'Sr. António, está na hora da revisão do seu carro. Quer marcar?',
      steps: ['Vê o histórico', 'Propõe dias livres', 'Marca e lembra'],
      out: { title: 'Revisão marcada', detail: 'Quinta-feira · 09:00', pill: 'Confirmado', icon: 'calendar' },
    },
  },
  {
    id: 'seguidor-orcamentos',
    category: 'oficinas',
    name: 'Seguidor de Orçamentos',
    pain: 'Orçamentos enviados que ficam sem resposta e arrefecem na gaveta.',
    does: [
      'Vê quem recebeu orçamento e não respondeu.',
      'Manda uma mensagem curta a perguntar se quer avançar.',
      'Regista a resposta e avisa-te só dos casos que pedem conversa.',
    ],
    example:
      'Dos 14 orçamentos da semana, 9 estavam parados. O agente falou com todos e marcou duas reparações para segunda-feira.',
    tools: ['WhatsApp', 'Email', 'CRM'],
    keywords: 'orçamentos follow-up seguimento propostas clientes resposta oficina',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agente · Oficina',
      in: 'Boa tarde, Joana. Ficou alguma dúvida sobre o orçamento?',
      steps: ['Lista os parados', 'Pergunta sem pressionar', 'Marca quem quer avançar'],
      out: { title: '2 reparações marcadas', detail: '9 orçamentos acompanhados', pill: 'Concluído', icon: 'calendar' },
    },
  },

  /* ============================ CLÍNICAS E SAÚDE ============================ */
  {
    id: 'recepcionista-clinica',
    category: 'clinicas',
    name: 'Recepcionista 24 Horas',
    pain: 'O telefone toca enquanto estás em consulta. Ao fim do dia, há chamadas perdidas e marcações por fazer.',
    does: [
      'Responde a WhatsApp, chamadas e mensagens do site.',
      'Tira dúvidas sobre horários e preparação das consultas.',
      'Marca, remarca e cancela na tua agenda.',
    ],
    example:
      'Às 21h, uma doente pergunta se pode levar os exames todos. O agente responde, esclarece e marca a consulta para terça às 10h30.',
    tools: ['WhatsApp', 'Telefone', 'Agenda', 'Site'],
    keywords: 'marcações consultas clínica dentista médico fisioterapia recepção telefone agenda',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Marta · Doente',
      in: 'Boa noite, dá para marcar consulta esta semana?',
      steps: ['Vê a agenda', 'Propõe horários', 'Confirma a marcação'],
      out: { title: 'Consulta marcada', detail: 'Terça-feira · 10:30', pill: 'Confirmado', icon: 'calendar' },
    },
  },
  {
    id: 'cacador-faltas',
    category: 'clinicas',
    name: 'Caçador de Faltas',
    pain: 'Doentes que faltam à consulta e deixam a vaga vazia — muitas vezes, sem avisar.',
    does: [
      'Confirma cada consulta 48 horas antes.',
      'Se alguém cancelar, avisa quem está na lista de espera.',
      'Preenche a vaga e atualiza a agenda.',
    ],
    example:
      'Caiu uma consulta das 15h. O agente avisou três pessoas da lista de espera; a primeira respondeu em dois minutos e ficou com a vaga.',
    tools: ['WhatsApp', 'SMS', 'Agenda'],
    keywords: 'faltas consultas cancelamentos lista de espera confirmações clínica agenda',
    demo: {
      kind: 'chat',
      channel: 'SMS',
      from: 'Agenda · Cancelamento',
      in: 'Cancelaram a consulta das 15:00. Há 3 pessoas em espera.',
      steps: ['Confirma a vaga livre', 'Avisa a lista de espera', 'Marca a primeira resposta'],
      out: { title: 'Vaga preenchida', detail: '15:00 · resposta em 2 minutos', pill: 'Resolvido', icon: 'calendar' },
    },
  },
  {
    id: 'recuperador-pacientes',
    category: 'clinicas',
    name: 'Recuperador de Pacientes',
    pain: 'Doentes que deixaram de vir e de que ninguém se volta a lembrar.',
    does: [
      'Identifica quem não volta há mais de seis meses.',
      'Envia uma mensagem pessoal sobre a consulta de seguimento.',
      'Marca quem responde e dá-te a lista dos recuperados.',
    ],
    example:
      'Havia 120 doentes sem consulta há mais de um ano. O agente falou com todos em nome da clínica e marcou as primeiras consultas de seguimento.',
    tools: ['WhatsApp', 'Email', 'Agenda'],
    keywords: 'pacientes inativos consultas seguimento rastreio retorno clínica saúde',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agente · Clínica',
      in: 'Olá, Sr. Nuno. Quer marcar a consulta de seguimento?',
      steps: ['Vê quem falta há meses', 'Escreve uma mensagem pessoal', 'Marca quem responde'],
      out: { title: 'Consulta de seguimento', detail: 'Quarta-feira · 11:00', pill: 'Marcado', icon: 'calendar' },
    },
  },

  /* ============================== IMOBILIÁRIAS ============================== */
  {
    id: 'qualificador-leads',
    category: 'imobiliarias',
    name: 'Qualificador de Leads',
    pain: 'Anúncios com dezenas de contactos por dia e consultores a correr atrás dos que não têm interesse.',
    does: [
      'Responde em segundos a cada contacto de portais e redes.',
      'Pergunta o essencial: zona, orçamento, prazo e financiamento.',
      'Marca a visita com o consultor certo e envia a ficha preenchida.',
    ],
    example:
      'Às 23h, o Sr. Paulo pergunta pelo T2 do anúncio. Recebe resposta na hora, diz que tem financiamento pré-aprovado e fica com visita marcada para sábado.',
    tools: ['Portais', 'WhatsApp', 'Email', 'Calendário'],
    keywords: 'leads imobiliária anúncios visitas qualificação compradores arrendamento portais',
    demo: {
      kind: 'chat',
      channel: 'Site',
      from: 'Paulo · Anúncio do T2',
      in: 'Boa noite, o T2 ainda está disponível?',
      steps: ['Responde na hora', 'Qualifica em 4 perguntas', 'Marca a visita'],
      out: { title: 'Visita marcada', detail: 'Sábado · 11:00 · Consultor João', pill: 'Qualificado', icon: 'calendar' },
    },
  },
  {
    id: 'escritor-anuncios',
    category: 'imobiliarias',
    name: 'Escritor de Anúncios',
    pain: 'O mesmo imóvel para publicar em cinco portais, com descrições sempre por acabar.',
    does: [
      'Recebe fotos, área, quartos e localização do imóvel.',
      'Escreve título e descrição para cada portal e para as redes.',
      'Publica no site e deixa tudo pronto a copiar ou agendar.',
    ],
    example:
      'Chegam 24 fotos de um T3 na Marinha Grande. Em minutos há descrição para o portal, post para o Instagram e texto para o email.',
    tools: ['Fotos', 'Portais', 'Instagram', 'Site'],
    keywords: 'anúncios imóveis descrições fotos portais redes sociais imobiliária marketing',
    demo: {
      kind: 'form',
      channel: 'Website · Imóvel',
      from: 'T3 · Marinha Grande',
      in: '24 fotos · 112 m² · 3 quartos · garagem',
      steps: ['Lê os dados e as fotos', 'Escreve para cada canal', 'Publica e agenda'],
      out: { title: 'Anúncio publicado', detail: 'Portal · Instagram · site', pill: 'Pronto', icon: 'doc' },
    },
  },
  {
    id: 'documentos-escritura',
    category: 'imobiliarias',
    name: 'Colecionador de Documentos',
    pain: 'Faltam sempre documentos para a escritura e passas a vida a pedir os mesmos papéis.',
    does: [
      'Lista os documentos que faltam a cada parte.',
      'Pede-os por WhatsApp ou email e explica como obter.',
      'Confirma cada um e avisa toda a gente quando o dossiê está pronto.',
    ],
    example:
      'O comprador já tem a certidão e a caderneta; falta-lhe a licença de utilização. O agente pede, explica onde a tirar e avisa quando chega.',
    tools: ['WhatsApp', 'Email', 'Drive', 'PDF'],
    keywords: 'documentos escritura certidões licenças caderneta dossiê imobiliária compra venda',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Comprador · Sr. Vítor',
      in: 'Já enviei a certidão e a caderneta. O que falta?',
      file: 'certidao.pdf',
      steps: ['Confere a checklist', 'Pede o que falta', 'Guarda na pasta certa'],
      out: { title: 'Dossiê quase pronto', detail: 'Falta só a licença de utilização', pill: 'Em curso', icon: 'doc' },
    },
  },

  /* ============================== RESTAURANTES ============================== */
  {
    id: 'gestor-reservas',
    category: 'restaurantes',
    name: 'Gestor de Reservas',
    pain: 'Mensagens de reservas por WhatsApp e Instagram enquanto a sala está cheia.',
    does: [
      'Responde a pedidos de reserva a qualquer hora.',
      'Confirma disponibilidade e anota a mesa na agenda.',
      'Envia a confirmação com horário e localização.',
    ],
    example:
      'Num sábado às 20h, chegam quatro pedidos de reserva por Instagram. O agente confirma os quatro, organiza as mesas e manda a confirmação.',
    tools: ['WhatsApp', 'Instagram', 'Agenda', 'Mapa de mesas'],
    keywords: 'reservas restaurante mesas WhatsApp Instagram marcações sala',
    demo: {
      kind: 'chat',
      channel: 'Instagram',
      from: 'Inês · Reserva',
      in: 'Têm mesa para 4 pessoas hoje às 20h30?',
      steps: ['Consulta a agenda', 'Vê a mesa livre', 'Confirma os detalhes'],
      out: { title: 'Mesa confirmada', detail: 'Hoje · 20:30 · 4 pessoas', pill: 'Confirmado', icon: 'calendar' },
    },
  },
  {
    id: 'respostas-avaliacoes',
    category: 'restaurantes',
    name: 'Gestor de Avaliações',
    pain: 'Avaliações no Google e no TripAdvisor sem resposta — ou sempre a mesma frase copiada.',
    does: [
      'Lê cada nova avaliação e o tom de quem a escreveu.',
      'Responde em nome do restaurante, com a voz da casa.',
      'Sinaliza problemas repetidos e pede avaliação a clientes satisfeitos.',
    ],
    example:
      'Uma crítica sobre a espera às sextas-feiras recebe uma resposta educada e uma sugestão concreta. O dono recebe um alerta: «é a terceira vez este mês».',
    tools: ['Google', 'TripAdvisor', 'Instagram'],
    keywords: 'avaliações reviews Google TripAdvisor respostas restaurante reputação',
    demo: {
      kind: 'review',
      channel: 'Google · Avaliação',
      from: 'Cliente · 2 estrelas',
      in: 'A comida era ótima, mas esperámos 40 minutos pela mesa.',
      steps: ['Lê a avaliação', 'Escreve a resposta certa', 'Alerta sobre padrões'],
      out: { title: 'Resposta publicada', detail: 'Tom da casa, sem frases feitas', pill: 'Publicado', icon: 'star' },
    },
  },
  {
    id: 'confirmador-reservas',
    category: 'restaurantes',
    name: 'Confirmador de Reservas',
    pain: 'Mesas vazias por quem reservou e não apareceu.',
    does: [
      'Confirma a reserva 24 horas antes por WhatsApp.',
      'Se não houver resposta, lembra uma vez e liberta a mesa.',
      'Preenche a mesa com quem está na lista de espera.',
    ],
    example:
      'Um grupo de seis não confirma até ao meio-dia. O agente liberta a mesa e avisa a próxima pessoa da lista, que aceita em minutos.',
    tools: ['WhatsApp', 'SMS', 'Agenda'],
    keywords: 'reservas confirmação no-show mesas lista de espera restaurante',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agente · Restaurante',
      in: 'Confirma a reserva de hoje às 20h para 6 pessoas?',
      steps: ['Pede confirmação', 'Liberta se não responder', 'Ocupa com a lista'],
      out: { title: 'Mesa preenchida', detail: '20:00 · grupo de 6 confirmado', pill: 'Resolvido', icon: 'calendar' },
    },
  },

  /* ============================ RETALHO E E-COMMERCE ============================ */
  {
    id: 'suporte-encomendas',
    category: 'retalho',
    name: 'Suporte de Encomendas',
    pain: '«Onde está a minha encomenda?» repetido dezenas de vezes por dia, por email, WhatsApp e redes.',
    does: [
      'Consulta o estado real da encomenda no teu sistema.',
      'Responde com o número de rastreio e a data prevista.',
      'Trata trocas e devoluções e avisa-te dos atrasos.',
    ],
    example:
      'A cliente pergunta pela encomenda 4821. O agente vê que está retida na transportadora, explica-lhe porquê e avisa-a assim que sair.',
    tools: ['Email', 'WhatsApp', 'Instagram', 'Sistema de encomendas'],
    keywords: 'encomendas suporte cliente rastreio devoluções trocas e-commerce loja online',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Sofia · Cliente',
      in: 'Onde está a minha encomenda? Já devia ter chegado.',
      steps: ['Consulta a encomenda', 'Vê o estado real', 'Responde com rastreio'],
      out: { title: 'Resposta enviada', detail: 'Encomenda 4821 · chega amanhã', pill: 'Concluído', icon: 'package' },
    },
  },
  {
    id: 'repositor-catalogo',
    category: 'retalho',
    name: 'Repositor de Catálogo',
    pain: 'Infinitas tabelas de fornecedores para atualizar preços, stock e descrições produto a produto.',
    does: [
      'Recebe a tabela do fornecedor em Excel ou PDF.',
      'Atualiza preços, stock e descrições no catálogo.',
      'Marca roturas e sugere o que repor.',
    ],
    example:
      'O fornecedor envia a tabela nova de 600 artigos. O catálogo fica atualizado e a lista de roturas chega-te pronta.',
    tools: ['Excel', 'PDF', 'Loja online', 'ERP'],
    keywords: 'catálogo produtos stocks preços fornecedores tabelas importação loja online',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Fornecedor · Tabela nova',
      in: 'tabela_precos_2027.xlsx',
      file: '600 artigos',
      steps: ['Lê a tabela', 'Compara com a loja', 'Atualiza o catálogo'],
      out: { title: '600 artigos atualizados', detail: '12 roturas sinalizadas', pill: 'Concluído', icon: 'package' },
    },
  },
  {
    id: 'recuperador-carrinhos',
    category: 'retalho',
    name: 'Recuperador de Carrinhos',
    pain: 'Carrinhos de compras abandonados que ninguém volta a contactar.',
    does: [
      'Deteta carrinhos abandonados há mais de uma hora.',
      'Manda uma mensagem útil: dúvidas, portes ou pagamento.',
      'Fecha quem volta e diz-te quantos carrinhos recuperaste.',
    ],
    example:
      'A Rita deixou dois ténis no carrinho. Recebe uma mensagem a perguntar se ficou com dúvida no tamanho e volta para pagar.',
    tools: ['Loja online', 'Email', 'WhatsApp'],
    keywords: 'carrinhos abandonados e-commerce recuperação vendas checkout loja online',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Rita · Carrinho abandonado',
      in: '2 artigos ficaram à espera no teu carrinho.',
      steps: ['Deteta o carrinho', 'Pergunta o que faltou', 'Devolve ao pagamento'],
      out: { title: 'Compra recuperada', detail: 'Pagamento retomado e concluído', pill: 'Concluído', icon: 'package' },
    },
  },

  /* ================================ ADVOGADOS ================================ */
  {
    id: 'controlador-prazos',
    category: 'advogados',
    name: 'Controlador de Prazos',
    pain: 'Prazos processuais espalhados entre notificações, emails e uma folha de Excel.',
    does: [
      'Lê notificações e emails e extrai as datas dos atos.',
      'Cria alertas antes do prazo e uma agenda semanal.',
      'Prepara a lista para confirmares — não decide nada sozinho.',
    ],
    example:
      'Entra uma notificação de contestação. O agente regista a data, cria os avisos a 10, 5 e 2 dias e põe o prazo na reunião de segunda.',
    tools: ['Email', 'Processos', 'Calendário', 'Excel'],
    keywords: 'prazos processuais notificações processos advogados agenda atos judiciais',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Notificação · Processo 214/27',
      in: 'Notificação de sentença · Comarca de Leiria',
      file: 'notificacao.pdf',
      steps: ['Lê a notificação', 'Calcula o prazo', 'Cria alertas'],
      out: { title: 'Prazo registado', detail: 'Avisos a 10, 5 e 2 dias', pill: 'Em revisão', icon: 'clock' },
    },
  },
  {
    id: 'triagem-casos',
    category: 'advogados',
    name: 'Triagem de Novos Casos',
    pain: 'Telefone e email cheios de pedidos sobre tudo — e horas perdidas a descobrir o que é caso.',
    does: [
      'Responde ao primeiro contacto e recolhe os factos essenciais.',
      'Pergunta o tipo de problema, o prazo e os documentos.',
      'Encaminha para a área certa e marca reunião com quem decide.',
    ],
    example:
      'Um contacto sobre despedimento sem justa causa chega às 23h. O agente recolhe as datas, identifica a área laboral e marca reunião para segunda-feira.',
    tools: ['Site', 'Email', 'Telefone', 'Calendário'],
    keywords: 'novos casos triagem contactos advogados reuniões área jurídica',
    demo: {
      kind: 'chat',
      channel: 'Site',
      from: 'André · Novo contacto',
      in: 'Fui despedido sem justa causa. Posso contestar?',
      steps: ['Recolhe os factos', 'Identifica a área', 'Marca a reunião'],
      out: { title: 'Reunião marcada', detail: 'Segunda-feira · 15:00 · Laboral', pill: 'Triado', icon: 'calendar' },
    },
  },

  /* ================================= GINÁSIOS ================================= */
  {
    id: 'recuperador-socios',
    category: 'ginasios',
    name: 'Recuperador de Sócios',
    pain: 'Sócios que continuam a pagar mas deixam de aparecer até cancelarem.',
    does: [
      'Deteta quem não vem há duas ou mais semanas.',
      'Manda uma mensagem pessoal e pergunta o que mudou.',
      'Propõe mudar de plano ou de horário e marca a próxima visita.',
    ],
    example:
      'O Miguel não punha os pés no ginásio há um mês. Recebe uma mensagem simples, diz que o trabalho mudou e remarca as aulas para as 20h.',
    tools: ['WhatsApp', 'SMS', 'Gestão de sócios'],
    keywords: 'sócios inativos ginásio cancelamento retenção aulas retorno',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Agente · Ginásio',
      in: 'Olá, Miguel! Sentimos a tua falta. O que mudou?',
      steps: ['Vê quem faltou', 'Pergunta o que mudou', 'Propõe novo horário'],
      out: { title: 'Sócio de volta', detail: 'Nova aula marcada · 20:00', pill: 'Recuperado', icon: 'calendar' },
    },
  },
  {
    id: 'vendedor-experimentais',
    category: 'ginasios',
    name: 'Vendedor de Aulas Experimentais',
    pain: 'Leads de Instagram e do site que perguntam o preço e nunca chegam a experimentar.',
    does: [
      'Responde em segundos às redes e ao site.',
      'Esclarece dúvidas e propõe dias para a aula experimental.',
      'Confirma a presença e volta a contactar se não aparecer.',
    ],
    example:
      'Uma mensagem no Instagram pergunta pelos horários. O agente responde, sugere terça às 18h — e na terça-feira a pessoa está no estúdio.',
    tools: ['Instagram', 'WhatsApp', 'Site', 'Calendário'],
    keywords: 'aulas experimentais leads ginásio instagram WhatsApp marcações vendas',
    demo: {
      kind: 'chat',
      channel: 'Instagram',
      from: 'Beatriz · Lead',
      in: 'Olá! Que aulas têm ao fim da tarde?',
      steps: ['Responde na hora', 'Propõe a experiência', 'Confirma e lembra'],
      out: { title: 'Aula experimental marcada', detail: 'Terça-feira · 18:00', pill: 'Confirmado', icon: 'calendar' },
    },
  },

  /* ============================== CONSTRUÇÃO E OBRAS ============================== */
  {
    id: 'orcamentista-obras',
    category: 'construcao',
    name: 'Orçamentista de Obras',
    pain: 'Orçamentos de construção feitos à mão, a partir de folhas de medição e preços espalhados.',
    does: [
      'Lê plantas, medições e o teu mapa de preços.',
      'Calcula quantidades por capítulo e aplica os custos.',
      'Gera o orçamento e uma versão simples para o cliente.',
    ],
    example:
      'Chega a medição de uma moradia em Excel. O agente organiza os capítulos, aplica os teus preços e devolve o orçamento pronto a afinares.',
    tools: ['Excel', 'Plantas PDF', 'Mapa de custos', 'PDF'],
    keywords: 'orçamentos obras construção medições capítulos empreiteiro arquiteto',
    demo: {
      kind: 'sheet',
      channel: 'Excel',
      from: 'Arquiteto · Medições',
      in: 'medicoes_moradia.xlsx',
      file: '9 capítulos',
      steps: ['Lê a medição', 'Aplica os teus preços', 'Gera o orçamento'],
      out: { title: 'Orçamento gerado', detail: '9 capítulos · versão cliente e interna', pill: 'Pronto', icon: 'doc' },
    },
  },
  {
    id: 'relator-obra',
    category: 'construcao',
    name: 'Relator de Obra',
    pain: 'Partes de obra perdidas em conversas de WhatsApp e fotos que ninguém sabe de onde são.',
    does: [
      'Pede a parte de obra a cada encarregado, por WhatsApp.',
      'Organiza fotos e notas por frente de trabalho.',
      'Monta o relatório semanal em PDF e assinala atrasos.',
    ],
    example:
      'Sexta-feira, 17h: os três encarregados já responderam. Às 17h10, o relatório da semana está pronto com fotos e percentagens.',
    tools: ['WhatsApp', 'Fotos', 'Excel', 'PDF'],
    keywords: 'partes de obra relatório fotos obra empreiteiro encarregados',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Encarregado · Frente A',
      in: 'Hoje ficou feita a laje e começou a alvenaria do piso 1.',
      file: '4 fotos',
      steps: ['Pergunta a cada frente', 'Organiza fotos e notas', 'Monta o relatório'],
      out: { title: 'Relatório semanal pronto', detail: '3 frentes · 14 fotos · PDF', pill: 'Enviado', icon: 'doc' },
    },
  },

  /* ============================== MARKETING E WEB ============================== */
  {
    id: 'relator-clientes',
    category: 'marketing',
    name: 'Relator de Clientes',
    pain: 'Relatórios mensais de anúncios, analytics e redes que levam um dia inteiro por cliente.',
    does: [
      'Recolhe os números de cada plataforma e do teu CRM.',
      'Escreve o relatório em linguagem simples: o que mudou e porquê.',
      'Exporta em PDF com a marca da agência e envia ao cliente.',
    ],
    example:
      'No dia 1, os sete clientes recebem o relatório do mês com resultados, alertas e próximos passos — sem ninguém abrir o Excel.',
    tools: ['Google Ads', 'Analytics', 'Meta', 'PDF'],
    keywords: 'relatórios clientes agência marketing ads analytics redes sociais PDF',
    demo: {
      kind: 'sheet',
      channel: 'Plataformas',
      from: 'Março · 7 clientes',
      in: 'Dados de Ads, Analytics e redes prontos.',
      steps: ['Recolhe os números', 'Escreve o resumo', 'Exporta e envia'],
      out: { title: '7 relatórios prontos', detail: 'PDF com a marca da agência', pill: 'Enviados', icon: 'chart' },
    },
  },
  {
    id: 'prospetor-leads',
    category: 'marketing',
    name: 'Prospetor de Leads',
    pain: 'Encontrar novos clientes todos os dias e personalizar o primeiro contacto sem parecer robô.',
    does: [
      'Procura negócios que encaixam no teu cliente ideal.',
      'Confirma dados públicos e sinais de oportunidade.',
      'Escreve um primeiro contacto pessoal e deixa-o pronto a enviar.',
    ],
    example:
      'Pediste clínicas dentárias em Leiria e Coimbra. O agente devolve 22 fichas verificadas e um rascunho de email para cada — tu aprovas antes de sair.',
    tools: ['Web', 'Excel', 'Email', 'CRM'],
    keywords: 'prospeção leads novos clientes pesquisa email outreach agência',
    demo: {
      kind: 'form',
      channel: 'Pesquisa',
      from: 'Clínicas dentárias · Leiria e Coimbra',
      in: 'Pesquisa: clínicas dentárias em Leiria e Coimbra',
      steps: ['Filtra pelos critérios', 'Confirma os dados', 'Escreve o rascunho'],
      out: { title: '22 fichas prontas', detail: 'Com rascunho de email para aprovares', pill: 'Pronto', icon: 'check' },
    },
  },

  /* ================================= LOGÍSTICA ================================= */
  {
    id: 'recolhedor-comprovativos',
    category: 'logistica',
    name: 'Recolhedor de Comprovativos',
    pain: 'Correr atrás dos motoristas por comprovativos de entrega que chegam tarde, tortos ou ilegíveis.',
    does: [
      'Pede o comprovativo a cada motorista por WhatsApp.',
      'Lê a foto e confirma se está assinada e legível.',
      'Associa à encomenda certa e sinaliza o que falta.',
    ],
    example:
      'Termina o dia com 46 entregas. O agente já tem 41 comprovativos validados e uma lista de 5 motoristas a quem está a pedir.',
    tools: ['WhatsApp', 'Fotos', 'Sistema de entregas'],
    keywords: 'comprovativos de entrega POD motoristas transportadora logística comprovativos',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Motorista · Carlos',
      in: 'Entrega feita, aqui está o papel.',
      file: 'foto do comprovativo',
      steps: ['Pediu a cada motorista', 'Lê e valida a foto', 'Associa à entrega'],
      out: { title: '41 de 46 validados', detail: '5 pedidos ainda a caminho', pill: 'Em curso', icon: 'truck' },
    },
  },
  {
    id: 'informador-cargas',
    category: 'logistica',
    name: 'Rastreador de Cargas',
    pain: 'Clientes e motoristas ao telefone a perguntar «onde é que está a carga?».',
    does: [
      'Consulta o estado real no teu sistema de gestão.',
      'Responde por WhatsApp ou email com a localização e a hora prevista.',
      'Avisa proativamente quando há atraso.',
    ],
    example:
      'A carga 318 atrasou-se na fronteira. O agente avisa os três clientes afetados antes de ligarem a reclamar.',
    tools: ['WhatsApp', 'Email', 'TMS', 'Mapa'],
    keywords: 'cargas transportes rastreio atrasos clientes motoristas logística entregas',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Fábrica Sousa · Cliente',
      in: 'Bom dia, a nossa carga já chegou?',
      steps: ['Consulta o estado', 'Vê a hora prevista', 'Responde e avisa'],
      out: { title: 'Resposta enviada', detail: 'Carga 318 · amanhã até às 11h', pill: 'Concluído', icon: 'truck' },
    },
  },

  /* ================================== FARMÁCIAS ================================== */
  {
    id: 'encomendeiro-stock',
    category: 'farmacias',
    name: 'Gestor de Encomendas',
    pain: 'Ruturas de stock e encomendas ao armazenista feitas de olho, produto a produto.',
    does: [
      'Olha para consumos, roturas e validades.',
      'Prepara uma proposta de encomenda por armazenista.',
      'Exporta o pedido para revires e confirmares.',
    ],
    example:
      'Sexta é dia de encomenda. O agente prepara a lista dos produtos em risco de rutura e daqueles que vendem mais do que o esperado.',
    tools: ['Sistema da farmácia', 'Excel', 'Armazenista'],
    keywords: 'stock farmácia encomendas armazenista ruturas consumos validades',
    demo: {
      kind: 'sheet',
      channel: 'Sistema da farmácia',
      from: 'Semana 13 · Consumos',
      in: '3 em rutura · 8 acima do normal',
      steps: ['Analisa consumos', 'Projeta ruturas', 'Prepara a encomenda'],
      out: { title: 'Encomenda proposta', detail: '11 produtos · lista pronta a confirmar', pill: 'Pronto', icon: 'package' },
    },
  },
  {
    id: 'avisador-receitas',
    category: 'farmacias',
    name: 'Avisador de Receitas',
    pain: 'Doentes que deixam de tomar a medicação porque a receita expirou ou vai expirar.',
    does: [
      'Sinaliza receitas que vão expirar nos próximos dias.',
      'Prepara o aviso ao doente para renovar a receita e passar na farmácia.',
      'O farmacêutico confirma antes de qualquer envio.',
    ],
    example:
      'Duzentas receitas caducam este mês. O agente prepara os avisos para quem tem medicação contínua — e o farmacêutico revê cada um.',
    tools: ['Sistema da farmácia', 'SMS', 'WhatsApp'],
    keywords: 'receitas medicação farmácia renovação avisos doentes crónicos',
    demo: {
      kind: 'form',
      channel: 'Sistema · Revisão',
      from: 'Farmacêutico · Revisão',
      in: '12 receitas de medicação contínua expiram esta semana.',
      steps: ['Deteta receitas a expirar', 'Prepara os avisos', 'Espera pelo farmacêutico'],
      out: { title: 'Avisos prontos', detail: '12 clientes · a aguardar confirmação', pill: 'Em revisão', icon: 'clock' },
    },
  },

  /* ============================= HOTELARIA E TURISMO ============================= */
  {
    id: 'concierge-hospedes',
    category: 'hotelaria',
    name: 'Concierge de Hóspedes',
    pain: 'As mesmas mensagens antes de cada estadia: check-in, estacionamento, pequeno-almoço e o que visitar.',
    does: [
      'Responde a dúvidas antes e durante a estadia, no idioma do hóspede.',
      'Envia instruções de check-in, códigos e recomendações na hora certa.',
      'Sinaliza pedidos especiais à receção e faz o seguimento.',
    ],
    example:
      'Um casal alemão pergunta se há estacionamento e a que horas fecha o pequeno-almoço. O agente responde em alemão, com as instruções e o mapa.',
    tools: ['WhatsApp', 'Email', 'Plataformas', 'Site'],
    keywords: 'hotel alojamento local hóspedes check-in estadia turismo receção',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Hóspede · Quarto 12',
      in: 'A que horas fecha o pequeno-almoço?',
      steps: ['Reconhece o idioma', 'Consulta a informação da casa', 'Responde e oferece ajuda'],
      out: { title: 'Resposta enviada', detail: 'Em alemão · com horário e mapa', pill: 'Concluído', icon: 'mail' },
    },
  },
  {
    id: 'gestor-reservas-diretas',
    category: 'hotelaria',
    name: 'Gestor de Reservas Diretas',
    pain: 'Reservas que chegam por email, WhatsApp e Instagram fora do horário da receção — e comissões que ficam para as plataformas.',
    does: [
      'Responde a pedidos de disponibilidade e orçamento em minutos.',
      'Confirma reservas diretas, envia os dados de pagamento e regista na agenda.',
      'Envia os dados da estadia e lembretes antes da chegada.',
    ],
    example:
      'Um casal pergunta pelo quarto com varanda em agosto. Recebe disponibilidade, condições e link de reserva direta — sem passar pela plataforma.',
    tools: ['Email', 'WhatsApp', 'Instagram', 'Calendário'],
    keywords: 'hotel reservas diretas alojamento booking plataformas turismo quartos',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Pedido de reserva · Agosto',
      in: 'Têm quarto duplo com varanda de 12 a 15 de agosto?',
      steps: ['Confirma disponibilidade', 'Envia condições e link', 'Regista a reserva'],
      out: { title: 'Reserva direta feita', detail: '4 noites · quarto duplo com varanda', pill: 'Confirmado', icon: 'calendar' },
    },
  },

  /* ================================== SEGUROS ================================== */
  {
    id: 'avisador-renovacoes',
    category: 'seguros',
    name: 'Avisador de Renovações',
    pain: 'Apólices a renovar todos os meses e clientes que só descobrem que perderam cobertura quando precisam.',
    does: [
      'Vê as apólices que renovam nos próximos 45 dias.',
      'Prepara um resumo claro do que vai renovar e do que muda.',
      'Contacta o cliente e recolhe os documentos para a renovação.',
    ],
    example:
      'O seguro multirriscos do café do Sr. Rui expira dentro de três semanas. O agente avisa-o, explica o que muda e pede a fatura da eletricidade para atualizar o capital.',
    tools: ['Email', 'WhatsApp', 'CRM', 'Sistema de seguros'],
    keywords: 'seguros apólices renovações corretores mediadores cliente cobertura',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Apólice · Multirriscos',
      in: 'Expira em 21 dias · cliente Rui Café',
      steps: ['Vê renovações próximas', 'Prepara o resumo', 'Pede os documentos'],
      out: { title: 'Renovação em marcha', detail: 'Resumo enviado · documentos pedidos', pill: 'Em curso', icon: 'shield' },
    },
  },
  {
    id: 'triagem-sinistros',
    category: 'seguros',
    name: 'Triagem de Sinistros',
    pain: 'Sinistros relatados por telefone e email, com dias perdidos a pedir os mesmos dados e fotos.',
    does: [
      'Recebe o primeiro contacto e recolhe o essencial: apólice, data, descrição e fotos.',
      'Confirma os dados e prepara a participação para a seguradora.',
      'Dá ao cliente o número de referência e atualiza-o a cada passo.',
    ],
    example:
      'Um cliente choca o carro às 7h da manhã e escreve no WhatsApp. Ao meio-dia, a participação já está preparada e ele só precisa de confirmar os dados.',
    tools: ['WhatsApp', 'Email', 'Seguradora', 'Drive'],
    keywords: 'seguros sinistros acidentes participações cliente seguradora',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Cliente · Sinistro',
      in: 'Bati no carro esta manhã. O que faço agora?',
      steps: ['Recolhe os dados', 'Pede fotos e documentos', 'Prepara o processo'],
      out: { title: 'Participação pronta', detail: 'Falta só a confirmação do cliente', pill: 'Pronto', icon: 'shield' },
    },
  },

  /* =============================== RECRUTAMENTO E RH =============================== */
  {
    id: 'triador-candidaturas',
    category: 'recrutamento',
    name: 'Triador de Candidaturas',
    pain: 'Centenas de candidaturas para a mesma vaga e horas a responder a todos da mesma forma.',
    does: [
      'Lê currículos e candidaturas e organiza-os por vaga.',
      'Prepara a resposta a cada candidato — a decisão fica sempre com o recrutador.',
      'Propõe entrevistas para quem passa à fase seguinte.',
    ],
    example:
      'Uma clínica recebe 80 candidaturas para rececionista. O agente responde a todas, propõe 9 entrevistas ao recrutador e entrega-lhe a lista ordenada.',
    tools: ['Email', 'LinkedIn', 'Excel', 'Calendário'],
    keywords: 'recrutamento candidaturas currículos entrevistas vagas RH candidatos',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Candidatura · Rececionista',
      in: 'Junto envio o meu currículo para a vaga de rececionista.',
      file: 'cv_ana.pdf',
      steps: ['Lê o currículo', 'Compara com a vaga', 'Responde e propõe entrevista'],
      out: { title: '9 entrevistas propostas', detail: '80 candidaturas respondidas', pill: 'Pronto', icon: 'calendar' },
    },
  },
  {
    id: 'tutor-integracao',
    category: 'recrutamento',
    name: 'Tutor de Integração',
    pain: 'Contratados que desistem antes do primeiro dia ou que aparecem sem os documentos e acessos prontos.',
    does: [
      'Mantém contacto com cada pessoa admitida até ao primeiro dia.',
      'Pede e confirma documentos, equipamento e acessos.',
      'Envia o plano da primeira semana e confirma a presença.',
    ],
    example:
      'A Rita recebeu a proposta na sexta-feira. Recebe logo as boas-vindas, a lista de documentos e o convite para o primeiro dia às 9h30 de segunda.',
    tools: ['WhatsApp', 'Email', 'Calendário', 'Drive'],
    keywords: 'recrutamento RH onboarding integração novos colaboradores documentos primeiro dia',
    demo: {
      kind: 'chat',
      channel: 'WhatsApp',
      from: 'Nova colaboradora · Rita',
      in: 'Recebi a proposta. Preciso de enviar mais alguma coisa?',
      steps: ['Confirma a documentação', 'Envia a lista em falta', 'Marca o primeiro dia'],
      out: { title: 'Primeiro dia confirmado', detail: 'Segunda-feira · 09:30', pill: 'Confirmado', icon: 'calendar' },
    },
  },

  /* ============================ DISTRIBUIÇÃO E GROSSISTAS ============================ */
  {
    id: 'recolhedor-encomendas',
    category: 'distribuicao',
    name: 'Recolhedor de Encomendas',
    pain: 'Encomendas de clientes em emails, PDFs e WhatsApps que alguém tem de copiar à mão para o ERP.',
    does: [
      'Lê encomendas em texto, foto ou PDF.',
      'Cruza os artigos com o catálogo e confirma quantidades e stock.',
      'Regista no ERP e responde ao cliente com a confirmação.',
    ],
    example:
      'Um cliente envia às 21h uma foto da lista de compras. Às 8h, a encomenda já está no ERP com os artigos confirmados e os em falta assinalados.',
    tools: ['Email', 'WhatsApp', 'ERP', 'Excel'],
    keywords: 'grossistas distribuidores encomendas ERP armazenista catálogo stock',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Encomenda · Restaurante O Solar',
      in: 'Segue a nossa encomenda semanal em anexo.',
      file: 'encomenda_18.pdf',
      steps: ['Lê a encomenda', 'Confere artigos e stock', 'Regista no ERP'],
      out: { title: 'Encomenda registada', detail: '23 artigos · 2 em falta assinalados', pill: 'Concluído', icon: 'package' },
    },
  },
  {
    id: 'cobrador-faturas',
    category: 'distribuicao',
    name: 'Cobrador de Faturas',
    pain: 'Faturas vencidas há semanas ou meses que ninguém tem tempo de ir cobrar.',
    does: [
      'Vê quem tem faturas vencidas e há quanto tempo.',
      'Manda lembretes educados e personalizados por email ou WhatsApp.',
      'Sinaliza os casos mais antigos e avisa-te quando é hora de falares com o cliente.',
    ],
    example:
      'Uma distribuidora tem 38 faturas em atraso. O agente envia os primeiros lembretes a todos e devolve-te uma lista curta dos casos que precisam de telefonema.',
    tools: ['ERP', 'Email', 'WhatsApp', 'Excel'],
    keywords: 'cobrança faturas vencidas pagamentos dívidas clientes tesouraria',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Fatura · V/Ref. 2027/041',
      in: 'Venceu há 14 dias. Ainda não recebemos pagamento.',
      steps: ['Confirma o atraso', 'Envia o lembrete certo', 'Atualiza o estado'],
      out: { title: 'Lembrete enviado', detail: '14 dias · pagamento até sexta', pill: 'Em curso', icon: 'clock' },
    },
  },

  /* ============================= EDUCAÇÃO E FORMAÇÃO ============================= */
  {
    id: 'secretario-matriculas',
    category: 'educacao',
    name: 'Secretário de Matrículas',
    pain: 'As mesmas perguntas sobre cursos, horários e documentos de candidatura todos os dias.',
    does: [
      'Responde a pedidos de informação sobre cursos e horários.',
      'Explica o processo e envia a lista de documentos.',
      'Confirma a matrícula e marca a entrevista ou a visita à escola.',
    ],
    example:
      'Um encarregado de educação pergunta pela inscrição de verão. O agente envia o programa, explica o processo e marca a visita à escola para sábado.',
    tools: ['Site', 'Email', 'WhatsApp', 'Calendário'],
    keywords: 'educação formação escola matrículas inscrições cursos alunos formandos',
    demo: {
      kind: 'chat',
      channel: 'Site',
      from: 'Pedido · Curso de verão',
      in: 'Como faço a inscrição do meu filho no curso de verão?',
      steps: ['Consulta o programa', 'Explica o processo', 'Marca a visita'],
      out: { title: 'Visita marcada', detail: 'Sábado · 10:00 · programa enviado', pill: 'Confirmado', icon: 'calendar' },
    },
  },
  {
    id: 'recuperador-alunos',
    category: 'educacao',
    name: 'Recuperador de Antigos Alunos',
    pain: 'Alunos que terminaram um curso e nunca mais ouviram falar da escola — e novos cursos que precisam de turma.',
    does: [
      'Vê quem terminou há mais de um ano e faz sentido contactar.',
      'Apresenta os novos cursos e pergunta qual é o próximo objetivo.',
      'Marca reuniões com quem quer continuar a formar-se.',
    ],
    example:
      'Havia 340 antigos alunos de uma escola de línguas. O agente apresentou os cursos de outono e marcou reuniões de inscrição com os que responderam.',
    tools: ['Email', 'WhatsApp', 'CRM', 'Excel'],
    keywords: 'educação formação antigos alunos ex-alunos cursos inscrições escola',
    demo: {
      kind: 'mail',
      channel: 'Email',
      from: 'Ex-aluna · Joana',
      in: '«Ainda vão abrir o alemão A2 aos sábados?»',
      steps: ['Vê quem terminou', 'Apresenta novos cursos', 'Marca reunião'],
      out: { title: 'Reunião de inscrição', detail: 'Sexta-feira · 18:00', pill: 'Marcado', icon: 'calendar' },
    },
  },
];

/** Normaliza texto para pesquisa: minúsculas e sem acentos. */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function categoryById(id: string): AgentCategory | undefined {
  return CATEGORIES.find((c) => c.id === id);
}
