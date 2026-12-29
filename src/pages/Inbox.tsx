import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import './inbox.css';

interface InboxItem {
  id: string;
  date: string;
  plano_interesse: string;
  nome_empresa: string;
  contacto_metodo: string;
  contacto_valor: string;
  descricao: string;
  agente_interesse?: string;
}

const SERVICE_LABELS: Record<string, string> = {
  'automacoes-ia': 'Automações com IA',
  'agente-ia': 'Agentes de IA',
  site: 'Site',
  'landing-page': 'Landing page',
  indeciso: 'Ainda não sei',
  'web-bronze': 'Web Bronze',
  'web-prata': 'Web Prata',
  'web-ouro': 'Web Ouro',
  'social-bronze': 'Social Bronze',
  'social-prata': 'Social Prata',
  'social-ouro': 'Social Ouro',
};

const STORAGE_KEY = 'pf-inbox-pass';

function serviceLabel(v: string) {
  return SERVICE_LABELS[v] || v || '—';
}

function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso || '—';
  return d.toLocaleString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function Inbox() {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [items, setItems] = useState<InboxItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [service, setService] = useState('todos');

  const load = useCallback(async (pass: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/inbox', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pass }),
      });
      if (res.status === 401) {
        sessionStorage.removeItem(STORAGE_KEY);
        setUnlocked(false);
        setError('Palavra-passe errada.');
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError('Não foi possível carregar os pedidos. Tenta novamente.');
        return;
      }
      sessionStorage.setItem(STORAGE_KEY, pass);
      setItems(Array.isArray(data.items) ? data.items : []);
      setUnlocked(true);
    } catch {
      setError('Sem ligação ao servidor. Tenta novamente.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) load(saved);
  }, [load]);

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    load(password);
  };

  const handleLogout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setUnlocked(false);
    setItems([]);
    setPassword('');
  };

  const services = useMemo(() => {
    const count = new Map<string, number>();
    for (const it of items) {
      const key = it.plano_interesse || 'outro';
      count.set(key, (count.get(key) || 0) + 1);
    }
    return [...count.entries()].sort((a, b) => b[1] - a[1]);
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (service !== 'todos' && (it.plano_interesse || 'outro') !== service) return false;
      if (!q) return true;
      return `${it.nome_empresa} ${it.contacto_valor} ${it.descricao} ${it.agente_interesse || ''} ${serviceLabel(it.plano_interesse)}`.toLowerCase().includes(q);
    });
  }, [items, query, service]);

  const last7 = useMemo(() => {
    const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return items.filter((it) => new Date(it.date).getTime() >= cutoff).length;
  }, [items]);

  if (!unlocked) {
    return (
      <div className="ibx ibx-gate">
        <form className="ibx-gate-card" onSubmit={handleLogin}>
          <span className="ibx-kicker">PontoFinal.site · privado</span>
          <h1>Inbox</h1>
          <p>Pedidos de diagnóstico, contactos e mensagens recebidas pelo site.</p>
          <label htmlFor="ibx-pass">Palavra-passe</label>
          <input
            id="ibx-pass"
            type="password"
            autoComplete="current-password"
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Introduz a palavra-passe"
            required
          />
          {error && (
            <p className="ibx-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" disabled={loading || !password}>
            {loading ? 'A abrir…' : 'Entrar'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="ibx">
      <header className="ibx-head">
        <div>
          <span className="ibx-kicker">PontoFinal.site · privado</span>
          <h1>Inbox</h1>
          <p>Pedidos de diagnóstico, contactos e mensagens recebidas pelo site.</p>
        </div>
        <div className="ibx-head-actions">
          <button type="button" className="ibx-btn-ghost" onClick={() => load(sessionStorage.getItem(STORAGE_KEY) || '')} disabled={loading}>
            {loading ? 'A atualizar…' : 'Atualizar'}
          </button>
          <button type="button" className="ibx-btn-ghost" onClick={handleLogout}>
            Sair
          </button>
        </div>
      </header>

      <section className="ibx-stats" aria-label="Resumo">
        <div className="ibx-stat">
          <strong>{items.length}</strong>
          <span>pedidos no total</span>
        </div>
        <div className="ibx-stat">
          <strong>{last7}</strong>
          <span>últimos 7 dias</span>
        </div>
        <div className="ibx-stat ibx-stat-wide">
          <div className="ibx-chips">
            <button type="button" className={`ibx-chip ${service === 'todos' ? 'is-on' : ''}`} onClick={() => setService('todos')}>
              Todos · {items.length}
            </button>
            {services.map(([key, n]) => (
              <button
                key={key}
                type="button"
                className={`ibx-chip ${service === key ? 'is-on' : ''}`}
                onClick={() => setService(key)}
              >
                {serviceLabel(key)} · {n}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="ibx-search">
        <label htmlFor="ibx-q" className="ibx-sr">
          Procurar
        </label>
        <input
          id="ibx-q"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Procurar por nome, contacto ou mensagem…"
        />
      </div>

      {error && (
        <p className="ibx-error" role="alert">
          {error}
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="ibx-empty">
          <strong>{items.length === 0 ? 'Ainda não há pedidos.' : 'Nada encontrado.'}</strong>
          <span>{items.length === 0 ? 'Quando alguém preencher o formulário, aparece aqui.' : 'Tenta outra pesquisa ou limpa o filtro.'}</span>
        </div>
      ) : (
        <ul className="ibx-list">
          {filtered.map((it) => {
            const isEmail = it.contacto_metodo === 'email' || it.contacto_valor.includes('@');
            const href = isEmail ? `mailto:${it.contacto_valor}` : `tel:${it.contacto_valor.replace(/\s+/g, '')}`;
            return (
              <li key={it.id} className="ibx-card">
                <div className="ibx-card-top">
                  <time dateTime={it.date}>{formatDate(it.date)}</time>
                  <span className="ibx-tag">{serviceLabel(it.plano_interesse)}</span>
                </div>
                <h2>{it.nome_empresa || '(sem nome)'}</h2>
                <a className="ibx-contact" href={href}>
                  {it.contacto_valor || '—'}
                  <span>{isEmail ? 'e-mail' : 'telefone / WhatsApp'}</span>
                </a>
                {it.agente_interesse && (
                  <p className="ibx-agent">
                    <span>Agente</span>
                    {it.agente_interesse}
                  </p>
                )}
                {it.descricao ? (
                  <p className="ibx-desc">{it.descricao}</p>
                ) : (
                  <p className="ibx-desc ibx-desc-empty">Sem descrição do projeto.</p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
