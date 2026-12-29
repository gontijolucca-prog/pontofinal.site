import { useState } from 'react';
import { useI18n } from '../i18n';

export default function Faq() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="pf-faq-list">
      {t.faq.map((f, i) => {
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
