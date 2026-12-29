/**
 * Leads — dados e utilitários da página privada /leads.
 *
 * Fonte: OpenStreetMap via Overpass API (dados abertos, © OpenStreetMap
 * contributors, ODbL). As consultas são feitas por país (ISO 3166-1 alfa-2)
 * e por setor; cada setor é um conjunto de tags OSM validadas.
 */

export type Region = 'Europa' | 'Américas' | 'Ásia-Pacífico' | 'Médio Oriente e África';

export type Country = { iso: string; name: string; region: Region };

const COUNTRY_ROWS: [string, string, Region][] = [
  ['PT', 'Portugal', 'Europa'],
  ['ES', 'Espanha', 'Europa'],
  ['FR', 'França', 'Europa'],
  ['DE', 'Alemanha', 'Europa'],
  ['IT', 'Itália', 'Europa'],
  ['NL', 'Países Baixos', 'Europa'],
  ['BE', 'Bélgica', 'Europa'],
  ['LU', 'Luxemburgo', 'Europa'],
  ['CH', 'Suíça', 'Europa'],
  ['AT', 'Áustria', 'Europa'],
  ['IE', 'Irlanda', 'Europa'],
  ['GB', 'Reino Unido', 'Europa'],
  ['PL', 'Polónia', 'Europa'],
  ['CZ', 'Chéquia', 'Europa'],
  ['SK', 'Eslováquia', 'Europa'],
  ['HU', 'Hungria', 'Europa'],
  ['RO', 'Roménia', 'Europa'],
  ['BG', 'Bulgária', 'Europa'],
  ['GR', 'Grécia', 'Europa'],
  ['HR', 'Croácia', 'Europa'],
  ['SI', 'Eslovénia', 'Europa'],
  ['RS', 'Sérvia', 'Europa'],
  ['BA', 'Bósnia e Herzegovina', 'Europa'],
  ['ME', 'Montenegro', 'Europa'],
  ['MK', 'Macedónia do Norte', 'Europa'],
  ['AL', 'Albânia', 'Europa'],
  ['SE', 'Suécia', 'Europa'],
  ['NO', 'Noruega', 'Europa'],
  ['DK', 'Dinamarca', 'Europa'],
  ['FI', 'Finlândia', 'Europa'],
  ['IS', 'Islândia', 'Europa'],
  ['EE', 'Estónia', 'Europa'],
  ['LV', 'Letónia', 'Europa'],
  ['LT', 'Lituânia', 'Europa'],
  ['UA', 'Ucrânia', 'Europa'],
  ['MD', 'Moldávia', 'Europa'],
  ['MT', 'Malta', 'Europa'],
  ['CY', 'Chipre', 'Europa'],
  ['BR', 'Brasil', 'Américas'],
  ['US', 'Estados Unidos', 'Américas'],
  ['CA', 'Canadá', 'Américas'],
  ['MX', 'México', 'Américas'],
  ['AR', 'Argentina', 'Américas'],
  ['CL', 'Chile', 'Américas'],
  ['CO', 'Colômbia', 'Américas'],
  ['PE', 'Peru', 'Américas'],
  ['UY', 'Uruguai', 'Américas'],
  ['PY', 'Paraguai', 'Américas'],
  ['EC', 'Equador', 'Américas'],
  ['BO', 'Bolívia', 'Américas'],
  ['VE', 'Venezuela', 'Américas'],
  ['CR', 'Costa Rica', 'Américas'],
  ['PA', 'Panamá', 'Américas'],
  ['GT', 'Guatemala', 'Américas'],
  ['DO', 'República Dominicana', 'Américas'],
  ['AU', 'Austrália', 'Ásia-Pacífico'],
  ['NZ', 'Nova Zelândia', 'Ásia-Pacífico'],
  ['JP', 'Japão', 'Ásia-Pacífico'],
  ['KR', 'Coreia do Sul', 'Ásia-Pacífico'],
  ['SG', 'Singapura', 'Ásia-Pacífico'],
  ['HK', 'Hong Kong', 'Ásia-Pacífico'],
  ['IN', 'Índia', 'Ásia-Pacífico'],
  ['ID', 'Indonésia', 'Ásia-Pacífico'],
  ['MY', 'Malásia', 'Ásia-Pacífico'],
  ['TH', 'Tailândia', 'Ásia-Pacífico'],
  ['VN', 'Vietname', 'Ásia-Pacífico'],
  ['PH', 'Filipinas', 'Ásia-Pacífico'],
  ['CN', 'China', 'Ásia-Pacífico'],
  ['TW', 'Taiwan', 'Ásia-Pacífico'],
  ['PK', 'Paquistão', 'Ásia-Pacífico'],
  ['AE', 'Emirados Árabes Unidos', 'Médio Oriente e África'],
  ['SA', 'Arábia Saudita', 'Médio Oriente e África'],
  ['QA', 'Catar', 'Médio Oriente e África'],
  ['IL', 'Israel', 'Médio Oriente e África'],
  ['TR', 'Turquia', 'Médio Oriente e África'],
  ['ZA', 'África do Sul', 'Médio Oriente e África'],
  ['MA', 'Marrocos', 'Médio Oriente e África'],
  ['DZ', 'Argélia', 'Médio Oriente e África'],
  ['TN', 'Tunísia', 'Médio Oriente e África'],
  ['EG', 'Egito', 'Médio Oriente e África'],
  ['NG', 'Nigéria', 'Médio Oriente e África'],
  ['KE', 'Quénia', 'Médio Oriente e África'],
  ['GH', 'Gana', 'Médio Oriente e África'],
  ['AO', 'Angola', 'Médio Oriente e África'],
  ['MZ', 'Moçambique', 'Médio Oriente e África'],
  ['CV', 'Cabo Verde', 'Médio Oriente e África'],
  ['SN', 'Senegal', 'Médio Oriente e África'],
];

export const REGIONS: Region[] = ['Europa', 'Américas', 'Ásia-Pacífico', 'Médio Oriente e África'];

export const COUNTRIES: Country[] = COUNTRY_ROWS.map(([iso, name, region]) => ({ iso, name, region }));

export function countryLabel(iso: string): string {
  return COUNTRIES.find((c) => c.iso === iso)?.name ?? iso;
}

/** Países do lote rápido "Varrimento Europa". */
export const SWEEP_COUNTRIES = ['PT', 'ES', 'FR', 'DE', 'IT', 'NL', 'BE', 'GB', 'PL', 'SE', 'AT', 'IE'];

export type Industry = {
  id: string;
  label: string;
  /** Tags OSM no formato `chave=valor` (validadas contra a API Overpass). */
  filters: string[];
};

export const INDUSTRIES: Industry[] = [
  { id: 'contabilidade', label: 'Contabilidade e fiscalidade', filters: ['office=accountant', 'office=tax_advisor'] },
  { id: 'advogados', label: 'Advogados e notários', filters: ['office=lawyer', 'office=notary'] },
  { id: 'imobiliarias', label: 'Imobiliárias', filters: ['office=estate_agent'] },
  { id: 'seguros', label: 'Seguros', filters: ['office=insurance'] },
  { id: 'recrutamento', label: 'Recrutamento e RH', filters: ['office=employment_agency'] },
  { id: 'tecnologia', label: 'TI e software', filters: ['office=it'] },
  { id: 'marketing', label: 'Marketing e publicidade', filters: ['office=advertising_agency'] },
  { id: 'arquitetura', label: 'Arquitetura e engenharia', filters: ['office=architect', 'office=engineer'] },
  { id: 'clinicas', label: 'Clínicas e médicos', filters: ['amenity=clinic', 'amenity=doctors', 'healthcare=clinic', 'healthcare=doctor'] },
  { id: 'dentistas', label: 'Dentistas', filters: ['amenity=dentist', 'healthcare=dentist'] },
  { id: 'fisioterapia', label: 'Fisioterapia', filters: ['healthcare=physiotherapist'] },
  { id: 'veterinarias', label: 'Veterinárias', filters: ['amenity=veterinary'] },
  { id: 'farmacias', label: 'Farmácias', filters: ['amenity=pharmacy'] },
  { id: 'hotelaria', label: 'Hotéis e alojamento', filters: ['tourism=hotel', 'tourism=guest_house', 'tourism=hostel'] },
  { id: 'restauracao', label: 'Restaurantes e cafés', filters: ['amenity=restaurant', 'amenity=cafe'] },
  {
    id: 'retalho',
    label: 'Lojas e retalho',
    filters: ['shop=clothes', 'shop=furniture', 'shop=electronics', 'shop=florist', 'shop=bakery', 'shop=optician'],
  },
  { id: 'oficinas', label: 'Oficinas auto', filters: ['shop=car_repair', 'shop=car', 'shop=tyres'] },
  { id: 'ginasios', label: 'Ginásios', filters: ['leisure=fitness_centre'] },
  {
    id: 'construcao',
    label: 'Construção e ofícios',
    filters: [
      'craft=builder',
      'craft=electrician',
      'craft=plumber',
      'craft=painter',
      'craft=roofer',
      'craft=hvac',
      'craft=carpenter',
      'office=construction_company',
    ],
  },
  { id: 'logistica', label: 'Logística e transportes', filters: ['office=logistics', 'office=moving_company'] },
  { id: 'grossistas', label: 'Grossistas e distribuição', filters: ['shop=wholesale', 'shop=trade'] },
  {
    id: 'educacao',
    label: 'Escolas e formação',
    filters: ['amenity=driving_school', 'amenity=language_school', 'office=educational_institution'],
  },
  { id: 'condominios', label: 'Gestão de propriedades', filters: ['office=property_management'] },
  { id: 'beleza', label: 'Beleza e cabeleireiros', filters: ['shop=beauty', 'shop=hairdresser'] },
];

export function industryLabel(id: string): string {
  return INDUSTRIES.find((i) => i.id === id)?.label ?? id;
}

export type Lead = {
  id: string;
  name: string;
  industry: string;
  country: string;
  city: string;
  street: string;
  website: string;
  phone: string;
  email: string;
  instagram: string;
  facebook: string;
  linkedin: string;
  lat: number | null;
  lon: number | null;
};

export type LeadStatus = 'novo' | 'contactado' | 'respondeu' | 'reuniao' | 'cliente' | 'sem_interesse';

export const STATUSES: { id: LeadStatus; label: string }[] = [
  { id: 'novo', label: 'Novo' },
  { id: 'contactado', label: 'Contactado' },
  { id: 'respondeu', label: 'Respondeu' },
  { id: 'reuniao', label: 'Reunião' },
  { id: 'cliente', label: 'Cliente' },
  { id: 'sem_interesse', label: 'Sem interesse' },
];

export type CrmEntry = { s: LeadStatus; n: string };
export type CrmMap = Record<string, CrmEntry>;

/* ------------------------------ Overpass API ------------------------------ */

const ENDPOINTS = [
  'https://overpass.openstreetmap.fr/api/interpreter',
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];

export function buildOverpassQuery(country: string, industry: Industry, limit: number): string {
  const safeIso = country.replace(/[^A-Z]/g, '');
  const lim = Math.max(1, Math.min(3000, Math.floor(limit)));
  const parts = industry.filters
    .map((f) => {
      const eq = f.indexOf('=');
      const key = f.slice(0, eq);
      const value = f.slice(eq + 1);
      return `nwr["${key}"="${value}"](area.a);`;
    })
    .join('');
  return `[out:json][timeout:60];area["ISO3166-1"="${safeIso}"]->.a;(${parts});out center tags ${lim};`;
}

function txt(value: unknown): string {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
}

function cleanWebsite(value: unknown): string {
  const raw = txt(value).split(';')[0].trim();
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  if (/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(raw)) return `https://${raw}`;
  return '';
}

function cleanEmail(value: unknown): string {
  const raw = txt(value).split(';')[0].trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw) ? raw : '';
}

function cleanInstagram(value: unknown): string {
  const raw = txt(value);
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  const handle = raw.replace(/^@/, '').split(/[\s,;]/)[0];
  return handle ? `https://instagram.com/${handle}` : '';
}

type OverpassElement = { type?: string; id?: number; lat?: number; lon?: number; center?: { lat?: number; lon?: number }; tags?: Record<string, unknown> };

export function parseOverpass(json: unknown, country: string, industryId: string): Lead[] {
  const elements = (json as { elements?: OverpassElement[] } | null)?.elements;
  if (!Array.isArray(elements)) return [];
  const seen = new Set<string>();
  const out: Lead[] = [];
  for (const el of elements) {
    const t = el.tags ?? {};
    const name = txt(t.name) || txt(t.brand) || txt(t.operator);
    if (!name) continue;
    const id = `osm:${(el.type ?? 'node').slice(0, 1)}${el.id ?? ''}`;
    if (seen.has(id)) continue;
    seen.add(id);
    const lat = typeof el.lat === 'number' ? el.lat : typeof el.center?.lat === 'number' ? el.center.lat : null;
    const lon = typeof el.lon === 'number' ? el.lon : typeof el.center?.lon === 'number' ? el.center.lon : null;
    out.push({
      id,
      name,
      industry: industryId,
      country,
      city: txt(t['addr:city']) || txt(t['addr:town']) || txt(t['addr:village']) || txt(t['addr:suburb']) || txt(t['addr:municipality']),
      street: txt([t['addr:street'], t['addr:housenumber']].filter(Boolean).join(' ')),
      website: cleanWebsite(t.website) || cleanWebsite(t['contact:website']) || cleanWebsite(t.url),
      phone: (txt(t.phone) || txt(t['contact:phone']) || txt(t['contact:mobile'])).split(';')[0].trim(),
      email: cleanEmail(t.email) || cleanEmail(t['contact:email']),
      instagram: cleanInstagram(t['contact:instagram']),
      facebook: /^https?:\/\//i.test(txt(t['contact:facebook'])) ? txt(t['contact:facebook']) : '',
      linkedin: /^https?:\/\//i.test(txt(t['contact:linkedin'])) ? txt(t['contact:linkedin']) : '',
      lat,
      lon,
    });
  }
  return out;
}

export async function fetchLeadsFromOverpass(
  country: string,
  industry: Industry,
  limit: number,
  signal?: AbortSignal,
): Promise<Lead[]> {
  const query = buildOverpassQuery(country, industry, limit);
  let lastErr = 'Overpass indisponível.';
  for (const endpoint of ENDPOINTS) {
    if (signal?.aborted) throw new Error('Pedido cancelado.');
    const ctrl = new AbortController();
    const onAbort = () => ctrl.abort();
    signal?.addEventListener('abort', onAbort, { once: true });
    const timer = window.setTimeout(() => ctrl.abort(), 70000);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'data=' + encodeURIComponent(query),
        signal: ctrl.signal,
      });
      if (!res.ok) {
        lastErr = `Overpass respondeu ${res.status}.`;
        continue;
      }
      const text = await res.text();
      let json: unknown;
      try {
        json = JSON.parse(text);
      } catch {
        lastErr = 'Resposta inválida do Overpass (tenta novamente).';
        continue;
      }
      const leads = parseOverpass(json, country, industry.id);
      const remark = (json as { remark?: string } | null)?.remark;
      if (!leads.length && remark && /error|timed out|timeout|limit/i.test(remark)) {
        lastErr = 'Overpass ocupado: ' + remark.slice(0, 110);
        continue;
      }
      return leads;
    } catch (e) {
      if (signal?.aborted) throw new Error('Pedido cancelado.');
      lastErr = e instanceof Error && e.name === 'AbortError' ? 'Tempo esgotado no Overpass.' : 'Falha de rede ao contactar o Overpass.';
    } finally {
      window.clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
    }
  }
  throw new Error(lastErr);
}

/* -------------------------------- Operações -------------------------------- */

export function mergeLeads(existing: Lead[], incoming: Lead[]): { leads: Lead[]; added: number } {
  const seen = new Set(existing.map((l) => l.id));
  const fresh: Lead[] = [];
  for (const lead of incoming) {
    if (!lead?.id || seen.has(lead.id)) continue;
    seen.add(lead.id);
    fresh.push(lead);
  }
  return { leads: fresh.length ? [...existing, ...fresh] : existing, added: fresh.length };
}

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function csvCell(value: string): string {
  let clean = (value ?? '').replace(/\r?\n/g, ' ').replace(/"/g, '""');
  // Mitigação de CSV injection: células que começam por = @ ou por um sinal seguido de
  // texto (potencial fórmula) levam um apóstrofo à frente. Telefones (+351 ...) ficam iguais.
  const s = clean.trimStart();
  const looksLikeFormula = /^[=@]/.test(s) || (/^[+-]/.test(s) && !/^[+-][\d\s().-]+$/.test(s));
  if (looksLikeFormula) clean = `'${clean}`;
  return `"${clean}"`;
}

export function toCsv(leads: Lead[], crm: CrmMap): string {
  const header = [
    'Empresa',
    'Setor',
    'País',
    'Cidade',
    'Website',
    'Email',
    'Telefone',
    'Instagram',
    'Facebook',
    'LinkedIn',
    'Endereço',
    'OpenStreetMap',
    'Estado',
    'Notas',
  ];
  const rows = leads.map((l) => {
    const entry = crm[l.id];
    const status = STATUSES.find((s) => s.id === (entry?.s ?? 'novo'))?.label ?? 'Novo';
    return [
      l.name,
      industryLabel(l.industry),
      countryLabel(l.country),
      l.city,
      l.website,
      l.email,
      l.phone,
      l.instagram,
      l.facebook,
      l.linkedin,
      l.street,
      l.id.startsWith('osm:') ? osmUrl(l) : '',
      status,
      entry?.n ?? '',
    ]
      .map(csvCell)
      .join(',');
  });
  return '\ufeff' + [header.map(csvCell).join(','), ...rows].join('\r\n');
}

export function osmUrl(lead: Lead): string {
  const t = lead.id.slice(4, 5);
  const id = lead.id.slice(5);
  const type = t === 'w' ? 'way' : t === 'r' ? 'relation' : 'node';
  return `https://www.openstreetmap.org/${type}/${id}`;
}

export function downloadText(filename: string, content: string, mime = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/* ---------------------------- Modelos de email ---------------------------- */

export type OutreachTemplate = { id: string; label: string; subject: string; body: string };

export const TEMPLATES: OutreachTemplate[] = [
  {
    id: 'pt-primeiro',
    label: 'Primeiro contacto · PT',
    subject: 'Uma pergunta rápida sobre {{empresa}}',
    body: `Olá,

Sou o {{o_teu_nome}}, da PontoFinal.site (pontofinal.site). Vi que a {{empresa}} está em {{cidade}} e que {{gancho}}.

Muitos negócios como o vosso perdem horas por semana com {{dor}}.

Nós construímos agentes de IA que tratam desse trabalho de ponta a ponta — {{exemplo_agente}} — dentro das ferramentas que já usam.

Faz sentido mostrar-vos em 10 minutos como ficaria no vosso caso? Se não for tema, basta ignorar este email e não volto a incomodar.`,
  },
  {
    id: 'pt-followup',
    label: 'Follow-up (3 dias depois) · PT',
    subject: 'Re: Uma pergunta rápida sobre {{empresa}}',
    body: `Olá,

Volto só uma vez: se {{dor}} vos tirar tempo, posso mostrar em 10 minutos como um agente de IA trataria disso na {{empresa}}.

Basta responder «sim» ou «agora não». Obrigado!
— {{o_teu_nome}}, PontoFinal.site (pontofinal.site)`,
  },
  {
    id: 'en-first',
    label: 'First touch · EN',
    subject: 'Quick question about {{empresa}}',
    body: `Hi,

I'm {{o_teu_nome}} from PontoFinal.site (pontofinal.site). I came across {{empresa}} in {{cidade}} — {{gancho}}.

Many businesses like yours lose hours every week to {{dor}}.

We build AI agents that handle that work end to end — {{exemplo_agente}} — inside the tools you already use.

Worth a 10-minute look at how it would work for {{empresa}}? If it's not relevant, just ignore this and I won't follow up.`,
  },
  {
    id: 'en-followup',
    label: 'Follow-up (3 days later) · EN',
    subject: 'Re: Quick question about {{empresa}}',
    body: `Hi,

One last note: if {{dor}} is still eating up time at {{empresa}}, I'd be glad to show you in 10 minutes how an AI agent would take it off your plate.

Just reply "yes" or "not now". Thanks!
— {{o_teu_nome}}, PontoFinal.site (pontofinal.site)`,
  },
];
