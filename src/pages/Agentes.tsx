import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Blocks,
  Building2,
  Calculator,
  Car,
  Dumbbell,
  GraduationCap,
  HardHat,
  Hotel,
  KeyRound,
  ListChecks,
  Megaphone,
  Pill,
  Scale,
  Search,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  Truck,
  UserRound,
  UtensilsCrossed,
  Warehouse,
  X,
  type LucideIcon,
} from 'lucide-react';
import AgentDemo from '../components/AgentDemo';
import AgentRequestForm from '../components/AgentRequestForm';
import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Check } from '../components/Icons';
import { useReveal } from '../hooks/useReveal';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { format, Rich, useI18n, usePageMeta } from '../i18n';
import { normalizeText, type Agent, type AgentCategory } from '../data/agents';
import { useAgentLocale } from '../data/agents.i18n';
import './agentes.css';

const CAT_ICONS: Record<string, LucideIcon> = {
  contabilidade: Calculator,
  oficinas: Car,
  clinicas: Stethoscope,
  imobiliarias: Building2,
  restaurantes: UtensilsCrossed,
  retalho: ShoppingBag,
  advogados: Scale,
  ginasios: Dumbbell,
  construcao: HardHat,
  marketing: Megaphone,
  logistica: Truck,
  farmacias: Pill,
  hotelaria: Hotel,
  seguros: ShieldCheck,
  recrutamento: UserRound,
  distribuicao: Warehouse,
  educacao: GraduationCap,
};

/** Pesquisas de exemplo no painel do hero — cada índice aponta a um agente real do catálogo. */
const HERO_QUERY_AGENT_IDS = [
  'orcamentista-oficina',
  'lancador-faturas',
  'recepcionista-clinica',
  'gestor-reservas',
];

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/** Ecrãs estreitos usam o placeholder curto da pesquisa (senão fica cortado a meio). */
function useNarrow(maxWidth = 640): boolean {
  const [narrow, setNarrow] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(`(max-width: ${maxWidth}px)`).matches : false,
  );
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${maxWidth}px)`);
    const onChange = () => setNarrow(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [maxWidth]);
  return narrow;
}

/* ---------------------------------- Hero ---------------------------------- */

function HeroFinder({
  agents,
  categories,
}: {
  agents: Agent[];
  categories: AgentCategory[];
}) {
  const { t } = useI18n();
  const A = t.agents;
  const reduced = usePrefersReducedMotion();
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState(0);
  const queries = A.finder.queries;
  const q = queries[idx % queries.length];
  const done = reduced || typed >= q.length;

  useEffect(() => {
    if (reduced) return;
    if (typed < q.length) {
      const timer = window.setTimeout(() => setTyped((n) => n + 1), 92);
      return () => window.clearTimeout(timer);
    }
    const timer = window.setTimeout(() => {
      setIdx((i) => (i + 1) % queries.length);
      setTyped(0);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [typed, q, reduced, queries.length]);

  const agentId = HERO_QUERY_AGENT_IDS[idx % HERO_QUERY_AGENT_IDS.length];
  const agent = agents.find((a) => a.id === agentId) ?? agents[0];
  const cat = categories.find((c) => c.id === agent?.category);
  const shown = reduced ? q : q.slice(0, typed);

  if (!agent) return null;

  return (
    <div className="pf-hero-visual ag-hero-visual">
      <div className="pf-spin-badge" aria-hidden="true">
        <svg viewBox="0 0 140 140">
          <defs>
            <path id="ag-badge-circle" d="M70,70 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
          </defs>
          <circle cx="70" cy="70" r="68" fill="#E5240B" />
          <text className="pf-badge-text">
            <textPath href="#ag-badge-circle" startOffset="0">
              {A.badge}
            </textPath>
          </text>
        </svg>
        <span className="pf-badge-core">
          <Asterisk size={24} />
        </span>
      </div>

      <div className="ag-finder" role="img" aria-label={format(A.finder.aria, { q, agent: agent.name })}>
        <div className="ag-finder-top">
          <span className="pf-live">
            <i aria-hidden="true" /> {A.finder.live}
          </span>
        </div>

        <div className="ag-finder-search">
          <Search size={19} aria-hidden="true" />
          <span className="ag-finder-query">
            {shown}
            <i className="ag-caret" />
          </span>
        </div>

        <div className="ag-finder-stage">
          {done ? (
            <div className="ag-finder-card" key={idx}>
              <span className="ag-finder-kicker">
                {cat?.name} · {agent.tools[0]}
              </span>
              <strong>{agent.name}</strong>
              <p>{agent.pain}</p>
              <span className="ag-finder-match">
                <Check size={12} /> {A.finder.found}
              </span>
            </div>
          ) : (
            <div className="ag-finder-scan" key="scan">
              <span className="ag-scan-bar" />
              <span className="ag-scan-text">
                {format(A.finder.scanning, { n: agents.length })}
                <span className="ag-typing">
                  <i />
                  <i />
                  <i />
                </span>
              </span>
              <span className="ag-scan-row" />
              <span className="ag-scan-row ag-scan-row-short" />
            </div>
          )}
        </div>

        <div className="ag-finder-foot">
          <span>{format(A.finder.footLeft, { n: agents.length })}</span>
          <span>{A.finder.footRight}</span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- Cartão --------------------------------- */

function AgentCard({
  agent,
  ordinal,
  delayIndex,
  categoryName,
  onRequest,
}: {
  agent: Agent;
  ordinal: number;
  delayIndex: number;
  categoryName: string;
  onRequest: (agentId: string) => void;
}) {
  const { t } = useI18n();
  const A = t.agents;

  return (
    <article
      className="ag-card"
      style={{ ['--i' as string]: delayIndex }}
      aria-labelledby={`ag-${agent.id}-title`}
    >
      <div className="ag-card-top">
        <span className="ag-card-cat">{categoryName}</span>
        <span className="ag-card-idx" aria-hidden="true">
          {String(ordinal).padStart(2, '0')}
        </span>
      </div>

      <h3 id={`ag-${agent.id}-title`} className="ag-card-name">
        {agent.name}
      </h3>
      <p className="ag-card-pain">{agent.pain}</p>

      <AgentDemo agent={agent} />

      <div className="ag-card-body">
        <p className="ag-card-label">{A.cardLabel}</p>
        <ol className="ag-does">
          {agent.does.map((d, i) => (
            <li key={d}>
              <span aria-hidden="true">{i + 1}</span>
              <p>{d}</p>
            </li>
          ))}
        </ol>

        <div className="ag-example">
          <span className="ag-example-label">{A.exampleLabel}</span>
          <p>{agent.example}</p>
        </div>
      </div>

      <div className="ag-card-foot">
        <ul className="ag-tools" aria-label={A.toolsAria}>
          {agent.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <button type="button" className="pf-btn pf-btn-dark ag-card-cta" onClick={() => onRequest(agent.id)}>
          {A.cardCta}
          <ArrowUpRight size={17} />
        </button>
      </div>
    </article>
  );
}

/* ---------------------------------- Página ---------------------------------- */

export default function Agentes() {
  const { t, lang } = useI18n();
  const A = t.agents;
  const { agents, categories } = useAgentLocale(lang);
  const narrow = useNarrow();
  useReveal(lang, agents.length > 0);
  usePageMeta(t.meta.agentsTitle, t.meta.agentsDescription);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('todos');
  const [modalAgentId, setModalAgentId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);

  const modalAgent = useMemo(
    () => (modalAgentId ? agents.find((a) => a.id === modalAgentId) ?? null : null),
    [agents, modalAgentId],
  );

  // Mantém os resultados à vista: se o utilizador já passou da barra de pesquisa,
  // volta a ancorar a barra no topo quando muda de filtro (senão a página encolhe
  // e ele fica perdido lá em baixo).
  const anchorCatalog = (behavior: ScrollBehavior) => {
    const el = anchorRef.current;
    if (!el) return;
    const abs = el.getBoundingClientRect().top + window.scrollY;
    if (window.scrollY > abs - 84) {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: Math.max(0, abs - 84), behavior });
      });
    }
  };

  const selectCategory = (id: string) => {
    setCategory(id);
    anchorCatalog('smooth');
  };

  const clearFilters = () => {
    setQuery('');
    setCategory('todos');
    anchorCatalog('smooth');
  };

  // Abre/fecha a janela de avaliação (dialog nativo: prende o foco e fecha com Esc).
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (modalAgentId && !d.open) {
      d.showModal();
      document.body.style.overflow = 'hidden';
      d.querySelector<HTMLInputElement>('input[name="nome_empresa"]')?.focus();
    } else if (!modalAgentId && d.open) {
      d.close();
    }
  }, [modalAgentId]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      setModalAgentId(null);
      document.body.style.overflow = '';
    };
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close();
    };
    d.addEventListener('close', onClose);
    d.addEventListener('click', onClick);
    return () => {
      d.removeEventListener('close', onClose);
      d.removeEventListener('click', onClick);
      document.body.style.overflow = '';
    };
  }, []);

  // Se o idioma mudar, o filtro de setor tem de continuar a existir no catálogo novo.
  useEffect(() => {
    if (category !== 'todos' && !categories.some((c) => c.id === category)) setCategory('todos');
  }, [categories, category]);

  const filteredGroups = useMemo(() => {
    const q = normalizeText(query);
    const words = q ? q.split(/\s+/).filter(Boolean) : [];
    return categories
      .map((cat) => {
        const list = agents.filter((a) => {
          if (a.category !== cat.id) return false;
          if (!words.length) return true;
          const hay = normalizeText(
            [a.name, a.pain, a.does.join(' '), a.example, a.tools.join(' '), a.keywords, cat.name, cat.who].join(' '),
          );
          return words.every((w) => hay.includes(w));
        });
        return { cat, agents: list };
      })
      .filter((g) => g.agents.length > 0);
  }, [agents, categories, query]);

  const visibleGroups = useMemo(
    () => (category === 'todos' ? filteredGroups : filteredGroups.filter((g) => g.cat.id === category)),
    [filteredGroups, category],
  );

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    filteredGroups.forEach((g) => m.set(g.cat.id, g.agents.length));
    return m;
  }, [filteredGroups]);

  const totalMatches = useMemo(() => filteredGroups.reduce((n, g) => n + g.agents.length, 0), [filteredGroups]);
  const shownCount = useMemo(() => visibleGroups.reduce((n, g) => n + g.agents.length, 0), [visibleGroups]);
  const activeCat = category !== 'todos' ? categories.find((c) => c.id === category) : undefined;
  const qTrim = query.trim();

  const noun = (n: number, one: string, many: string) => (n === 1 ? one : many);
  const countText = qTrim
    ? `${shownCount} ${noun(shownCount, A.units.resultOne, A.units.resultMany)} ${format(A.forQuery, { q: qTrim })}`
    : `${format(A.countAll, { shown: shownCount, total: agents.length })}${activeCat ? ` · ${activeCat.name}` : ''}`;

  const emptyTitle =
    qTrim && activeCat
      ? format(A.emptyForIn, { cat: activeCat.name, q: qTrim })
      : qTrim
        ? format(A.emptyFor, { q: qTrim })
        : activeCat
          ? format(A.emptyIn, { cat: activeCat.name })
          : A.emptyTitle;

  // Catálogo do idioma ainda a carregar (chunk dinâmico) — evita mostrar PT a piscar.
  if (!agents.length) {
    return (
      <main className="pf-main ag-page">
        <div className="ag-loading" role="status" aria-live="polite">
          <span className="ag-empty-star" aria-hidden="true">
            <Asterisk size={26} />
          </span>
          <p>{t.common.loading}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="pf-main ag-page">
      {/* ============ HERO ============ */}
      <header className="pf-hero ag-hero">
        <div className="pf-wrap pf-hero-grid">
          <div className="pf-hero-copy">
            <p className="ag-kicker">
              <span aria-hidden="true">
                <Asterisk size={13} />
              </span>
              {A.kicker}
            </p>
            <h1>
              <span className="pf-line">
                <span style={{ ['--d' as string]: '0.05s' }}>
                  <Rich text={A.h1a} />
                </span>
              </span>
              <span className="pf-line">
                <span style={{ ['--d' as string]: '0.15s' }}>
                  <Rich text={A.h1b} />
                </span>
              </span>
              <span className="pf-line">
                <span style={{ ['--d' as string]: '0.25s' }}>
                  <Rich text={A.h1c} />
                </span>
              </span>
            </h1>
            <p className="pf-hero-sub">{format(A.sub, { n: agents.length })}</p>
            <div className="pf-hero-cta">
              <button type="button" className="pf-btn pf-btn-red pf-btn-lg" onClick={() => goTo('catalogo')}>
                {A.ctaExplore}
                <ArrowDown size={18} />
              </button>
              <button type="button" className="pf-btn pf-btn-ghost pf-btn-lg" onClick={() => goTo('como-funciona')}>
                {A.ctaHow}
                <ArrowDown size={18} />
              </button>
            </div>
            <p className="ag-hero-note">{A.note}</p>
          </div>

          <HeroFinder agents={agents} categories={categories} />
        </div>
      </header>

      {/* ============ MARQUEE ============ */}
      <div className="pf-marquee" aria-hidden="true">
        <div className="pf-marquee-track">
          {[0, 1].map((g) => (
            <div className="pf-marquee-group" key={g}>
              {agents.map((a) => (
                <span key={a.id} className="pf-marquee-item">
                  {a.name}
                  <Asterisk size={24} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ============ CATÁLOGO ============ */}
      <section id="catalogo" className="pf-sec ag-catalog" aria-labelledby="ag-catalog-title">
        <div className="pf-wrap">
          <div className="ag-catalog-head" data-reveal>
            <h2 id="ag-catalog-title" className="pf-h2">
              <Rich text={A.catalogTitle} />
            </h2>
            <p className="pf-lead">{A.catalogLead}</p>
          </div>

          <div ref={anchorRef} aria-hidden="true" />
          <div className="ag-toolbar" role="search">
            <div className="ag-search">
              <Search size={20} aria-hidden="true" />
              <label htmlFor="ag-search-input" className="pf-sr-only">
                {A.searchLabel}
              </label>
              <input
                id="ag-search-input"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  anchorCatalog('auto');
                }}
                placeholder={narrow ? A.searchPlaceholderShort : A.searchPlaceholder}
                autoComplete="off"
                spellCheck={false}
              />
              {query && (
                <button
                  type="button"
                  className="ag-search-clear"
                  aria-label={A.searchClear}
                  onClick={() => {
                    setQuery('');
                    anchorCatalog('auto');
                  }}
                >
                  <X size={17} />
                </button>
              )}
            </div>

            <div className="ag-chips" role="group" aria-label={A.filterLabel}>
              <button
                type="button"
                className={`ag-chip ${category === 'todos' ? 'is-on' : ''}`}
                aria-pressed={category === 'todos'}
                onClick={() => selectCategory('todos')}
              >
                {A.all}
                <span>{totalMatches}</span>
              </button>
              {categories.map((c) => {
                const n = counts.get(c.id) ?? 0;
                const on = category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`ag-chip ${on ? 'is-on' : ''}`}
                    aria-pressed={on}
                    disabled={n === 0 && !on}
                    onClick={() => selectCategory(on ? 'todos' : c.id)}
                  >
                    {c.name}
                    <span>{n}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="ag-count" role="status" aria-live="polite">
            {countText}
          </p>

          {visibleGroups.length === 0 ? (
            <div className="ag-empty">
              <span className="ag-empty-star" aria-hidden="true">
                <Asterisk size={26} />
              </span>
              <h3>{emptyTitle}</h3>
              <p>{A.emptyBody}</p>
              <div className="ag-empty-actions">
                <button type="button" className="pf-btn pf-btn-red" onClick={() => goTo('avaliacao')}>
                  {A.emptyCta}
                  <ArrowRight size={18} />
                </button>
                <button type="button" className="pf-btn pf-btn-ghost" onClick={clearFilters}>
                  {A.emptyClear}
                </button>
              </div>
            </div>
          ) : (
            <div className="ag-groups">
              {visibleGroups.map(({ cat, agents: list }) => {
                const Icon = CAT_ICONS[cat.id];
                const catNo = String(categories.findIndex((c) => c.id === cat.id) + 1).padStart(2, '0');
                return (
                  <section key={cat.id} className="ag-group" aria-labelledby={`ag-cat-${cat.id}`}>
                    <header className="ag-group-head">
                      <span className="ag-group-icon" aria-hidden="true">
                        {Icon && <Icon size={24} strokeWidth={2} />}
                      </span>
                      <div className="ag-group-title">
                        <span className="ag-group-kicker">{format(A.groupKicker, { n: catNo })}</span>
                        <h2 id={`ag-cat-${cat.id}`}>{cat.name}</h2>
                        <p>{cat.who}</p>
                      </div>
                      <span className="ag-group-count">
                        {list.length} {noun(list.length, A.units.agentOne, A.units.agentMany)}
                      </span>
                    </header>

                    <div className="ag-grid">
                      {list.map((a, i) => (
                        <AgentCard
                          key={a.id}
                          agent={a}
                          ordinal={agents.indexOf(a) + 1}
                          delayIndex={i}
                          categoryName={cat.name}
                          onRequest={setModalAgentId}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ============ COMO FUNCIONA ============ */}
      <section id="como-funciona" className="pf-sec ag-how" aria-labelledby="ag-how-title">
        <div className="pf-wrap">
          <div className="ag-how-grid">
            <div className="ag-how-intro" data-reveal>
              <h2 id="ag-how-title" className="pf-h2">
                <Rich text={A.howTitle} />
              </h2>
              <p className="pf-lead">{A.howLead}</p>
            </div>

            <ol className="ag-how-list">
              {A.howSteps.map((s, i) => (
                <li key={i} className="ag-how-step" data-reveal style={{ ['--pf-d' as string]: `${i * 70}ms` }}>
                  <span className="ag-how-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="ag-how-body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="ag-trust" data-reveal="scale">
            <p className="ag-trust-kicker">
              <Asterisk size={13} /> {A.trustKicker}
            </p>
            <ul className="ag-trust-grid">
              {A.trust.map(({ title, text }, i) => {
                const TrustIcon = [ShieldCheck, Blocks, KeyRound, ListChecks][i] ?? ShieldCheck;
                return (
                  <li key={title} className="ag-trust-item">
                    <span className="ag-trust-icon" aria-hidden="true">
                      <TrustIcon size={19} strokeWidth={2} />
                    </span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ AVALIAÇÃO ============ */}
      <section id="avaliacao" className="pf-sec pf-contact ag-eval" aria-labelledby="ag-eval-title">
        <div className="pf-wrap pf-contact-grid">
          <div className="pf-contact-copy" data-reveal>
            <h2 id="ag-eval-title" className="pf-h2">
              <Rich text={A.evalTitle} />
            </h2>
            <p className="pf-lead">{A.evalLead}</p>

            <ul className="pf-contact-points">
              {A.evalPoints.map((point) => (
                <li key={point}>
                  <span className="pf-point-check" aria-hidden="true">
                    <Check size={15} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="pf-contact-direct">
              <a className="pf-mail-link" href={`mailto:${t.common.email}`}>
                {t.common.email}
                <ArrowUpRight size={26} />
              </a>
              <p>{A.evalLocation}</p>
            </div>
          </div>

          <div className="pf-form-card" data-reveal="scale" style={{ ['--pf-d' as string]: '100ms' }}>
            <AgentRequestForm agents={agents} categories={categories} />
          </div>
        </div>
      </section>

      {/* ============ JANELA DE AVALIAÇÃO POR AGENTE ============ */}
      <dialog ref={dialogRef} className="ag-modal" aria-labelledby="ag-modal-title">
        {modalAgent && (
          <div className="ag-modal-panel">
            <button type="button" className="ag-modal-close" aria-label={A.modalClose} onClick={() => setModalAgentId(null)}>
              <X size={20} />
            </button>
            <div className="ag-modal-head">
              <span className="ag-modal-kicker">
                <Asterisk size={12} /> {A.modalKicker}
              </span>
              <h2 id="ag-modal-title">{modalAgent.name}</h2>
              <p>{modalAgent.pain}</p>
            </div>
            <div className="ag-modal-form">
              <AgentRequestForm
                key={`${lang}-${modalAgent.id}`}
                agent={modalAgent}
                onClose={() => setModalAgentId(null)}
                agents={agents}
                categories={categories}
              />
            </div>
          </div>
        )}
      </dialog>
    </main>
  );
}
