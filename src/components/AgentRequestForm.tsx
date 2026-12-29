import { FormEvent, useId, useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { ChevronDown } from 'lucide-react';
import { db } from '../firebase';
import type { Agent, AgentCategory } from '../data/agents';
import { useI18n } from '../i18n';
import { ArrowRight, Asterisk } from './Icons';

type Status = 'idle' | 'sending' | 'error' | 'success';
type Method = 'telefone' | 'email';

type Props = {
  /** Agente fixo (janela aberta a partir do cartão de um agente). */
  agent?: Agent | null;
  /** Fecha a janela depois do envio. */
  onClose?: () => void;
  /** Catálogo no idioma ativo (para o seletor do formulário genérico). */
  agents: Agent[];
  categories: AgentCategory[];
};

/**
 * Formulário de pedido de avaliação do catálogo de agentes.
 * Grava em `submissions` (mesma coleção do formulário da home) com
 * plano_interesse = 'agente-ia' e os campos agente_interesse / agente_id.
 */
export default function AgentRequestForm({ agent = null, onClose, agents, categories }: Props) {
  const { t } = useI18n();
  const f = t.form;
  const a = t.agentForm;
  // Prefixo único por instância: o formulário da página e o da janela (modal) coexistem.
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;

  const [status, setStatus] = useState<Status>('idle');
  const [method, setMethod] = useState<Method>('telefone');
  const [pickedId, setPickedId] = useState('');
  const [formKey, setFormKey] = useState(0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const chosen = agent ?? agents.find((x) => x.id === pickedId) ?? null;
    try {
      const payload = {
        ...data,
        plano_interesse: 'agente-ia',
        agente_interesse: chosen ? chosen.name : a.generalOption,
        agente_id: chosen ? chosen.id : '',
        origem: 'catalogo-agentes',
        contacto_metodo: method,
        date: new Date().toISOString(),
      };
      await addDoc(collection(db, 'submissions'), payload);
      // Notificação por email (best-effort): não bloqueia nem falha o formulário.
      fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }).catch(() => {});
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  function reset() {
    setStatus('idle');
    setMethod('telefone');
    setPickedId('');
    setFormKey((k) => k + 1);
  }

  if (status === 'success') {
    return (
      <div className="pf-form-done" role="status">
        <span className="pf-done-ring" aria-hidden="true">
          <svg viewBox="0 0 52 52" fill="none">
            <path className="pf-done-path" d="M14 27l8 8 16-18" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3>{a.successTitle}</h3>
        <p>{agent ? a.successAgent : a.successGeneric}</p>
        {onClose ? (
          <button type="button" className="pf-btn pf-btn-ghost" onClick={onClose}>
            {a.close}
          </button>
        ) : (
          <button type="button" className="pf-btn pf-btn-ghost" onClick={reset}>
            {a.reset}
          </button>
        )}
      </div>
    );
  }

  return (
    <form className="pf-form ar-form" key={formKey} onSubmit={handleSubmit}>
      {agent ? (
        <div className="ar-context">
          <span className="ar-context-icon" aria-hidden="true">
            <Asterisk size={13} />
          </span>
          <div className="ar-context-copy">
            <span>{a.chosen}</span>
            <strong>{agent.name}</strong>
          </div>
        </div>
      ) : (
        <div className="pf-field">
          <label htmlFor={fid('agente')}>{a.selectLabel}</label>
          <div className="ar-select-wrap">
            <select
              id={fid('agente')}
              className="pf-input ar-select"
              value={pickedId}
              onChange={(e) => setPickedId(e.target.value)}
            >
              <option value="">{a.generalOption}</option>
              {categories.map((cat) => {
                const list = agents.filter((x) => x.category === cat.id);
                if (!list.length) return null;
                return (
                  <optgroup key={cat.id} label={cat.name}>
                    {list.map((x) => (
                      <option key={x.id} value={x.id}>
                        {x.name}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
            <ChevronDown size={18} aria-hidden="true" className="ar-select-chevron" />
          </div>
        </div>
      )}

      <div className="pf-field">
        <label htmlFor={fid('nome')}>{f.nameLabel}</label>
        <input
          id={fid('nome')}
          name="nome_empresa"
          type="text"
          className="pf-input"
          placeholder={f.namePlaceholder}
          autoComplete="name"
          autoFocus={Boolean(agent)}
          required
        />
      </div>

      <div className="pf-field">
        <span className="pf-label" id={fid('metodo-label')}>
          {f.methodLabel}
        </span>
        <div className="pf-seg" role="radiogroup" aria-labelledby={fid('metodo-label')}>
          {(['telefone', 'email'] as const).map((m) => (
            <label key={m} className={`pf-seg-opt ${method === m ? 'is-on' : ''}`}>
              <input type="radio" name="contacto_metodo" value={m} checked={method === m} onChange={() => setMethod(m)} />
              <span>{m === 'telefone' ? f.phone : f.email}</span>
            </label>
          ))}
        </div>
        {method === 'telefone' ? (
          <>
            <label htmlFor={fid('contacto')} className="pf-sr-only">
              {f.phoneSr}
            </label>
            <input
              key="tel"
              id={fid('contacto')}
              name="contacto_valor"
              type="tel"
              className="pf-input"
              placeholder={f.phonePlaceholder}
              autoComplete="tel"
              required
            />
          </>
        ) : (
          <>
            <label htmlFor={fid('contacto')} className="pf-sr-only">
              {f.emailSr}
            </label>
            <input
              key="email"
              id={fid('contacto')}
              name="contacto_valor"
              type="email"
              className="pf-input"
              placeholder={f.emailPlaceholder}
              autoComplete="email"
              required
            />
          </>
        )}
      </div>

      <div className="pf-field">
        <label htmlFor={fid('descricao')}>{a.descLabel}</label>
        <textarea
          id={fid('descricao')}
          name="descricao"
          className="pf-input pf-textarea"
          rows={3}
          placeholder={a.descPlaceholder}
        />
      </div>

      {/* Anti-spam */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />

      {status === 'error' && (
        <p className="pf-form-error" role="alert">
          {f.error}
        </p>
      )}

      <button type="submit" className="pf-btn pf-btn-red pf-btn-lg pf-form-submit" disabled={status === 'sending'}>
        {status === 'sending' ? f.sending : agent ? a.submitFixed : a.submitGeneric}
        {status !== 'sending' && <ArrowRight size={19} />}
      </button>
    </form>
  );
}
