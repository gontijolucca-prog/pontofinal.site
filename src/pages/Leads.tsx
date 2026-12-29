import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Facebook,
  Globe,
  Instagram,
  Linkedin,
  Loader2,
  Lock,
  LogOut,
  MapPin,
  Play,
  Search,
  Square,
  X,
} from 'lucide-react';
import {
  COUNTRIES,
  INDUSTRIES,
  REGIONS,
  STATUSES,
  SWEEP_COUNTRIES,
  TEMPLATES,
  countryLabel,
  downloadText,
  fetchLeadsFromOverpass,
  industryLabel,
  mergeLeads,
  normalizeText,
  osmUrl,
  toCsv,
  type CrmMap,
  type Lead,
  type LeadStatus,
} from '../data/leads';
import './leads.css';

/* Página privada: hash SHA-256 de uma palavra-passe própria desta página (≠ Inbox).
   O gate é dissuasor (os dados são públicos do OpenStreetMap) — não usar a mesma do Inbox. */
const PASS_HASH = '4641caca8a3dde936d806c993793080b5fa2382dbc8cc56da5840c60d213dd7b';
const SESSION_KEY = 'pf-leads-unlocked';
const CRM_KEY = 'pf-leads-crm-v1';
const EXTRA_KEY = 'pf-leads-extra-v1';
const PAGE_SIZES = [25, 40, 50, 100];

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function loadCrm(): CrmMap {
  try {
    const raw = localStorage.getItem(CRM_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? (parsed as CrmMap) : {};
  } catch {
    return {};
  }
}

const asStr = (v: unknown): string => (typeof v === 'string' ? v : '');
const safeUrl = (v: unknown): string => {
  const s = asStr(v);
  return /^https?:\/\//i.test(s) ? s : '';
};

/** Valida e limpa um lead vindo do localStorage/seed (nunca confiar na forma dos dados). */
function normalizeLead(raw: unknown): Lead | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const id = asStr(r.id);
  const name = asStr(r.name);
  if (!id || !name) return null;
  return {
    id,
    name,
    industry: asStr(r.industry),
    country: asStr(r.country),
    city: asStr(r.city),
    street: asStr(r.street),
    website: safeUrl(r.website),
    phone: asStr(r.phone),
    email: asStr(r.email),
    instagram: safeUrl(r.instagram),
    facebook: safeUrl(r.facebook),
    linkedin: safeUrl(r.linkedin),
    lat: typeof r.lat === 'number' ? r.lat : null,
    lon: typeof r.lon === 'number' ? r.lon : null,
  };
}

function loadExtras(): Lead[] {
  try {
    const raw = localStorage.getItem(EXTRA_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeLead).filter((l): l is Lead => l !== null);
  } catch {
    return [];
  }
}

/** Devolve false se não conseguiu guardar (quota cheia) — os leads ficam em memória. */
function saveExtras(list: Lead[]): boolean {
  try {
    localStorage.setItem(EXTRA_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

function saveCrm(map: CrmMap): void {
  try {
    localStorage.setItem(CRM_KEY, JSON.stringify(map));
  } catch {
    /* ignorar */
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

/** Quanto mais fácil for contactar o lead, maior a pontuação (para ordenar por "melhor contacto"). */
function leadScore(l: Lead): number {
  return (l.email ? 4 : 0) + (l.website ? 2 : 0) + (l.phone ? 1 : 0) + (l.city ? 1 : 0);
}

/* ------------------------------- Porta privada ------------------------------- */

function PasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!pass || busy) return;
    setBusy(true);
    setError('');
    try {
      const hash = await sha256Hex(pass);
      if (hash === PASS_HASH) {
        try {
          sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          /* ignorar */
        }
        onUnlock();
      } else {
        setError('Palavra-passe errada.');
      }
    } catch {
      setError('Não foi possível validar neste browser.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ld ld-gate" lang="pt-PT">
      <form className="ld-gate-card" onSubmit={submit}>
        <span className="ld-gate-icon" aria-hidden="true">
          <Lock size={22} />
        </span>
        <p className="ld-kicker">PontoFinal.site · privado</p>
        <h1>Leads</h1>
        <p className="ld-gate-sub">Acesso reservado. Prospeção global para primeiro contacto.</p>
        <label htmlFor="ld-pass">Palavra-passe</label>
        <input
          id="ld-pass"
          type="password"
          autoComplete="current-password"
          autoFocus
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="Palavra-passe"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'ld-pass-error' : undefined}
        />
        {error && (
          <p className="ld-error" id="ld-pass-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="ld-btn ld-btn-red ld-btn-lg" disabled={busy || !pass}>
          {busy ? 'A validar…' : 'Entrar'}
        </button>
      </form>
    </div>
  );
}

/* --------------------------------- Página --------------------------------- */

export default function Leads() {
  // Página reservada: nunca indexar (o robots.txt não apanha rotas em hash).
  // Altera a meta robots existente (em vez de acrescentar outra) e repõe ao sair.
  useEffect(() => {
    let meta = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const created = !meta;
    const prev = meta?.getAttribute('content') ?? '';
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'noindex, nofollow');
    return () => {
      if (created) meta?.remove();
      else if (meta) meta.setAttribute('content', prev);
    };
  }, []);

  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  const [leads, setLeads] = useState<Lead[]>([]);
  const [crm, setCrm] = useState<CrmMap>({});
  const [seedState, setSeedState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [storageWarn, setStorageWarn] = useState(false);

  const leadsRef = useRef<Lead[]>([]);
  const extrasRef = useRef<Lead[]>([]);

  const commitLeads = useCallback((incoming: Lead[], persistExtra: boolean): number => {
    const before = new Set(leadsRef.current.map((l) => l.id));
    const { leads: merged, added } = mergeLeads(leadsRef.current, incoming);
    if (!added) return 0;
    if (persistExtra) {
      const fresh = merged.filter((l) => !before.has(l.id));
      extrasRef.current = [...extrasRef.current, ...fresh];
      setStorageWarn(!saveExtras(extrasRef.current));
    }
    leadsRef.current = merged;
    setLeads(merged);
    return added;
  }, []);

  // Carrega extras guardados + base estática (seed.json).
  useEffect(() => {
    if (!unlocked) return;
    let alive = true;
    setCrm(loadCrm());
    extrasRef.current = loadExtras();
    if (extrasRef.current.length) {
      leadsRef.current = extrasRef.current;
      setLeads(extrasRef.current);
    }
    setSeedState('loading');
    fetch('./leads/seed.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('seed'))))
      .then((j) => {
        if (!alive) return;
        const arr: unknown[] = Array.isArray(j) ? j : Array.isArray(j?.leads) ? j.leads : [];
        const valid = arr.map(normalizeLead).filter((l): l is Lead => l !== null);
        commitLeads(valid, false);
        setSeedState('ready');
      })
      .catch(() => {
        if (alive) setSeedState('error');
      });
    return () => {
      alive = false;
    };
  }, [unlocked, commitLeads]);

  const updateCrm = useCallback((id: string, patch: Partial<{ s: LeadStatus; n: string }>) => {
    setCrm((prev) => {
      const current = prev[id] ?? { s: 'novo' as LeadStatus, n: '' };
      const next = { ...prev, [id]: { ...current, ...patch } };
      saveCrm(next);
      return next;
    });
  }, []);

  /* -------- Gerador -------- */
  const [genCountry, setGenCountry] = useState('ES');
  const [genIndustry, setGenIndustry] = useState('contabilidade');
  const [genLimit, setGenLimit] = useState(300);
  const [genBusy, setGenBusy] = useState(false);
  const [genMsg, setGenMsg] = useState('');
  const [sweepBusy, setSweepBusy] = useState(false);
  const [sweepProgress, setSweepProgress] = useState<{ index: number; country: string; found: number } | null>(null);
  const sweepAbort = useRef(false);
  const sweepCtrl = useRef<AbortController | null>(null);
  const genCtrl = useRef<AbortController | null>(null);

  // Se a página fechar a meio, cancela pedidos pendentes.
  useEffect(
    () => () => {
      sweepAbort.current = true;
      sweepCtrl.current?.abort();
      genCtrl.current?.abort();
    },
    [],
  );

  const doGenerate = async () => {
    const industry = INDUSTRIES.find((i) => i.id === genIndustry);
    if (!industry || genBusy || sweepBusy) return;
    setGenBusy(true);
    setGenMsg('');
    const ctrl = new AbortController();
    genCtrl.current = ctrl;
    try {
      const found = await fetchLeadsFromOverpass(genCountry, industry, genLimit, ctrl.signal);
      if (ctrl.signal.aborted) return;
      const added = commitLeads(found, true);
      setGenMsg(
        found.length
          ? `${found.length} leads encontrados em ${countryLabel(genCountry)} · ${added} novos adicionados à lista.`
          : `Nenhum negócio encontrado em ${countryLabel(genCountry)} com estes filtros. Tenta outro setor ou país.`,
      );
    } catch (e) {
      if (!ctrl.signal.aborted) setGenMsg(e instanceof Error ? e.message : 'Falha ao contactar o Overpass.');
    } finally {
      genCtrl.current = null;
      setGenBusy(false);
    }
  };

  const doSweep = async () => {
    const industry = INDUSTRIES.find((i) => i.id === genIndustry);
    if (!industry || genBusy || sweepBusy) return;
    sweepAbort.current = false;
    setSweepBusy(true);
    setGenMsg('');
    let totalFound = 0;
    let totalAdded = 0;
    let errors = 0;
    for (let i = 0; i < SWEEP_COUNTRIES.length; i++) {
      if (sweepAbort.current) break;
      const iso = SWEEP_COUNTRIES[i];
      setSweepProgress({ index: i, country: countryLabel(iso), found: totalFound });
      const ctrl = new AbortController();
      sweepCtrl.current = ctrl;
      try {
        const found = await fetchLeadsFromOverpass(iso, industry, 250, ctrl.signal);
        if (sweepAbort.current) break;
        totalFound += found.length;
        totalAdded += commitLeads(found, true);
      } catch {
        if (!sweepAbort.current) errors += 1;
      }
      setSweepProgress({ index: i + 1, country: countryLabel(iso), found: totalFound });
      if (i < SWEEP_COUNTRIES.length - 1 && !sweepAbort.current) await sleep(700);
    }
    sweepCtrl.current = null;
    setSweepBusy(false);
    setSweepProgress(null);
    setGenMsg(
      `Varrimento ${sweepAbort.current ? 'interrompido' : 'concluído'}: ${totalFound} encontrados, ${totalAdded} novos${
        errors ? `, ${errors} país(es) falharam` : ''
      }.`,
    );
  };

  const stopSweep = () => {
    sweepAbort.current = true;
    sweepCtrl.current?.abort();
  };

  /* -------- Estatísticas -------- */
  const stats = useMemo(() => {
    let email = 0;
    let web = 0;
    let phone = 0;
    let contacted = 0;
    let clients = 0;
    for (const l of leads) {
      if (l.email) email += 1;
      if (l.website) web += 1;
      if (l.phone) phone += 1;
      const s = crm[l.id]?.s ?? 'novo';
      if (s !== 'novo') contacted += 1;
      if (s === 'cliente') clients += 1;
    }
    return { total: leads.length, email, web, phone, contacted, clients };
  }, [leads, crm]);

  /* -------- Filtros -------- */
  const [search, setSearch] = useState('');
  const [fCountry, setFCountry] = useState('todos');
  const [fIndustry, setFIndustry] = useState('todos');
  const [fStatus, setFStatus] = useState('todos');
  const [emailOnly, setEmailOnly] = useState(false);
  const [webOnly, setWebOnly] = useState(false);
  const [contactOnly, setContactOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'quality' | 'country' | 'name' | 'industry'>('quality');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(40);

  const countryCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const l of leads) m.set(l.country, (m.get(l.country) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => countryLabel(a[0]).localeCompare(countryLabel(b[0]), 'pt'));
  }, [leads]);

  const industryCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const l of leads) m.set(l.industry, (m.get(l.industry) ?? 0) + 1);
    return INDUSTRIES.map((i) => ({ id: i.id, label: i.label, count: m.get(i.id) ?? 0 })).filter((i) => i.count > 0);
  }, [leads]);

  const filtered = useMemo(() => {
    const q = normalizeText(search);
    const rows = leads.filter((l) => {
      if (fCountry !== 'todos' && l.country !== fCountry) return false;
      if (fIndustry !== 'todos' && l.industry !== fIndustry) return false;
      if (emailOnly && !l.email) return false;
      if (webOnly && !l.website) return false;
      if (contactOnly && !l.email && !l.website && !l.phone) return false;
      const status = crm[l.id]?.s ?? 'novo';
      if (fStatus !== 'todos' && status !== fStatus) return false;
      if (q) {
        const hay = normalizeText(`${l.name} ${l.city} ${l.street} ${l.website} ${l.email}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    rows.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name, 'pt');
      if (sortBy === 'industry') {
        return industryLabel(a.industry).localeCompare(industryLabel(b.industry), 'pt') || a.name.localeCompare(b.name, 'pt');
      }
      if (sortBy === 'country') {
        return (
          countryLabel(a.country).localeCompare(countryLabel(b.country), 'pt') ||
          a.city.localeCompare(b.city, 'pt') ||
          a.name.localeCompare(b.name, 'pt')
        );
      }
      return (
        leadScore(b) - leadScore(a) ||
        countryLabel(a.country).localeCompare(countryLabel(b.country), 'pt') ||
        a.name.localeCompare(b.name, 'pt')
      );
    });
    return rows;
  }, [leads, crm, search, fCountry, fIndustry, fStatus, emailOnly, webOnly, contactOnly, sortBy]);

  useEffect(() => {
    setPage(1);
  }, [search, fCountry, fIndustry, fStatus, emailOnly, webOnly, contactOnly, sortBy, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageItems = filtered.slice((Math.min(page, totalPages) - 1) * pageSize, Math.min(page, totalPages) * pageSize);
  const filteredWithEmail = filtered.filter((l) => l.email).length;

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const clearFilters = () => {
    setSearch('');
    setFCountry('todos');
    setFIndustry('todos');
    setFStatus('todos');
    setEmailOnly(false);
    setWebOnly(false);
    setContactOnly(false);
  };

  /* -------- Ações -------- */
  const [copied, setCopied] = useState<string | null>(null);
  const copyTimer = useRef<number | null>(null);

  const copyText = async (text: string, key: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        /* ignorar */
      }
      ta.remove();
    }
    setCopied(key);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(null), 1600);
  };

  const exportCsv = () => {
    const stamp = new Date().toISOString().slice(0, 10);
    downloadText(`leads-pontofinal-${stamp}.csv`, toCsv(filtered, crm), 'text/csv;charset=utf-8');
  };

  const copyAllEmails = () => {
    const emails = filtered.map((l) => l.email).filter(Boolean).join(', ');
    copyText(emails, 'all-emails');
  };

  const logout = () => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignorar */
    }
    setUnlocked(false);
  };

  const clearLocalData = () => {
    if (!window.confirm('Apagar estados, notas e leads gerados guardados neste browser? A base inicial mantém-se.')) return;
    try {
      localStorage.removeItem(CRM_KEY);
      localStorage.removeItem(EXTRA_KEY);
    } catch {
      /* ignorar */
    }
    window.location.reload();
  };

  if (!unlocked) return <PasswordGate onUnlock={() => setUnlocked(true)} />;

  return (
    <div className="ld" lang="pt-PT">
      <div className="ld-wrap">
        {/* ---------- Topo ---------- */}
        <header className="ld-top">
          <div>
            <p className="ld-kicker">PontoFinal.site · privado</p>
            <h1>Leads</h1>
            <p className="ld-sub">
              Prospeção global para primeiro contacto. Dados públicos do OpenStreetMap — gera por país e setor, em qualquer parte do mundo.
            </p>
          </div>
          <div className="ld-top-actions">
            <a className="ld-btn ld-btn-ghost" href="#/">
              Ver site
            </a>
            <button type="button" className="ld-btn ld-btn-ghost" onClick={logout}>
              <LogOut size={15} aria-hidden="true" /> Sair
            </button>
          </div>
        </header>

        {/* ---------- Estatísticas ---------- */}
        <ul className="ld-stats" aria-label="Resumo da lista">
          <li>
            <strong>{stats.total}</strong>
            <span>Leads na lista</span>
          </li>
          <li>
            <strong>{stats.email}</strong>
            <span>Com email</span>
          </li>
          <li>
            <strong>{stats.web}</strong>
            <span>Com website</span>
          </li>
          <li>
            <strong>{stats.phone}</strong>
            <span>Com telefone</span>
          </li>
          <li>
            <strong>{stats.contacted}</strong>
            <span>Já contactados</span>
          </li>
          <li>
            <strong>{stats.clients}</strong>
            <span>Clientes</span>
          </li>
        </ul>

        {/* ---------- Gerador ---------- */}
        <section className="ld-card ld-gen" aria-labelledby="ld-gen-title">
          <div className="ld-card-head">
            <h2 id="ld-gen-title">Gerar leads</h2>
            <p>Fonte: OpenStreetMap via Overpass API. Seleciona país e setor — ou varre 12 países europeus de uma vez.</p>
          </div>
          <div className="ld-gen-row">
            <div className="ld-field">
              <label htmlFor="ld-pais">País</label>
              <select id="ld-pais" value={genCountry} onChange={(e) => setGenCountry(e.target.value)}>
                {REGIONS.map((region) => (
                  <optgroup key={region} label={region}>
                    {COUNTRIES.filter((c) => c.region === region).map((c) => (
                      <option key={c.iso} value={c.iso}>
                        {c.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <div className="ld-field">
              <label htmlFor="ld-setor">Setor</label>
              <select id="ld-setor" value={genIndustry} onChange={(e) => setGenIndustry(e.target.value)}>
                {INDUSTRIES.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="ld-field ld-field-sm">
              <label htmlFor="ld-limite">Máximo</label>
              <select id="ld-limite" value={genLimit} onChange={(e) => setGenLimit(Number(e.target.value))}>
                {[150, 300, 600, 1000].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
            <button type="button" className="ld-btn ld-btn-red" onClick={doGenerate} disabled={genBusy || sweepBusy}>
              {genBusy ? <Loader2 size={16} className="ld-spin" aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              {genBusy ? 'A procurar…' : 'Procurar leads'}
            </button>
            <button type="button" className="ld-btn ld-btn-dark" onClick={doSweep} disabled={genBusy || sweepBusy}>
              {sweepBusy ? <Loader2 size={16} className="ld-spin" aria-hidden="true" /> : <Globe size={15} aria-hidden="true" />}
              Varrer Europa
            </button>
          </div>

          {sweepBusy && sweepProgress && (
            <div className="ld-progress" role="status">
              <div className="ld-progress-bar" aria-hidden="true">
                <span style={{ width: `${Math.round((sweepProgress.index / SWEEP_COUNTRIES.length) * 100)}%` }} />
              </div>
              <p>
                {sweepProgress.index + 1 > SWEEP_COUNTRIES.length
                  ? 'A terminar…'
                  : `${sweepProgress.index + 1} de ${SWEEP_COUNTRIES.length} · ${sweepProgress.country}`}{' '}
                · {sweepProgress.found} encontrados
              </p>
              <button type="button" className="ld-btn ld-btn-ghost ld-btn-sm" onClick={stopSweep}>
                <Square size={12} aria-hidden="true" /> Parar
              </button>
            </div>
          )}

          {genMsg && (
            <p className="ld-gen-msg" role="status">
              {genMsg}
            </p>
          )}
          <p className="ld-hint">
            O varrimento percorre {SWEEP_COUNTRIES.length} países ({SWEEP_COUNTRIES.join(', ')}) para o setor escolhido, até 250 leads por país. Cada pesquisa
            pode demorar até um minuto (mais em países grandes); podes continuar a filtrar enquanto a lista cresce.
          </p>
        </section>

        {/* ---------- Modelos de email ---------- */}
        <details className="ld-card ld-tpl">
          <summary>
            Modelos para primeiro contacto <span>PT + EN · 4 partes: personalização → problema → solução → convite</span>
          </summary>
          <div className="ld-tpl-grid">
            {TEMPLATES.map((tpl) => (
              <article key={tpl.id} className="ld-tpl-card">
                <div className="ld-tpl-head">
                  <strong>{tpl.label}</strong>
                  <button
                    type="button"
                    className="ld-btn ld-btn-sm ld-btn-ghost"
                    onClick={() => copyText(`${tpl.subject}\n\n${tpl.body}`, `tpl:${tpl.id}`)}
                  >
                    {copied === `tpl:${tpl.id}` ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                    {copied === `tpl:${tpl.id}` ? 'Copiado' : 'Copiar'}
                  </button>
                </div>
                <p className="ld-tpl-subject">
                  <span>Assunto:</span> {tpl.subject}
                </p>
                <pre className="ld-tpl-body">{tpl.body}</pre>
              </article>
            ))}
          </div>
          <p className="ld-hint">
            Substitui os campos entre chavetas por dados reais do lead (ex.: {'{{empresa}}'}, {'{{cidade}}'}, {'{{gancho}}'}, {'{{dor}}'}, {'{{exemplo_agente}}'}, {'{{o_teu_nome}}'}).
            Personaliza sempre e confirma o negócio antes de enviar. Os modelos já incluem identificação e forma de oposição. Em Portugal, o email não
            solicitado a empresas exige interesse legítimo e respeito pelo DL 7/2004 e pelo RGPD; na Alemanha e na Áustria não envies email não solicitado.
          </p>
        </details>

        {/* ---------- Filtros ---------- */}
        <section className="ld-card ld-filters" aria-label="Filtros">
          <div className="ld-search">
            <Search size={17} aria-hidden="true" />
            <label htmlFor="ld-search" className="ld-sr-only">
              Procurar lead
            </label>
            <input
              id="ld-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Procurar por empresa, cidade, website ou email…"
            />
            {search && (
              <button type="button" onClick={() => setSearch('')} aria-label="Limpar pesquisa">
                <X size={15} />
              </button>
            )}
          </div>
          <div className="ld-filter-grid">
            <div className="ld-field">
              <label htmlFor="ld-f-pais">País</label>
              <select id="ld-f-pais" value={fCountry} onChange={(e) => setFCountry(e.target.value)}>
                <option value="todos">Todos ({leads.length})</option>
                {countryCounts.map(([iso, n]) => (
                  <option key={iso} value={iso}>
                    {countryLabel(iso)} ({n})
                  </option>
                ))}
              </select>
            </div>
            <div className="ld-field">
              <label htmlFor="ld-f-setor">Setor</label>
              <select id="ld-f-setor" value={fIndustry} onChange={(e) => setFIndustry(e.target.value)}>
                <option value="todos">Todos</option>
                {industryCounts.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.label} ({i.count})
                  </option>
                ))}
              </select>
            </div>
            <div className="ld-field">
              <label htmlFor="ld-f-estado">Estado</label>
              <select id="ld-f-estado" value={fStatus} onChange={(e) => setFStatus(e.target.value)}>
                <option value="todos">Todos</option>
                {STATUSES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="ld-field">
              <label htmlFor="ld-f-ordem">Ordenar por</label>
              <select
                id="ld-f-ordem"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'quality' | 'country' | 'name' | 'industry')}
              >
                <option value="quality">Melhor contacto</option>
                <option value="country">País e cidade</option>
                <option value="name">Nome</option>
                <option value="industry">Setor</option>
              </select>
            </div>
          </div>
          <div className="ld-filter-toggles">
            <label className="ld-check">
              <input type="checkbox" checked={emailOnly} onChange={(e) => setEmailOnly(e.target.checked)} /> Só com email
            </label>
            <label className="ld-check">
              <input type="checkbox" checked={webOnly} onChange={(e) => setWebOnly(e.target.checked)} /> Só com website
            </label>
            <label className="ld-check">
              <input type="checkbox" checked={contactOnly} onChange={(e) => setContactOnly(e.target.checked)} /> Só com contactos diretos
            </label>
            <button type="button" className="ld-linkbtn" onClick={clearFilters}>
              Limpar filtros
            </button>
          </div>
        </section>

        {/* ---------- Resultados ---------- */}
        <section className="ld-results" aria-label="Lista de leads">
          <div className="ld-results-bar">
            <p className="ld-count" role="status" aria-live="polite">
              <strong>{filtered.length}</strong> de {leads.length} leads
              {filteredWithEmail > 0 ? ` · ${filteredWithEmail} com email` : ''}
              {seedState === 'loading' && leads.length === 0 ? ' · a carregar base…' : ''}
            </p>
            <div className="ld-results-actions">
              <button type="button" className="ld-btn ld-btn-sm ld-btn-ghost" onClick={copyAllEmails} disabled={!filteredWithEmail}>
                {copied === 'all-emails' ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                {copied === 'all-emails' ? 'Emails copiados' : `Copiar emails (${filteredWithEmail})`}
              </button>
              <button type="button" className="ld-btn ld-btn-sm ld-btn-dark" onClick={exportCsv} disabled={!filtered.length}>
                <Download size={14} aria-hidden="true" /> Exportar CSV ({filtered.length})
              </button>
            </div>
          </div>

          {storageWarn && (
            <p className="ld-warn" role="status">
              Aviso: o browser não tem espaço para guardar os leads gerados — ficam disponíveis só nesta sessão. Exporta o CSV para não os perderes.
            </p>
          )}

          {seedState === 'error' && leads.length === 0 && (
            <div className="ld-empty">
              <strong>Não foi possível carregar a base de leads.</strong>
              <span>Usa o gerador acima para procurar leads diretamente no OpenStreetMap.</span>
            </div>
          )}

          {seedState !== 'error' && leads.length === 0 && (
            <div className="ld-empty">
              <strong>{seedState === 'loading' ? 'A carregar base de leads…' : 'Ainda não há leads.'}</strong>
              <span>Usa o gerador acima: escolhe país e setor e clica em “Procurar leads” ou “Varrer Europa”.</span>
            </div>
          )}

          {leads.length > 0 && filtered.length === 0 && (
            <div className="ld-empty">
              <strong>Nenhum lead com estes filtros.</strong>
              <button type="button" className="ld-linkbtn" onClick={clearFilters}>
                Limpar filtros
              </button>
            </div>
          )}

          {pageItems.length > 0 && (
            <>
              <div className="ld-table" role="table" aria-label="Leads">
                <div className="ld-row ld-row-head" role="row">
                  <span role="columnheader">Empresa</span>
                  <span role="columnheader">Setor</span>
                  <span role="columnheader">Localização</span>
                  <span role="columnheader">Contactos</span>
                  <span role="columnheader">Estado e nota</span>
                </div>

                {pageItems.map((l) => {
                  const status = crm[l.id]?.s ?? 'novo';
                  const note = crm[l.id]?.n ?? '';
                  const socials = [
                    l.website ? { href: l.website, Icon: Globe, label: 'Website' } : null,
                    l.instagram ? { href: l.instagram, Icon: Instagram, label: 'Instagram' } : null,
                    l.facebook ? { href: l.facebook, Icon: Facebook, label: 'Facebook' } : null,
                    l.linkedin ? { href: l.linkedin, Icon: Linkedin, label: 'LinkedIn' } : null,
                    {
                      href: `https://www.google.com/search?q=${encodeURIComponent(`${l.name} ${l.city}`)}`,
                      Icon: Search,
                      label: 'Pesquisar no Google',
                    },
                    l.id.startsWith('osm:') ? { href: osmUrl(l), Icon: MapPin, label: 'Ver no OpenStreetMap' } : null,
                  ].filter(Boolean) as { href: string; Icon: typeof Globe; label: string }[];

                  return (
                    <div key={l.id} className="ld-row" role="row">
                      <div className="ld-cell ld-cell-company" role="cell">
                        <strong>{l.name}</strong>
                        <div className="ld-mini">
                          {socials.map(({ href, Icon, label }) => (
                            <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label} aria-label={`${label}: ${l.name}`}>
                              <Icon size={14} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>
                      <div className="ld-cell" role="cell">
                        <span className="ld-tag">{industryLabel(l.industry)}</span>
                      </div>
                      <div className="ld-cell" role="cell">
                        <span className="ld-loc">{l.city ? `${l.city}, ${countryLabel(l.country)}` : countryLabel(l.country)}</span>
                        {l.street && <span className="ld-street">{l.street}</span>}
                      </div>
                      <div className="ld-cell ld-cell-contacts" role="cell">
                        {l.email ? (
                          <span className="ld-contact-line">
                            <a href={`mailto:${l.email}`} className="ld-email" title={l.email}>
                              {l.email}
                            </a>
                            <button
                              type="button"
                              className="ld-iconbtn"
                              aria-label={`Copiar email de ${l.name}`}
                              title="Copiar email"
                              onClick={() => copyText(l.email, `email:${l.id}`)}
                            >
                              {copied === `email:${l.id}` ? <Check size={13} /> : <Copy size={13} />}
                            </button>
                          </span>
                        ) : (
                          <span className="ld-muted">sem email</span>
                        )}
                        {l.phone && (
                          <a href={`tel:${l.phone.replace(/\s+/g, '')}`} className="ld-phone">
                            {l.phone}
                          </a>
                        )}
                        {l.website && (
                          <a href={l.website} target="_blank" rel="noopener noreferrer" className="ld-site" title={l.website}>
                            {l.website.replace(/^https?:\/\//i, '').replace(/\/$/, '')}
                            <ExternalLink size={11} aria-hidden="true" />
                          </a>
                        )}
                        {!l.email && !l.phone && !l.website && <span className="ld-muted">sem contactos diretos</span>}
                      </div>
                      <div className="ld-cell ld-cell-crm" role="cell">
                        <select
                          className={`ld-status is-${status}`}
                          value={status}
                          aria-label={`Estado de ${l.name}`}
                          onChange={(e) => updateCrm(l.id, { s: e.target.value as LeadStatus })}
                        >
                          {STATUSES.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          className="ld-note"
                          defaultValue={note}
                          placeholder="Nota…"
                          aria-label={`Nota para ${l.name}`}
                          onBlur={(e) => {
                            const value = e.target.value.trim();
                            if (value !== (crm[l.id]?.n ?? '')) updateCrm(l.id, { n: value });
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="ld-pager">
                <span>
                  Página {Math.min(page, totalPages)} de {totalPages}
                </span>
                <div className="ld-pager-btns">
                  <button type="button" className="ld-btn ld-btn-sm ld-btn-ghost" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1}>
                    <ChevronLeft size={14} aria-hidden="true" /> Anterior
                  </button>
                  <button
                    type="button"
                    className="ld-btn ld-btn-sm ld-btn-ghost"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page >= totalPages}
                  >
                    Próxima <ChevronRight size={14} aria-hidden="true" />
                  </button>
                </div>
                <label className="ld-pagesize">
                  Por página
                  <select value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
                    {PAGE_SIZES.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </>
          )}
        </section>

        <footer className="ld-foot">
          <p>
            Dados © OpenStreetMap contributors (ODbL). Confirma sempre o negócio antes do primeiro contacto · Página reservada — não divulgada.
          </p>
          <button type="button" className="ld-linkbtn" onClick={clearLocalData}>
            Apagar dados guardados neste browser (estados, notas e leads gerados)
          </button>
        </footer>
      </div>
    </div>
  );
}
