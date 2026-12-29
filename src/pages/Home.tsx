import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PipelinePanel from '../components/PipelinePanel';
import { AgentVisual, FlowVisual, LandingVisual, SiteVisual } from '../components/ServiceVisuals';
import BeforeAfter from '../components/BeforeAfter';
import Faq from '../components/Faq';
import ContactForm from '../components/ContactForm';
import { useReveal } from '../hooks/useReveal';
import { Rich, useI18n, usePageMeta } from '../i18n';
import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Check } from '../components/Icons';

export default function Home() {
  const { t, lang } = useI18n();
  useReveal(lang);
  usePageMeta(t.meta.homeTitle, t.meta.homeDescription);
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
                <span style={{ ['--d' as string]: '0.05s' }}>
                  <Rich text={t.home.h1a} />
                </span>
              </span>
              <span className="pf-line">
                <span style={{ ['--d' as string]: '0.15s' }}>
                  <Rich text={t.home.h1b} />
                </span>
              </span>
              <span className="pf-line">
                <span style={{ ['--d' as string]: '0.25s' }}>
                  <Rich text={t.home.h1c} />
                </span>
              </span>
            </h1>
            <p className="pf-hero-sub">{t.home.sub}</p>
            <div className="pf-hero-cta">
              <button type="button" className="pf-btn pf-btn-red pf-btn-lg" onClick={() => goTo('contacto')}>
                {t.home.cta1}
                <ArrowRight size={19} />
              </button>
              <button type="button" className="pf-btn pf-btn-ghost pf-btn-lg" onClick={() => goTo('servicos')}>
                {t.home.cta2}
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
              {t.home.marquee.map((word) => (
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
              {t.home.servicesTitle1}
              <br />
              {t.home.servicesTitle2}
            </h2>
            <p className="pf-lead">{t.home.servicesLead}</p>
          </div>

          <div className="pf-bento">
            <article className="pf-card pf-card-a" data-reveal="scale" style={{ ['--pf-d' as string]: '0ms' }}>
              <h3>{t.home.cardA.title}</h3>
              <p className="pf-card-desc">{t.home.cardA.desc}</p>
              <ul className="pf-tags">
                {t.home.cardA.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <FlowVisual />
            </article>

            <article className="pf-card pf-card-b" data-reveal="scale" style={{ ['--pf-d' as string]: '90ms' }}>
              <h3>{t.home.cardB.title}</h3>
              <p className="pf-card-desc">{t.home.cardB.desc}</p>
              <ul className="pf-tags">
                {t.home.cardB.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <Link to="/agentes" className="pf-card-link">
                {t.home.cardB.link}
                <ArrowRight size={17} />
              </Link>
              <AgentVisual />
            </article>

            <article className="pf-card pf-card-c" data-reveal="scale" style={{ ['--pf-d' as string]: '0ms' }}>
              <h3>{t.home.cardC.title}</h3>
              <p className="pf-card-desc">{t.home.cardC.desc}</p>
              <ul className="pf-tags">
                {t.home.cardC.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <SiteVisual />
            </article>

            <article className="pf-card pf-card-d" data-reveal="scale" style={{ ['--pf-d' as string]: '90ms' }}>
              <h3>{t.home.cardD.title}</h3>
              <p className="pf-card-desc">{t.home.cardD.desc}</p>
              <ul className="pf-tags">
                {t.home.cardD.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <LandingVisual />
            </article>
          </div>

          <div className="pf-also" data-reveal>
            <span className="pf-also-star" aria-hidden="true">
              <Asterisk size={30} />
            </span>
            <p>
              {t.home.alsoBefore}
              <strong>{t.home.alsoStrong}</strong>
              {t.home.alsoAfter}
            </p>
            <button type="button" className="pf-link-btn" onClick={() => goTo('contacto')}>
              {t.home.alsoLink}
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ============ ANTES / DEPOIS ============ */}
      <section className="pf-sec pf-compare-sec" aria-label={t.compare.groupLabel}>
        <div className="pf-wrap">
          <BeforeAfter />
        </div>
      </section>

      {/* ============ COMO FUNCIONA ============ */}
      <section id="como-funciona" className="pf-sec pf-process" aria-labelledby="pf-process-title">
        <div className="pf-wrap pf-process-grid">
          <div className="pf-process-intro" data-reveal>
            <h2 id="pf-process-title" className="pf-h2">
              {t.home.processTitle1}
              <br />
              {t.home.processTitle2}
            </h2>
            <p className="pf-lead">{t.home.processLead}</p>
          </div>

          <ol className="pf-process-list">
            {t.home.process.map((s, i) => (
              <li
                key={i}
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
              {t.home.faqTitle1}
              <br />
              {t.home.faqTitle2}
            </h2>
            <p className="pf-lead">
              {t.home.faqLeadBefore}
              <a className="pf-inline-link" href={`mailto:${t.common.email}`}>
                {t.common.email}
              </a>
              {t.home.faqLeadAfter}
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
              <Rich text={t.home.contactTitle} />
            </h2>
            <p className="pf-lead">{t.home.contactLead}</p>

            <ul className="pf-contact-points">
              {t.home.contactPoints.map((point) => (
                <li key={point}>
                  <span className="pf-point-check" aria-hidden="true">
                    <Check size={15} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="pf-contact-direct">
              <a className="pf-mail-link" href={`mailto:${t.common.email}`}>
                {t.common.email}
                <ArrowUpRight size={26} />
              </a>
              <p>{t.home.locationNote}</p>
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
