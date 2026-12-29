#!/usr/bin/env node
/**
 * Gera a base estática de leads (public/leads/seed.json) a partir do
 * OpenStreetMap via Overpass API — dados abertos (© OpenStreetMap contributors, ODbL).
 *
 * Uso:  node scripts/fetch-leads-seed.mjs
 *
 * Muda COUNTRIES / INDUSTRIES / LIMIT e volta a correr para refrescar a base.
 * O ficheiro é escrito ao fim de cada país (podes interromper e continuar).
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '..', 'public', 'leads', 'seed.json');

const COUNTRIES = ['PT', 'ES', 'FR', 'DE', 'IT', 'NL', 'BE', 'PL', 'SE', 'AT', 'IE', 'DK'];
const INDUSTRIES = {
  hotelaria: ['tourism=hotel', 'tourism=guest_house', 'tourism=hostel'],
  contabilidade: ['office=accountant', 'office=tax_advisor'],
  dentistas: ['amenity=dentist', 'healthcare=dentist'],
  imobiliarias: ['office=estate_agent'],
  oficinas: ['shop=car_repair', 'shop=car', 'shop=tyres'],
  ginasios: ['leisure=fitness_centre'],
  seguros: ['office=insurance'],
  recrutamento: ['office=employment_agency'],
  restauracao: ['amenity=restaurant', 'amenity=cafe'],
  beleza: ['shop=beauty', 'shop=hairdresser'],
};
const LIMIT = 150;
const PAUSE_MS = 700;
const ENDPOINTS = [
  'https://overpass.openstreetmap.fr/api/interpreter',
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function buildQuery(iso, filters, limit) {
  const parts = filters
    .map((f) => {
      const i = f.indexOf('=');
      return `nwr["${f.slice(0, i)}"="${f.slice(i + 1)}"](area.a);`;
    })
    .join('');
  return `[out:json][timeout:60];area["ISO3166-1"="${iso}"]->.a;(${parts});out center tags ${limit};`;
}

const txt = (v) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '');

function cleanWebsite(v) {
  const raw = txt(v).split(';')[0].trim();
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  if (/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(raw)) return `https://${raw}`;
  return '';
}
function cleanEmail(v) {
  const raw = txt(v).split(';')[0].trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw) ? raw : '';
}
function cleanInstagram(v) {
  const raw = txt(v);
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  const handle = raw.replace(/^@/, '').split(/[\s,;]/)[0];
  return handle ? `https://instagram.com/${handle}` : '';
}

function parse(json, country, industry) {
  const out = [];
  const seen = new Set();
  for (const el of Array.isArray(json?.elements) ? json.elements : []) {
    const t = el.tags || {};
    const name = txt(t.name) || txt(t.brand) || txt(t.operator);
    if (!name) continue;
    const id = `osm:${(el.type || 'node').slice(0, 1)}${el.id ?? ''}`;
    if (seen.has(id)) continue;
    seen.add(id);
    const lat = typeof el.lat === 'number' ? el.lat : typeof el.center?.lat === 'number' ? el.center.lat : null;
    const lon = typeof el.lon === 'number' ? el.lon : typeof el.center?.lon === 'number' ? el.center.lon : null;
    out.push({
      id,
      name,
      industry,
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

async function queryOverpass(iso, filters, limit) {
  const body = 'data=' + encodeURIComponent(buildQuery(iso, filters, limit));
  let lastErr;
  for (const endpoint of ENDPOINTS) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'pontofinal-leads-seed/1.0' },
        body,
        signal: AbortSignal.timeout(70000),
      });
      if (!res.ok) {
        lastErr = new Error(`HTTP ${res.status}`);
        continue;
      }
      const text = await res.text();
      let json;
      try {
        json = JSON.parse(text);
      } catch {
        lastErr = new Error('resposta não-JSON');
        continue;
      }
      if (json.remark && /error|timed out|timeout/i.test(json.remark) && !(json.elements || []).length) {
        lastErr = new Error(json.remark.slice(0, 120));
        continue;
      }
      return json;
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error('Overpass indisponível');
}

async function main() {
  await mkdir(path.dirname(OUT), { recursive: true });
  const map = new Map(); // id → lead
  if (existsSync(OUT)) {
    try {
      const prev = JSON.parse(await readFile(OUT, 'utf8'));
      for (const l of Array.isArray(prev) ? prev : []) if (l?.id) map.set(l.id, l);
      console.log(`Base existente: ${map.size} leads`);
    } catch {
      /* começa do zero */
    }
  }

  for (const iso of COUNTRIES) {
    for (const [industry, filters] of Object.entries(INDUSTRIES)) {
      const before = map.size;
      try {
        const json = await queryOverpass(iso, filters, LIMIT);
        const leads = parse(json, iso, industry);
        for (const l of leads) if (!map.has(l.id)) map.set(l.id, l);
        console.log(`${iso} · ${industry}: ${leads.length} (total ${map.size})`);
      } catch (e) {
        console.log(`${iso} · ${industry}: FALHOU — ${String(e.message || e).slice(0, 90)}`);
      }
      if (map.size !== before) await writeFile(OUT, JSON.stringify([...map.values()]));
      await sleep(PAUSE_MS);
    }
  }

  const all = [...map.values()];
  const stats = {
    total: all.length,
    email: all.filter((l) => l.email).length,
    web: all.filter((l) => l.website).length,
    phone: all.filter((l) => l.phone).length,
  };
  await writeFile(OUT, JSON.stringify(all));
  console.log('FEITO:', JSON.stringify(stats), '→', OUT);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
