import { FormEvent, useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../firebase';
import { ArrowRight } from './Icons';

const SERVICES = [
  { value: 'automacoes-ia', label: 'Automações com IA' },
  { value: 'agente-ia', label: 'Agentes de IA' },
  { value: 'site', label: 'Site' },
  { value: 'landing-page', label: 'Landing page' },
  { value: 'indeciso', label: 'Ainda não sei' },
];

type Status = 'idle' | 'sending' | 'error' | 'success';
type Method = 'telefone' | 'email';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [plan, setPlan] = useState('indeciso');
  const [method, setMethod] = useState<Method>('telefone');
  const [formKey, setFormKey] = useState(0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const payload = {
        ...data,
        plano_interesse: plan,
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

  if (status === 'success') {
    return (
      <div className="pf-form-done" role="status">
        <span className="pf-done-ring" aria-hidden="true">
          <svg viewBox="0 0 52 52" fill="none">
            <path className="pf-done-path" d="M14 27l8 8 16-18" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3>Recebemos o teu pedido.</h3>
        <p>Entramos em contacto o mais rápido possível. Obrigado!</p>
        <button
          type="button"
          className="pf-btn pf-btn-ghost"
          onClick={() => {
            setStatus('idle');
            setPlan('indeciso');
            setMethod('telefone');
            setFormKey((k) => k + 1);
          }}
        >
          Enviar outro pedido
        </button>
      </div>
    );
  }

  return (
    <form className="pf-form" key={formKey} onSubmit={handleSubmit} noValidate={false}>
      <input type="hidden" name="plano_interesse" value={plan} readOnly />

      <fieldset className="pf-field pf-field-chips">
        <legend>O que precisas?</legend>
        <div className="pf-chips">
          {SERVICES.map((s) => (
            <button
              key={s.value}
              type="button"
              className={`pf-chip ${plan === s.value ? 'is-on' : ''}`}
              aria-pressed={plan === s.value}
              onClick={() => setPlan(s.value)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="pf-field">
        <label htmlFor="pf-nome">Nome e empresa</label>
        <input id="pf-nome" name="nome_empresa" type="text" className="pf-input" placeholder="Ex.: Ana Martins — Oficina Martins" autoComplete="name" required />
      </div>

      <div className="pf-field">
        <span className="pf-label" id="pf-metodo-label">
          Como preferes ser contactado?
        </span>
        <div className="pf-seg" role="radiogroup" aria-labelledby="pf-metodo-label">
          {(['telefone', 'email'] as const).map((m) => (
            <label key={m} className={`pf-seg-opt ${method === m ? 'is-on' : ''}`}>
              <input type="radio" name="contacto_metodo" value={m} checked={method === m} onChange={() => setMethod(m)} />
              <span>{m === 'telefone' ? 'Telefone' : 'E-mail'}</span>
            </label>
          ))}
        </div>
        {method === 'telefone' ? (
          <>
            <label htmlFor="pf-contacto" className="pf-sr-only">
              Telefone ou WhatsApp
            </label>
            <input
              key="tel"
              id="pf-contacto"
              name="contacto_valor"
              type="tel"
              className="pf-input"
              placeholder="Ex.: 912 345 678"
              autoComplete="tel"
              required
            />
          </>
        ) : (
          <>
            <label htmlFor="pf-contacto" className="pf-sr-only">
              E-mail
            </label>
            <input
              key="email"
              id="pf-contacto"
              name="contacto_valor"
              type="email"
              className="pf-input"
              placeholder="Ex.: ana@empresa.pt"
              autoComplete="email"
              required
            />
          </>
        )}
      </div>

      <div className="pf-field">
        <label htmlFor="pf-descricao">O que te tira mais tempo?</label>
        <textarea
          id="pf-descricao"
          name="descricao"
          className="pf-input pf-textarea"
          rows={4}
          placeholder="Ex.: respondo às mesmas perguntas por WhatsApp todo o dia e passo os dados para o Excel à mão."
        />
      </div>

      {/* Anti-spam */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />

      {status === 'error' && (
        <p className="pf-form-error" role="alert">
          Não foi possível enviar o formulário. Tenta novamente ou escreve para geral@pontofinal.site.
        </p>
      )}

      <button type="submit" className="pf-btn pf-btn-red pf-btn-lg pf-form-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'A enviar…' : 'Pedir diagnóstico gratuito'}
        {status !== 'sending' && <ArrowRight size={19} />}
      </button>
    </form>
  );
}
