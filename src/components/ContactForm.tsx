import { FormEvent, useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../firebase';
import { useI18n } from '../i18n';
import { ArrowRight } from './Icons';

// Valores gravados no Firestore — os rótulos vêm do dicionário de cada idioma.
const SERVICE_VALUES = ['automacoes-ia', 'agente-ia', 'site', 'landing-page', 'indeciso'] as const;

type Status = 'idle' | 'sending' | 'error' | 'success';
type Method = 'telefone' | 'email';

export default function ContactForm() {
  const { t } = useI18n();
  const f = t.form;
  const c = t.contactForm;
  const serviceLabels = [c.svcAutomations, c.svcAgent, c.svcSite, c.svcLanding, c.svcUnsure];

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
        <h3>{c.successTitle}</h3>
        <p>{c.successText}</p>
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
          {c.reset}
        </button>
      </div>
    );
  }

  return (
    <form className="pf-form" key={formKey} onSubmit={handleSubmit} noValidate={false}>
      <input type="hidden" name="plano_interesse" value={plan} readOnly />

      <fieldset className="pf-field pf-field-chips">
        <legend>{c.legend}</legend>
        <div className="pf-chips">
          {SERVICE_VALUES.map((value, i) => (
            <button
              key={value}
              type="button"
              className={`pf-chip ${plan === value ? 'is-on' : ''}`}
              aria-pressed={plan === value}
              onClick={() => setPlan(value)}
            >
              {serviceLabels[i]}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="pf-field">
        <label htmlFor="pf-nome">{f.nameLabel}</label>
        <input id="pf-nome" name="nome_empresa" type="text" className="pf-input" placeholder={f.namePlaceholder} autoComplete="name" required />
      </div>

      <div className="pf-field">
        <span className="pf-label" id="pf-metodo-label">
          {f.methodLabel}
        </span>
        <div className="pf-seg" role="radiogroup" aria-labelledby="pf-metodo-label">
          {(['telefone', 'email'] as const).map((m) => (
            <label key={m} className={`pf-seg-opt ${method === m ? 'is-on' : ''}`}>
              <input type="radio" name="contacto_metodo" value={m} checked={method === m} onChange={() => setMethod(m)} />
              <span>{m === 'telefone' ? f.phone : f.email}</span>
            </label>
          ))}
        </div>
        {method === 'telefone' ? (
          <>
            <label htmlFor="pf-contacto" className="pf-sr-only">
              {f.phoneSr}
            </label>
            <input
              key="tel"
              id="pf-contacto"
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
            <label htmlFor="pf-contacto" className="pf-sr-only">
              {f.emailSr}
            </label>
            <input
              key="email"
              id="pf-contacto"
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
        <label htmlFor="pf-descricao">{c.descLabel}</label>
        <textarea
          id="pf-descricao"
          name="descricao"
          className="pf-input pf-textarea"
          rows={4}
          placeholder={c.descPlaceholder}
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
        {status === 'sending' ? f.sending : c.submit}
        {status !== 'sending' && <ArrowRight size={19} />}
      </button>
    </form>
  );
}
