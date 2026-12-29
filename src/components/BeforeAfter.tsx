import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { useI18n } from '../i18n';
import { Check } from './Icons';

type Mode = 'antes' | 'depois';

export default function BeforeAfter() {
  const { t } = useI18n();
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

  const items = mode === 'antes' ? t.compare.beforeItems : t.compare.afterItems;

  return (
    <div className="pf-compare" ref={rootRef} data-reveal="scale">
      <div className="pf-compare-head">
        <h2 className="pf-h2">
          {t.compare.title1}
          <br />
          {t.compare.title2}
        </h2>
        <div className="pf-switch" role="group" aria-label={t.compare.groupLabel}>
          <span className="pf-switch-thumb" data-mode={mode} aria-hidden="true" />
          <button
            type="button"
            id="pf-compare-btn-antes"
            aria-pressed={mode === 'antes'}
            className={`pf-switch-btn ${mode === 'antes' ? 'is-on' : ''}`}
            onClick={() => pick('antes')}
          >
            {t.compare.before}
          </button>
          <button
            type="button"
            id="pf-compare-btn-depois"
            aria-pressed={mode === 'depois'}
            className={`pf-switch-btn ${mode === 'depois' ? 'is-on' : ''}`}
            onClick={() => pick('depois')}
          >
            {t.compare.after}
          </button>
        </div>
      </div>

      <ul className="pf-compare-list" key={mode} id="pf-compare-panel">
        {items.map((text, i) => (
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
