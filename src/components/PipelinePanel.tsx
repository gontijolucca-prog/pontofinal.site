import { useEffect, useRef } from 'react';
import { useCycle, usePrefersReducedMotion } from '../hooks/useMotion';
import { Asterisk, Check } from './Icons';

const STEPS = [
  'Pedido novo no site',
  'A IA responde e pergunta',
  'Cliente qualificado',
  'Reunião marcada',
];
const INTERVAL = 2300;

export default function PipelinePanel() {
  const reduced = usePrefersReducedMotion();
  // 0..3 = passo ativo; 4 = tudo concluído (pausa antes de recomeçar)
  const step = useCycle(STEPS.length + 1, INTERVAL, 2300);
  const done = step >= STEPS.length;
  const previewIdx = done ? STEPS.length - 1 : step;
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
              AUTOMAÇÕES · AGENTES · SITES ·
            </textPath>
          </text>
        </svg>
        <span className="pf-badge-core">
          <Asterisk size={24} />
        </span>
      </div>

      <div className="pf-tilt" ref={panelRef}>
        <div
          className="pf-panel"
          role="img"
          aria-label="Exemplo de uma automação a trabalhar: entra um pedido no site, a IA responde, o cliente fica qualificado e a reunião é marcada."
        >
          <div className="pf-panel-top">
            <span className="pf-live">
              <i aria-hidden="true" /> A trabalhar por ti
            </span>
          </div>

          <ol className="pf-steps">
            {STEPS.map((label, i) => {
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
                  <strong>Ana Martins</strong>
                  <span>Pedido pelo site</span>
                </div>
              </div>
              <p className="pf-msg-text">«Olá! Queria um orçamento para pintar um apartamento T2.»</p>
            </div>

            {/* 2 — resposta da IA */}
            <div className={`pf-preview-card ${previewIdx === 1 ? 'is-on' : ''}`}>
              <div className="pf-msg-head">
                <span className="pf-avatar pf-avatar-ai">
                  <Asterisk size={13} />
                </span>
                <div className="pf-msg-who">
                  <strong>Assistente IA</strong>
                  <span>A responder agora</span>
                </div>
              </div>
              <p className="pf-msg-text">«Claro, Ana! Em que zona é e para quando precisas?»</p>
              <span className="pf-typing" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>

            {/* 3 — qualificado */}
            <div className={`pf-preview-card ${previewIdx === 2 ? 'is-on' : ''}`}>
              <div className="pf-record-top">
                <strong>Ana Martins</strong>
                <span className="pf-pill-ok">Qualificado</span>
              </div>
              <dl className="pf-record-grid">
                <div>
                  <dt>Serviço</dt>
                  <dd>Pintura · T2</dd>
                </div>
                <div>
                  <dt>Zona</dt>
                  <dd>Leiria</dd>
                </div>
                <div>
                  <dt>Quando</dt>
                  <dd>Este mês</dd>
                </div>
              </dl>
            </div>

            {/* 4 — reunião marcada */}
            <div className={`pf-preview-card ${previewIdx === 3 ? 'is-on' : ''}`}>
              <div className="pf-event">
                <span className="pf-event-bar" aria-hidden="true" />
                <div className="pf-event-body">
                  <strong>Visita marcada</strong>
                  <p>Quinta-feira · 10:30</p>
                  <span>Ana Martins · Pintura T2</span>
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
