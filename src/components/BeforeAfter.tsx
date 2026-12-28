import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { Check } from './Icons';

const ITEMS = {
  antes: [
    'Respondes às mesmas perguntas todo o dia.',
    'Coplas dados entre o email, o Excel e o CRM.',
    'Os pedidos esperam horas por uma resposta.',
    'Relatórios e propostas levam uma tarde inteira.',
  ],
  depois: [
    'A IA responde em segundos, a qualquer hora.',
    'Os dados entram sozinhos onde precisam de estar.',
    'Cada pedido é respondido e encaminhado na hora.',
    'Relatórios e propostas saem prontos, sem tocares num dedo.',
  ],
} as const;

type Mode = keyof typeof ITEMS;

export default function BeforeAfter() {
  const [mode, setMode] = useState<Mode>('antes');
  const reduced = usePrefersReducedMotion();
  const picked = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const visible = useRef(false);

  // Só alterna sozinho enquanto a secção está à vista
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Alterna "antes" → "depois" enquanto o utilizador não escolher
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      if (!picked.current && visible.current) {
        setMode((m) => (m === 'antes' ? 'depois' : 'antes'));
      }
    }, 4600);
    return () => window.clearInterval(id);
  }, [reduced]);

  const pick = (m: Mode) => {
    picked.current = true;
    setMode(m);
  };

  return (
    <div className="pf-compare" ref={rootRef} data-reveal="scale">
      <div className="pf-compare-head">
        <h2 className="pf-h2">
          Antes perdias horas.
          <br />
          Agora é automático.
        </h2>
        <div className="pf-switch" role="group" aria-label="Comparar antes e depois da automação">
          <span className="pf-switch-thumb" data-mode={mode} aria-hidden="true" />
          <button
            type="button"
            id="pf-compare-btn-antes"
            aria-pressed={mode === 'antes'}
            className={`pf-switch-btn ${mode === 'antes' ? 'is-on' : ''}`}
            onClick={() => pick('antes')}
          >
            Antes
          </button>
          <button
            type="button"
            id="pf-compare-btn-depois"
            aria-pressed={mode === 'depois'}
            className={`pf-switch-btn ${mode === 'depois' ? 'is-on' : ''}`}
            onClick={() => pick('depois')}
          >
            Depois
          </button>
        </div>
      </div>

      <ul className="pf-compare-list" key={mode} id="pf-compare-panel">
        {ITEMS[mode].map((text, i) => (
          <li key={text} style={{ ['--i' as string]: i }}>
            <span className="pf-compare-idx">{String(i + 1).padStart(2, '0')}</span>
            <p>{text}</p>
            {mode === 'depois' ? (
              <span className="pf-compare-mark is-ok">
                <Check size={18} />
              </span>
            ) : (
              <span className="pf-compare-mark is-wait" aria-hidden="true">
                <i />
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
