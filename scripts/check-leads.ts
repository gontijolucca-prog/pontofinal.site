/**
 * Testes rápidos das funções puras da página de leads + validação do seed.
 * Correr: npx tsx scripts/check-leads.ts
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import {
  INDUSTRIES,
  buildOverpassQuery,
  parseOverpass,
  mergeLeads,
  toCsv,
  COUNTRIES,
  type Lead,
} from '../src/data/leads';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
let failures = 0;
function ok(cond: unknown, label: string) {
  if (cond) {
    console.log('  ok  ' + label);
  } else {
    failures += 1;
    console.error('  FAIL ' + label);
  }
}

console.log('1) buildOverpassQuery');
{
  const ind = INDUSTRIES.find((i) => i.id === 'contabilidade')!;
  const q = buildOverpassQuery('DE', ind, 300);
  ok(q.includes('area["ISO3166-1"="DE"]'), 'área do país');
  ok(q.includes('nwr["office"="accountant"](area.a);'), 'filtro accountant');
  ok(q.includes('nwr["office"="tax_advisor"](area.a);'), 'filtro tax_advisor');
  ok(q.includes('out center tags 300;'), 'limite no out');
  ok(buildOverpassQuery('XX; drop', ind, 999999).includes('"XX"'), 'iso saneado');
  ok(buildOverpassQuery('PT', ind, 999999).includes('tags 3000;'), 'limite máximo 3000');
}

console.log('2) parseOverpass');
{
  const json = {
    elements: [
      {
        type: 'node',
        id: 1,
        lat: 38.7,
        lon: -9.1,
        tags: {
          name: 'Clínica  A',
          website: 'x.pt',
          phone: '111;222',
          email: 'A@B.PT',
          'contact:instagram': '@xbiz',
          'addr:city': 'Lisboa',
          'addr:street': 'Rua A',
          'addr:housenumber': '5',
        },
      },
      {
        type: 'way',
        id: 2,
        center: { lat: 41.1, lon: -8.6 },
        tags: { name: 'Y', 'contact:website': 'https://y.com', 'contact:phone': '+351 1', 'contact:email': 'y@y.com' },
      },
      { type: 'node', id: 3, tags: { name: 'Z' } },
      { type: 'node', id: 4, tags: { shop: 'x' } },
    ],
  };
  const leads = parseOverpass(json, 'PT', 'clinicas');
  ok(leads.length === 3, 'ignora elementos sem nome');
  const a = leads[0];
  ok(a.id === 'osm:n1', 'id node');
  ok(a.name === 'Clínica A', 'nome limpo');
  ok(a.website === 'https://x.pt', 'website ganha https');
  ok(a.phone === '111', 'telefone: só o primeiro');
  ok(a.email === 'a@b.pt', 'email em minúsculas');
  ok(a.instagram === 'https://instagram.com/xbiz', 'instagram normalizado');
  ok(a.city === 'Lisboa' && a.street === 'Rua A 5', 'morada');
  const b = leads[1];
  ok(b.id === 'osm:w2' && b.lat === 41.1 && b.lon === -8.6, 'way usa center');
  ok(parseOverpass(null, 'PT', 'x').length === 0, 'json inválido → vazio');
}

console.log('3) mergeLeads');
{
  const base: Lead[] = [
    { id: 'osm:n1', name: 'A', industry: 'clinicas', country: 'PT', city: '', street: '', website: '', phone: '', email: '', instagram: '', facebook: '', linkedin: '', lat: null, lon: null },
  ];
  const same = mergeLeads(base, base);
  ok(same.added === 0 && same.leads.length === 1, 'não duplica ids');
  const more = mergeLeads(base, [base[0], { ...base[0], id: 'osm:n2', name: 'B' }]);
  ok(more.added === 1 && more.leads.length === 2, 'acrescenta só novos');
}

console.log('4) toCsv');
{
  const lead: Lead = { id: 'osm:n1', name: 'Nome, "aspas"', industry: 'clinicas', country: 'PT', city: 'Leiria', street: '', website: 'https://x.pt', phone: '', email: 'a@b.pt', instagram: '', facebook: '', linkedin: '', lat: null, lon: null };
  const csv = toCsv([lead], { 'osm:n1': { s: 'contactado', n: 'nota "x"' } });
  ok(csv.charCodeAt(0) === 0xfeff, 'BOM para Excel');
  ok(csv.includes('"Empresa","Setor","País"'), 'cabeçalho');
  ok(csv.includes('"Nome, ""aspas"""'), 'aspas duplicadas');
  ok(csv.includes('"Contactado"') && csv.includes('"nota ""x"""'), 'estado e nota');
  ok(csv.includes('https://www.openstreetmap.org/node/1'), 'link OSM');
  const danger: Lead = { ...lead, name: '=HYPERLINK("http://evil","x")', phone: '+351 912 345 678' };
  const csv2 = toCsv([danger], {});
  ok(csv2.includes(`"'=HYPERLINK(""http://evil"",""x"")"`), 'fórmula CSV neutralizada com apóstrofo');
  ok(csv2.includes('"+351 912 345 678"'), 'telefone com + fica intacto');
}

console.log('5) seed.json');
{
  const seedPath = path.resolve(__dirname, '..', 'public', 'leads', 'seed.json');
  try {
    const raw = JSON.parse(readFileSync(seedPath, 'utf8')) as Lead[];
    const ids = new Set(raw.map((l) => l.id));
    const indIds = new Set(INDUSTRIES.map((i) => i.id));
    const countryIds = new Set(COUNTRIES.map((c) => c.iso));
    ok(Array.isArray(raw) && raw.length > 0, `seed tem leads (${raw.length})`);
    ok(ids.size === raw.length, 'ids únicos');
    ok(raw.every((l) => l.id && l.name && l.country && l.industry), 'campos obrigatórios');
    ok(raw.every((l) => indIds.has(l.industry)), 'setores válidos');
    ok(raw.every((l) => countryIds.has(l.country)), 'países válidos');
    ok(raw.filter((l) => l.email).length > 0, `com email: ${raw.filter((l) => l.email).length}`);
  } catch (e) {
    ok(false, 'seed.json legível: ' + String(e));
  }
}

if (failures) {
  console.error(`\n${failures} verificação(ões) falharam.`);
  process.exit(1);
}
console.log('\nTudo ok.');
