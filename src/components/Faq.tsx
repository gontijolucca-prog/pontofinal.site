import { useState } from 'react';

const FAQS = [
  {
    q: 'Quanto custa automatizar o meu negócio?',
    a: 'Depende do que precisas. O diagnóstico é gratuito: analisamos o teu caso e enviamos um orçamento fechado, sem surpresas.',
  },
  {
    q: 'Quanto tempo demora a ficar pronto?',
    a: 'Depois do diagnóstico recebes um prazo concreto. A maioria dos projetos fica a funcionar em poucas semanas.',
  },
  {
    q: 'Preciso de saber programar?',
    a: 'Não. Tratamos de tudo: desenhamos, construímos, ligamos às ferramentas que já usas e ficamos por perto para dar suporte.',
  },
  {
    q: 'Funciona com as ferramentas que já uso?',
    a: 'Sim. Ligamos as automações às ferramentas do dia a dia — WhatsApp, email, folhas de cálculo, calendários e CRMs.',
  },
  {
    q: 'Já tenho um site. Isso é um problema?',
    a: 'Não. Podemos melhorar o que já tens, criar um site novo ou fazer apenas uma landing page para uma campanha.',
  },
  {
    q: 'O que acontece depois de enviar o formulário?',
    a: 'Entramos em contacto para perceber o teu negócio e marcamos o diagnóstico gratuito. Sem compromisso.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="pf-faq-list">
      {FAQS.map((f, i) => {
        const isOpen = open === i;
        return (
          <li key={f.q} className={`pf-faq-item ${isOpen ? 'is-open' : ''}`}>
            <h3>
              <button
                type="button"
                className="pf-faq-q"
                id={`pf-faq-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`pf-faq-panel-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{f.q}</span>
                <span className="pf-faq-icon" aria-hidden="true">
                  <i />
                  <i />
                </span>
              </button>
            </h3>
            <div className="pf-faq-a" id={`pf-faq-panel-${i}`} role="region" aria-labelledby={`pf-faq-btn-${i}`}>
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
