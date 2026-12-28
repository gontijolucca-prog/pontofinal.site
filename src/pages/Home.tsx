import { useEffect, useState } from 'react';
import PipelinePanel from '../components/PipelinePanel';
import { AgentVisual, FlowVisual, LandingVisual, SiteVisual } from '../components/ServiceVisuals';
import BeforeAfter from '../components/BeforeAfter';
import Faq from '../components/Faq';
import ContactForm from '../components/ContactForm';
import { useReveal } from '../hooks/useReveal';
import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Check } from '../components/Icons';

const PROCESS_STEPS = [
  {
    title: 'Diagnóstico gratuito',
    text: 'Conversamos sobre o teu negócio e descobrimos onde estás a perder tempo. Sem custo e sem compromisso.',
  },
  {
    title: 'Plano e orçamento',
    text: 'Desenhamos a solução certa para o teu caso e enviamos um orçamento fechado. Sem surpresas.',
  },
  {
    title: 'Construção e integração',
    text: 'Construímos, ligamos às tuas ferramentas e testamos contigo até estar tudo a funcionar.',
  },
  {
    title: 'Lançamento e acompanhamento',
    text: 'Pomos tudo a trabalhar e ficamos por perto para afinar, atualizar e dar suporte.',
  },
];

export default function Home() {
  useReveal();
  const [activeStep, setActiveStep] = useState(0);

  // Destaca o passo do processo que está no centro do ecrã
  useEffect(() => {
    const steps = Array.from(document.querySelectorAll<HTMLElement>('.pf-process-step'));
    if (!steps.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveStep(Number((entry.target as HTMLElement).dataset.step ?? 0));
          }
        });
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 },
    );
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <main className="pf-main">
      {/* ============ HERO ============ */}
      <header className="pf-hero">
        <div className="pf-wrap pf-hero-grid">
          <div className="pf-hero-copy">
            <h1>
              <span className="pf-line">
                <span style={{ ['--d' as string]: '0.05s' }}>O trabalho</span>
              </span>
              <span className="pf-line">
                <span style={{ ['--d' as string]: '0.15s' }}>chato fica</span>
              </span>
              <span className="pf-line">
                <span style={{ ['--d' as string]: '0.25s' }}>
                  com a <em>IA</em>.
                </span>
              </span>
            </h1>
            <p className="pf-hero-sub">
              Criamos automações, agentes de IA, sites e landing pages feitos à medida do teu negócio. Trabalham por ti 24 horas por dia.
            </p>
            <div className="pf-hero-cta">
              <button type="button" className="pf-btn pf-btn-red pf-btn-lg" onClick={() => goTo('contacto')}>
                Pedir diagnóstico gratuito
                <ArrowRight size={19} />
              </button>
              <button type="button" className="pf-btn pf-btn-ghost pf-btn-lg" onClick={() => goTo('servicos')}>
                Ver serviços
                <ArrowDown size={18} />
              </button>
            </div>
          </div>

          <PipelinePanel />
        </div>
      </header>

      {/* ============ MARQUEE ============ */}
      <div className="pf-marquee" aria-hidden="true">
        <div className="pf-marquee-track">
          {[0, 1].map((g) => (
            <div className="pf-marquee-group" key={g}>
              {['Automações com IA', 'Agentes de IA', 'Sites', 'Landing pages', 'Ferramentas internas'].map((word) => (
                <span key={word} className="pf-marquee-item">
                  {word}
                  <Asterisk size={26} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ============ SERVIÇOS ============ */}
      <section id="servicos" className="pf-sec pf-services" aria-labelledby="pf-servicos-title">
        <div className="pf-wrap">
          <div className="pf-sec-head" data-reveal>
            <h2 id="pf-servicos-title" className="pf-h2">
              Do trabalho repetitivo
              <br />
              ao site que vende.
            </h2>
            <p className="pf-lead">
              Podes começar por uma coisa ou juntar tudo. Cada projeto é desenhado à medida do teu negócio — sem pacotes genéricos, sem complicações.
            </p>
          </div>

          <div className="pf-bento">
            <article className="pf-card pf-card-a" data-reveal="scale" style={{ ['--pf-d' as string]: '0ms' }}>
              <h3>Automações com IA</h3>
              <p className="pf-card-desc">
                Ligamos as ferramentas que já usas e pomos a IA a tratar do trabalho repetitivo: respostas, propostas, relatórios e follow-ups.
              </p>
              <ul className="pf-tags">
                <li>Respostas automáticas</li>
                <li>Relatórios</li>
                <li>Propostas</li>
                <li>Follow-ups</li>
              </ul>
              <FlowVisual />
            </article>

            <article className="pf-card pf-card-b" data-reveal="scale" style={{ ['--pf-d' as string]: '90ms' }}>
              <h3>Agentes de IA</h3>
              <p className="pf-card-desc">
                Assistentes que respondem, qualificam e marcam reuniões no teu site e no WhatsApp. A qualquer hora, sem deixar ninguém à espera.
              </p>
              <ul className="pf-tags">
                <li>Site</li>
                <li>WhatsApp</li>
                <li>Marcações</li>
              </ul>
              <AgentVisual />
            </article>

            <article className="pf-card pf-card-c" data-reveal="scale" style={{ ['--pf-d' as string]: '0ms' }}>
              <h3>Sites para negócios</h3>
              <p className="pf-card-desc">
                Sites rápidos, bonitos e feitos para passar confiança a quem te visita — e para aparecer no Google.
              </p>
              <ul className="pf-tags">
                <li>Design à medida</li>
                <li>Rápidos no telemóvel</li>
                <li>SEO incluído</li>
              </ul>
              <SiteVisual />
            </article>

            <article className="pf-card pf-card-d" data-reveal="scale" style={{ ['--pf-d' as string]: '90ms' }}>
              <h3>Landing pages</h3>
              <p className="pf-card-desc">
                Páginas focadas num único objetivo: transformar quem clica em cliente. Perfeitas para anúncios, campanhas e lançamentos.
              </p>
              <ul className="pf-tags">
                <li>Campanhas</li>
                <li>Anúncios</li>
                <li>Lançamentos</li>
              </ul>
              <LandingVisual />
            </article>
          </div>

          <div className="pf-also" data-reveal>
            <span className="pf-also-star" aria-hidden="true">
              <Asterisk size={30} />
            </span>
            <p>
              Também construímos <strong>ferramentas internas</strong> à medida: painéis, CRMs, calculadoras e geradores.
            </p>
            <button type="button" className="pf-link-btn" onClick={() => goTo('contacto')}>
              Falar do meu projeto
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ============ ANTES / DEPOIS ============ */}
      <section className="pf-sec pf-compare-sec" aria-label="Antes e depois de automatizar">
        <div className="pf-wrap">
          <BeforeAfter />
        </div>
      </section>

      {/* ============ COMO FUNCIONA ============ */}
      <section id="como-funciona" className="pf-sec pf-process" aria-labelledby="pf-process-title">
        <div className="pf-wrap pf-process-grid">
          <div className="pf-process-intro" data-reveal>
            <h2 id="pf-process-title" className="pf-h2">
              Simples do início
              <br />
              ao fim.
            </h2>
            <p className="pf-lead">Do primeiro contacto à automação a trabalhar por ti. Sem complicações e sem surpresas.</p>
          </div>

          <ol className="pf-process-list">
            {PROCESS_STEPS.map((s, i) => (
              <li
                key={s.title}
                className={`pf-process-step ${activeStep === i ? 'is-active' : ''}`}
                data-step={i}
                data-reveal
                style={{ ['--pf-d' as string]: `${i * 70}ms` }}
              >
                <span className="pf-process-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="pf-process-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ PERGUNTAS ============ */}
      <section id="perguntas" className="pf-sec pf-faq" aria-labelledby="pf-faq-title">
        <div className="pf-wrap pf-faq-grid">
          <div className="pf-faq-intro" data-reveal>
            <h2 id="pf-faq-title" className="pf-h2">
              Perguntas
              <br />
              frequentes.
            </h2>
            <p className="pf-lead">
              Ficou alguma dúvida? Escreve-nos para{' '}
              <a className="pf-inline-link" href="mailto:geral@pontofinal.site">
                geral@pontofinal.site
              </a>
              .
            </p>
          </div>
          <div data-reveal style={{ ['--pf-d' as string]: '90ms' }}>
            <Faq />
          </div>
        </div>
      </section>

      {/* ============ CONTACTO ============ */}
      <section id="contacto" className="pf-sec pf-contact" aria-labelledby="pf-contact-title">
        <div className="pf-wrap pf-contact-grid">
          <div className="pf-contact-copy" data-reveal>
            <h2 id="pf-contact-title" className="pf-h2">
              Vamos pôr a <em>IA</em> a trabalhar para ti?
            </h2>
            <p className="pf-lead">
              Conta-nos o que te tira tempo. O diagnóstico é gratuito e sem compromisso — respondemos o mais rápido possível.
            </p>

            <ul className="pf-contact-points">
              <li>
                <span className="pf-point-check" aria-hidden="true">
                  <Check size={15} />
                </span>
                Diagnóstico gratuito
              </li>
              <li>
                <span className="pf-point-check" aria-hidden="true">
                  <Check size={15} />
                </span>
                Orçamento fechado, sem surpresas
              </li>
              <li>
                <span className="pf-point-check" aria-hidden="true">
                  <Check size={15} />
                </span>
                Sem compromisso
              </li>
            </ul>

            <div className="pf-contact-direct">
              <a className="pf-mail-link" href="mailto:geral@pontofinal.site">
                geral@pontofinal.site
                <ArrowUpRight size={26} />
              </a>
              <p>Leiria, Portugal · a trabalhar em todo o país</p>
            </div>
          </div>

          <div className="pf-form-card" data-reveal="scale" style={{ ['--pf-d' as string]: '100ms' }}>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
