import { useEffect, useRef } from 'react';
import { useCycle, usePrefersReducedMotion } from '../hooks/useMotion';
import { useI18n } from '../i18n';
import { Asterisk, Check } from './Icons';

const INTERVAL = 2300;

export default function PipelinePanel() {
  const { t } = useI18n();
  const p = t.pipeline;
  const reduced = usePrefersReducedMotion();
  // 0..3 = passo ativo; 4 = tudo concluído (pausa antes de recomeçar)
  const step = useCycle(p.steps.length + 1, INTERVAL, 2300);
  const done = step >= p.steps.length;
  const previewIdx = done ? p.steps.length - 1 : step;
  const panelRef = useRef<HTMLDivElement>(null);

  // Tilt suave com o rato (desktop, sem movimento reduzido)
  useEffect(() => {
    const el = panelRef.current;
    if (!el || reduced || !window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', `${(px * 7).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-py * 6).toFixed(2)}deg`);
    };
    const onLeave = () => {
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--rx', '0deg');
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [reduced]);

  return (
    <div className="pf-hero-visual">
      <div className="pf-spin-badge" aria-hidden="true">
        <svg viewBox="0 0 140 140">
          <defs>
            <path id="pf-badge-circle" d="M70,70 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
          </defs>
          <circle cx="70" cy="70" r="68" fill="#E5240B" />
          <text className="pf-badge-text">
            <textPath href="#pf-badge-circle" startOffset="0">
              {p.badge}
            </textPath>
          </text>
        </svg>
        <span className="pf-badge-core">
          <Asterisk size={24} />
        </span>
      </div>

      <div className="pf-tilt" ref={panelRef}>
        <div className="pf-panel" role="img" aria-label={p.aria}>
          <div className="pf-panel-top">
            <span className="pf-live">
              <i aria-hidden="true" /> {p.live}
            </span>
          </div>

          <ol className="pf-steps">
            {p.steps.map((label, i) => {
              const state = done || i < step ? 'done' : i === step ? 'active' : 'todo';
              return (
                <li key={label} className={`pf-step is-${state}`}>
                  <span className="pf-step-marker">
                    {state === 'done' ? <Check size={13} /> : <span className="pf-step-dot" />}
                  </span>
                  <span className="pf-step-label">{label}</span>
                  {state === 'active' && <span key={`bar-${step}`} className="pf-step-bar" />}
                </li>
              );
            })}
          </ol>

          <div className="pf-preview">
            {/* 1 — pedido no site */}
            <div className={`pf-preview-card ${previewIdx === 0 ? 'is-on' : ''}`}>
              <div className="pf-msg-head">
                <span className="pf-avatar pf-avatar-visitor">A</span>
                <div className="pf-msg-who">
                  <strong>{p.m1Who}</strong>
                  <span>{p.m1From}</span>
                </div>
              </div>
              <p className="pf-msg-text">{p.m1Text}</p>
            </div>

            {/* 2 — resposta da IA */}
            <div className={`pf-preview-card ${previewIdx === 1 ? 'is-on' : ''}`}>
              <div className="pf-msg-head">
                <span className="pf-avatar pf-avatar-ai">
                  <Asterisk size={13} />
                </span>
                <div className="pf-msg-who">
                  <strong>{p.aiName}</strong>
                  <span>{p.aiStatus}</span>
                </div>
              </div>
              <p className="pf-msg-text">{p.aiText}</p>
              <span className="pf-typing" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>

            {/* 3 — qualificado */}
            <div className={`pf-preview-card ${previewIdx === 2 ? 'is-on' : ''}`}>
              <div className="pf-record-top">
                <strong>{p.recName}</strong>
                <span className="pf-pill-ok">{p.qualified}</span>
              </div>
              <dl className="pf-record-grid">
                <div>
                  <dt>{p.recServiceLabel}</dt>
                  <dd>{p.recService}</dd>
                </div>
                <div>
                  <dt>{p.recZoneLabel}</dt>
                  <dd>{p.recZone}</dd>
                </div>
                <div>
                  <dt>{p.recWhenLabel}</dt>
                  <dd>{p.recWhen}</dd>
                </div>
              </dl>
            </div>

            {/* 4 — reunião marcada */}
            <div className={`pf-preview-card ${previewIdx === 3 ? 'is-on' : ''}`}>
              <div className="pf-event">
                <span className="pf-event-bar" aria-hidden="true" />
                <div className="pf-event-body">
                  <strong>{p.eventTitle}</strong>
                  <p>{p.eventWhen}</p>
                  <span>{p.eventWho}</span>
                </div>
                <span className="pf-event-check" aria-hidden="true">
                  <Check size={16} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
