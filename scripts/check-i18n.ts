/**
 * Verificação estrutural das traduções (dicionários + catálogo de agentes).
 * Correr: npx tsx scripts/check-i18n.ts
 */
import pt, { type Messages } from '../src/i18n/dict.pt';
import en from '../src/i18n/dict.en';
import de from '../src/i18n/dict.de';
import fr from '../src/i18n/dict.fr';
import es from '../src/i18n/dict.es';
import { AGENTS as PT_AGENTS, CATEGORIES as PT_CATS } from '../src/data/agents';
import { AGENTS as EN_AGENTS, CATEGORIES as EN_CATS } from '../src/data/agents.en';
import { AGENTS as DE_AGENTS, CATEGORIES as DE_CATS } from '../src/data/agents.de';
import { AGENTS as FR_AGENTS, CATEGORIES as FR_CATS } from '../src/data/agents.fr';
import { AGENTS as ES_AGENTS, CATEGORIES as ES_CATS } from '../src/data/agents.es';

let failures = 0;
const fail = (msg: string) => {
  failures += 1;
  if (failures <= 40) console.error('  FAIL ' + msg);
};

const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(',');
const emCount = (s: string) => (s.match(/<em>/g) ?? []).length;

function walk(base: unknown, other: unknown, path: string) {
  if (typeof base === 'string') {
    if (typeof other !== 'string') {
      fail(`${path}: esperava string`);
      return;
    }
    if (!other.trim()) fail(`${path}: string vazia`);
    if (placeholders(base) !== placeholders(other)) fail(`${path}: placeholders diferentes (${placeholders(base)} vs ${placeholders(other)})`);
    // Nos títulos H1 em 3 linhas o itálico pode mudar de linha (ex.: alemão põe o <em> na 1.ª) —
    // o total por título é validado à parte, depois do walk.
    const heroLine = /\.h1[abc]$/.test(path);
    if (!heroLine && emCount(base) !== emCount(other)) fail(`${path}: <em> diferente`);
    if ((other.match(/<em>/g) ?? []).length !== (other.match(/<\/em>/g) ?? []).length) fail(`${path}: <em> desequilibrado`);
    return;
  }
  if (Array.isArray(base)) {
    if (!Array.isArray(other)) {
      fail(`${path}: esperava array`);
      return;
    }
    if (base.length !== other.length) fail(`${path}: array com ${other.length} itens (esperado ${base.length})`);
    base.forEach((item, i) => walk(item, other[i], `${path}[${i}]`));
    return;
  }
  if (base && typeof base === 'object') {
    if (!other || typeof other !== 'object') {
      fail(`${path}: esperava objeto`);
      return;
    }
    const bKeys = Object.keys(base as object);
    const oKeys = Object.keys(other as object);
    for (const k of bKeys) {
      if (!(k in (other as object))) fail(`${path}.${k}: em falta`);
      else walk((base as Record<string, unknown>)[k], (other as Record<string, unknown>)[k], `${path}.${k}`);
    }
    for (const k of oKeys) if (!bKeys.includes(k)) fail(`${path}.${k}: chave extra`);
  }
}

const DICTS: [string, Messages][] = [
  ['en', en],
  ['de', de],
  ['fr', fr],
  ['es', es],
];

console.log('Dicionários de interface');
for (const [code, dict] of DICTS) {
  const before = failures;
  walk(pt, dict, code);
  for (const grp of ['home', 'agents'] as const) {
    const trio = [dict[grp].h1a, dict[grp].h1b, dict[grp].h1c].join(' ');
    if ((trio.match(/<em>/g) ?? []).length !== 1) fail(`${code}.${grp}: o H1 deve ter exatamente 1 <em> no total`);
  }
  console.log(`  ${code}: ${failures === before ? 'ok' : 'com erros'}`);
}

const CATS: [string, typeof PT_AGENTS, typeof PT_CATS][] = [
  ['en', EN_AGENTS, EN_CATS],
  ['de', DE_AGENTS, DE_CATS],
  ['fr', FR_AGENTS, FR_CATS],
  ['es', ES_AGENTS, ES_CATS],
];

console.log('Catálogo de agentes');
console.log(`  pt: ${PT_CATS.length} categorias, ${PT_AGENTS.length} agentes`);
for (const [code, agents, cats] of CATS) {
  const before = failures;
  if (cats.length !== PT_CATS.length) fail(`${code}: ${cats.length} categorias (esperado ${PT_CATS.length})`);
  PT_CATS.forEach((c, i) => {
    const o = cats[i];
    if (!o) return;
    if (o.id !== c.id) fail(`${code}: categoria ${i} id ${o.id} ≠ ${c.id}`);
    if (!o.name.trim() || !o.who.trim()) fail(`${code}: categoria ${c.id} sem nome/quem`);
  });
  if (agents.length !== PT_AGENTS.length) fail(`${code}: ${agents.length} agentes (esperado ${PT_AGENTS.length})`);
  PT_AGENTS.forEach((a, i) => {
    const o = agents[i];
    if (!o) return;
    const at = `${code}.agents[${a.id}]`;
    if (o.id !== a.id) fail(`${at}: id/ordem diferente (${o.id})`);
    if (o.category !== a.category) fail(`${at}: categoria mudou`);
    if (o.does.length !== 3) fail(`${at}: does ≠ 3`);
    if (o.demo.steps.length !== 3) fail(`${at}: steps ≠ 3`);
    if (o.tools.length !== a.tools.length) fail(`${at}: tools ${o.tools.length} ≠ ${a.tools.length}`);
    if (o.demo.kind !== a.demo.kind) fail(`${at}: demo.kind mudou`);
    if (o.demo.out.icon !== a.demo.out.icon) fail(`${at}: out.icon mudou`);
    if (Boolean(o.demo.file) !== Boolean(a.demo.file)) fail(`${at}: file mudou`);
    const texts = [o.name, o.pain, o.example, ...o.does, ...o.tools, o.demo.channel, o.demo.from, o.demo.in, o.demo.out.title, o.demo.out.detail, o.demo.out.pill, ...o.demo.steps];
    if (texts.some((t) => !String(t).trim())) fail(`${at}: texto vazio`);
  });
  console.log(`  ${code}: ${agents.length} agentes, ${cats.length} categorias — ${failures === before ? 'ok' : 'com erros'}`);
}

if (failures) {
  console.error(`\n${failures} problemas encontrados.`);
  process.exit(1);
}
console.log('\nTraduções estruturalmente válidas.');
