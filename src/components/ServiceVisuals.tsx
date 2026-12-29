import { useCycle } from '../hooks/useMotion';
import { AI_SHORT } from '../i18n/types';
import { useI18n } from '../i18n';
import { Asterisk, Check } from './Icons';

/* ---------------- Card A: fluxo de automação ---------------- */

const FLOW_PATHS = [
  { d: 'M124,56 C176,56 176,104 228,106', delay: '0s', dur: '3.1s', color: '#FFFFFF' },
  { d: 'M124,160 C176,160 176,112 228,112', delay: '-1.4s', dur: '3.4s', color: '#FFFFFF' },
  { d: 'M332,98 C384,98 384,28 436,28', delay: '-0.6s', dur: '2.9s', color: '#E5240B' },
  { d: 'M332,108 C384,108 384,108 436,108', delay: '-1.9s', dur: '3.2s', color: '#E5240B' },
  { d: 'M332,118 C384,118 384,188 436,188', delay: '-2.5s', dur: '3.6s', color: '#E5240B' },
];

const FLOW_PATHS_MOBILE = [
  { d: 'M59,44 C59,62 160,52 160,74', delay: '0s', dur: '2.7s', color: '#FFFFFF' },
  { d: 'M198,44 C198,56 200,60 200,74', delay: '-1.2s', dur: '2.9s', color: '#FFFFFF' },
  { d: 'M160,136 C160,164 56,156 56,192', delay: '-0.5s', dur: '2.6s', color: '#E5240B' },
  { d: 'M180,136 C180,160 171,164 171,192', delay: '-1.5s', dur: '2.8s', color: '#E5240B' },
  { d: 'M200,136 C200,164 295,156 295,192', delay: '-2.0s', dur: '3.1s', color: '#E5240B' },
];

export function FlowVisual() {
  const { t, lang } = useI18n();
  const f = t.visuals.flow;
  const ai = AI_SHORT[lang];

  return (
    <div className="pf-visual pf-flow" aria-hidden="true">
      {/* diagrama compacto para telemóvel (texto maior e legível) */}
      <svg className="pf-flow-m" viewBox="0 0 360 240" fill="none">
        <circle cx="180" cy="104" r="50" fill="rgba(229,36,11,0.16)">
          <animate attributeName="r" values="46;60;46" dur="3.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.9;0.35;0.9" dur="3.6s" repeatCount="indefinite" />
        </circle>

        {FLOW_PATHS_MOBILE.map((p) => (
          <path key={p.d} d={p.d} stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinecap="round" />
        ))}
        {FLOW_PATHS_MOBILE.map((p) => (
          <circle key={`m-dot-${p.d}`} r="5" fill={p.color}>
            <animateMotion dur={p.dur} begin={p.delay} repeatCount="indefinite" path={p.d} />
          </circle>
        ))}

        <rect className="pf-flow-pill" x="0" y="0" width="118" height="44" rx="22" />
        <text className="pf-flow-label" x="59" y="28" textAnchor="middle">{f.email}</text>

        <rect className="pf-flow-pill" x="130" y="0" width="136" height="44" rx="22" />
        <text className="pf-flow-label" x="198" y="28" textAnchor="middle">{f.form}</text>

        <rect x="138" y="72" width="84" height="64" rx="20" fill="#E5240B" />
        <text className="pf-flow-ia" x="180" y="112" textAnchor="middle">{ai}</text>

        <rect className="pf-flow-pill" x="0" y="192" width="112" height="44" rx="22" />
        <text className="pf-flow-label" x="56" y="220" textAnchor="middle">{f.whatsapp}</text>

        <rect className="pf-flow-pill" x="122" y="192" width="98" height="44" rx="22" />
        <text className="pf-flow-label" x="171" y="220" textAnchor="middle">{f.crm}</text>

        <rect className="pf-flow-pill" x="230" y="192" width="130" height="44" rx="22" />
        <text className="pf-flow-label" x="295" y="220" textAnchor="middle">{f.report}</text>
      </svg>

      <svg className="pf-flow-d" viewBox="0 0 560 216" fill="none">
        <circle cx="280" cy="108" r="58" fill="rgba(229,36,11,0.16)">
          <animate attributeName="r" values="54;68;54" dur="3.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.9;0.35;0.9" dur="3.6s" repeatCount="indefinite" />
        </circle>

        {FLOW_PATHS.map((p) => (
          <path key={p.d} d={p.d} stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" />
        ))}

        {FLOW_PATHS.map((p) => (
          <circle key={`dot-${p.d}`} r="5" fill={p.color}>
            <animateMotion dur={p.dur} begin={p.delay} repeatCount="indefinite" path={p.d} />
          </circle>
        ))}

        <rect className="pf-flow-pill" x="0" y="34" width="124" height="44" rx="22" />
        <text className="pf-flow-label" x="62" y="62" textAnchor="middle">{f.email}</text>

        <rect className="pf-flow-pill" x="0" y="138" width="124" height="44" rx="22" />
        <text className="pf-flow-label" x="62" y="166" textAnchor="middle">{f.form}</text>

        <rect x="228" y="70" width="104" height="76" rx="22" fill="#E5240B" />
        <text className="pf-flow-ia" x="280" y="117" textAnchor="middle">{ai}</text>

        <rect className="pf-flow-pill" x="436" y="6" width="124" height="44" rx="22" />
        <text className="pf-flow-label" x="498" y="34" textAnchor="middle">{f.whatsapp}</text>

        <rect className="pf-flow-pill" x="436" y="86" width="124" height="44" rx="22" />
        <text className="pf-flow-label" x="498" y="114" textAnchor="middle">{f.crm}</text>

        <rect className="pf-flow-pill" x="436" y="166" width="124" height="44" rx="22" />
        <text className="pf-flow-label" x="498" y="194" textAnchor="middle">{f.report}</text>
      </svg>
    </div>
  );
}

/* ---------------- Card B: agente de IA a responder ---------------- */

export function AgentVisual() {
  const { t } = useI18n();
  const messages = t.visuals.chat;
  const step = useCycle(messages.length + 1, 1300, 2800);
  const visible = step >= 4 ? 4 : step === 3 ? 3 : step === 2 ? 2 : 1;
  const typing = step === 1 || step === 3;

  return (
    <div className="pf-visual pf-agent" aria-hidden="true">
      {messages.slice(0, visible).map((text, i) => (
        <div key={text} className={`pf-bubble is-${i % 2 === 0 ? 'user' : 'agent'} ${i === visible - 1 ? 'is-new' : ''}`}>
          {text}
        </div>
      ))}
      {typing && (
        <div className="pf-bubble is-agent is-typing is-new">
          <span className="pf-typing pf-typing-dark">
            <i />
            <i />
            <i />
          </span>
        </div>
      )}
    </div>
  );
}

/* ---------------- Card C: site com páginas a alternar ---------------- */

export function SiteVisual() {
  const { t } = useI18n();
  const tabs = t.visuals.site.tabs;
  const tab = useCycle(tabs.length, 2800, 500);

  return (
    <div className="pf-visual pf-browser" aria-hidden="true">
      <div className="pf-browser-bar">
        <span className="pf-browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="pf-browser-url">{t.visuals.site.url}</span>
      </div>
      <div className="pf-browser-tabs">
        {tabs.map((label, i) => (
          <span key={label} className={`pf-browser-tab ${i === tab ? 'is-on' : ''}`}>
            {label}
          </span>
        ))}
      </div>
      <div className="pf-browser-body">
        {tab === 0 && (
          <div className="pf-mock pf-mock-hero" key="t0">
            <div className="pf-mock-col">
              <span className="pf-sk pf-sk-ink pf-w70 pf-h18" style={{ ['--k' as string]: 0 }} />
              <span className="pf-sk pf-sk-ink pf-w50 pf-h18" style={{ ['--k' as string]: 1 }} />
              <span className="pf-sk pf-w90 pf-h8" style={{ ['--k' as string]: 2 }} />
              <span className="pf-sk pf-sk-red pf-w45 pf-h20 pf-pill" style={{ ['--k' as string]: 3 }} />
            </div>
            <span className="pf-sk pf-mock-img" style={{ ['--k' as string]: 2 }} />
          </div>
        )}
        {tab === 1 && (
          <div className="pf-mock pf-mock-grid" key="t1">
            {[0, 1, 2].map((i) => (
              <div className="pf-mock-tile" key={i} style={{ ['--k' as string]: i }}>
                <span className="pf-sk pf-sk-ink pf-w60 pf-h10" />
                <span className="pf-sk pf-w90 pf-h7" />
                <span className="pf-sk pf-w70 pf-h7" />
              </div>
            ))}
          </div>
        )}
        {tab === 2 && (
          <div className="pf-mock pf-mock-contact" key="t2">
            <div className="pf-mock-col" style={{ ['--k' as string]: 0 }}>
              <span className="pf-sk pf-sk-ink pf-w65 pf-h18" />
              <span className="pf-sk pf-w85 pf-h7" />
              <span className="pf-sk pf-w70 pf-h7" />
              <span className="pf-sk pf-sk-red pf-w50 pf-h20 pf-pill" />
            </div>
            <div className="pf-mock-map" style={{ ['--k' as string]: 1 }}>
              <span className="pf-mock-pin" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Card D: landing page a converter ---------------- */

export function LandingVisual() {
  const { t } = useI18n();
  const step = useCycle(3, 1500, 2500); // 0 repouso · 1 a clicar · 2 convertido

  return (
    <div className="pf-visual pf-lp" aria-hidden="true">
      <div className="pf-lp-copy">
        <span className="pf-sk pf-sk-ink pf-w80 pf-h18" />
        <span className="pf-sk pf-sk-ink pf-w55 pf-h18" />
        <span className="pf-sk pf-w90 pf-h8" />
        <span className="pf-sk pf-w65 pf-h8" />
        <span className="pf-lp-cta-wrap">
          <span className={`pf-lp-cta ${step === 1 ? 'is-pressing' : ''} ${step === 2 ? 'is-done' : ''}`}>
            {step === 2 ? (
              <>
                <Check size={15} /> {t.visuals.landing.done}
              </>
            ) : (
              t.visuals.landing.cta
            )}
          </span>
          {step === 2 && (
            <span className="pf-burst" key="burst">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <i key={i} style={{ ['--a' as string]: `${i * 45}deg` }} />
              ))}
            </span>
          )}
          <span className={`pf-cursor ${step === 0 ? 'is-away' : 'is-press'}`}>
            <svg viewBox="0 0 24 24" width="26" height="26">
              <path d="M5 3l14 8.2-6.1 1.5L10 19z" fill="#12110F" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
      </div>
      <div className="pf-lp-art">
        <span className="pf-lp-ring" />
        <span className="pf-lp-blob" />
        <span className="pf-lp-star">
          <Asterisk size={30} />
        </span>
      </div>
    </div>
  );
}
