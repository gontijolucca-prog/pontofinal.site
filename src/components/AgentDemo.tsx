import { useEffect, useRef, useState, type ComponentType } from 'react';
import {
  BarChart3,
  CalendarCheck,
  ClipboardList,
  Clock,
  FileSpreadsheet,
  FileText,
  Mail,
  MessageCircle,
  Package,
  Paperclip,
  ShieldCheck,
  Star,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import type { Agent, DemoIcon, DemoKind } from '../data/agents';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { useI18n } from '../i18n';
import { Asterisk, Check } from './Icons';

const KIND_ICONS: Record<DemoKind, LucideIcon> = {
  chat: MessageCircle,
  mail: Mail,
  sheet: FileSpreadsheet,
  form: ClipboardList,
  review: Star,
};

const OUT_ICONS: Record<DemoIcon, ComponentType<{ size?: number }>> = {
  check: Check,
  calendar: CalendarCheck,
  doc: FileText,
  mail: Mail,
  star: Star,
  package: Package,
  truck: Truck,
  clock: Clock,
  chart: BarChart3,
  shield: ShieldCheck,
};

const PHASE_MS = [2300, 3100, 3700];

/** Só avança quando o cartão está visível — poupa bateria e CPU com 30 agentes na página. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.22 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, inView };
}

/**
 * Mini-demonstração animada de um agente.
 * 0 — entra o pedido · 1 — o agente trabalha · 2 — resultado.
 * Com movimento reduzido fica no resultado final (estado 2).
 */
export default function AgentDemo({ agent }: { agent: Agent }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();
  const { t } = useI18n();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (reduced) {
      setPhase(2);
      return;
    }
    if (!inView) return;
    const id = window.setTimeout(() => setPhase((p) => (p + 1) % 3), PHASE_MS[phase]);
    return () => window.clearTimeout(id);
  }, [phase, inView, reduced]);

  const { demo } = agent;
  const KindIcon = KIND_ICONS[demo.kind];
  const OutIcon = OUT_ICONS[demo.out.icon];
  const status = phase === 0 ? t.agentDemo.statusNew : phase === 1 ? t.agentDemo.statusWorking : t.agentDemo.statusDone;

  return (
    <div className="ag-demo" ref={ref} aria-hidden="true">
      <div className="ag-demo-bar">
        <span className="ag-demo-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="ag-demo-channel">
          <KindIcon size={13} strokeWidth={2.2} />
          {demo.channel}
        </span>
        <span className={`ag-demo-status ${phase === 2 ? 'is-done' : ''}`}>
          <i />
          {status}
        </span>
      </div>

      <div className="ag-demo-stage">
        {phase === 0 && (
          <div className="ag-dcard ag-dcard-in" key="in">
            <div className="ag-din-head">
              <span className="ag-din-avatar">
                <KindIcon size={15} strokeWidth={2.2} />
              </span>
              <span className="ag-din-from">{demo.from}</span>
            </div>
            <p className="ag-din-text">{demo.in}</p>
            {demo.file && (
              <span className="ag-din-file">
                <Paperclip size={12} strokeWidth={2.2} />
                {demo.file}
              </span>
            )}
          </div>
        )}

        {phase === 1 && (
          <div className="ag-dcard ag-dcard-work" key="work">
            <div className="ag-dwork-head">
              <span className="ag-dwork-ai">
                <Asterisk size={11} />
              </span>
              <span>{t.agentDemo.agentWorking}</span>
              <span className="ag-typing">
                <i />
                <i />
                <i />
              </span>
            </div>
            <ol className="ag-dwork-steps">
              {demo.steps.map((step, i) => (
                <li key={step} style={{ ['--i' as string]: i }}>
                  <span className="ag-dwork-check">
                    <Check size={10} />
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <span className="ag-dwork-bar" />
          </div>
        )}

        {phase === 2 && (
          <div className="ag-dcard ag-dcard-out" key="out">
            <div className="ag-dout-main">
              <span className="ag-dout-icon">
                <OutIcon size={19} />
              </span>
              <div className="ag-dout-copy">
                <strong>{demo.out.title}</strong>
                <span>{demo.out.detail}</span>
              </div>
            </div>
            <span className="ag-dout-pill">
              <Check size={11} />
              {demo.out.pill}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
