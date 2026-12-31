import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n';
import LanguageSwitcher, { LanguageSwitcherInline } from './LanguageSwitcher';

// Na página de agentes, estes itens do menu apontam para secções locais.
const AGENTES_LOCAL: Record<string, string> = {
  contacto: 'avaliacao',
  'como-funciona': 'como-funciona',
};

export default function Navbar() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const links = useMemo(
    () => [
      { label: t.nav.agents, to: '/agentes' },
      { label: t.nav.services, id: 'servicos' },
      { label: t.nav.how, id: 'como-funciona' },
      { label: t.nav.faq, id: 'perguntas' },
      { label: t.nav.contact, id: 'contacto' },
    ],
    [t],
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Fecha o menu ao navegar para outra rota
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.key]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    // Enquanto o menu está aberto, o resto da página fica inerte (teclado/leitores de ecrã)
    const bg = Array.from(document.querySelectorAll<HTMLElement>('.pf-main, .pf-footer'));
    bg.forEach((el) => {
      if (open) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1140) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      bg.forEach((el) => el.removeAttribute('inert'));
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const handleLogoClick = (e: React.MouseEvent) => {
    if (location.pathname === '/') {
      e.preventDefault();
      setOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const go = (id: string) => {
    setOpen(false);
    const onAgentes = location.pathname === '/agentes';
    if (onAgentes && AGENTES_LOCAL[id]) {
      window.setTimeout(() => {
        document.getElementById(AGENTES_LOCAL[id])?.scrollIntoView({ behavior: 'smooth' });
      }, open ? 60 : 0);
      return;
    }
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 140);
    } else {
      // espera que o scroll lock do menu feche antes de fazer scroll
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, open ? 60 : 0);
    }
  };

  return (
    <>
      <nav className={`pf-nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-menu' : ''}`} aria-label={t.nav.mainNav}>
        <div className="pf-wrap pf-nav-inner">
          <Link to="/" className="pf-logo" onClick={handleLogoClick} aria-label={t.nav.homeLabel}>
            PontoFinal<em>.</em><span>site</span>
            <span className="pf-logo-by">by Lucca</span>
          </Link>

          <div className="pf-nav-desktop">
            <div className="pf-nav-links">
              {links.map((l) =>
                l.to ? (
                  <Link
                    key={l.label}
                    to={l.to}
                    className={`pf-nav-link ${location.pathname === l.to ? 'is-current' : ''}`}
                    aria-current={location.pathname === l.to ? 'page' : undefined}
                    onClick={() => {
                      if (location.pathname === l.to) window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    {l.label}
                  </Link>
                ) : (
                  <button key={l.label} type="button" className="pf-nav-link" onClick={() => go(l.id!)}>
                    {l.label}
                  </button>
                ),
              )}
            </div>
            <LanguageSwitcher />
            <button type="button" className="pf-btn pf-btn-dark pf-nav-cta" onClick={() => go('contacto')}>
              {t.nav.cta}
            </button>
          </div>

          <button
            ref={burgerRef}
            type="button"
            className={`pf-burger ${open ? 'is-open' : ''}`}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="pf-mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
        <span className="pf-nav-progress" ref={progressRef} aria-hidden="true" />
      </nav>

      <div id="pf-mobile-menu" className={`pf-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="pf-wrap pf-menu-inner">
          <nav className="pf-menu-links" aria-label={t.nav.mobileNav}>
            {links.map((l, i) =>
              l.to ? (
                <Link
                  key={l.label}
                  to={l.to}
                  className="pf-menu-link"
                  style={{ ['--i' as string]: i }}
                  tabIndex={open ? 0 : -1}
                  onClick={() => {
                    setOpen(false);
                    if (location.pathname === l.to) {
                      window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 60);
                    }
                  }}
                >
                  {l.label}
                </Link>
              ) : (
                <button
                  key={l.label}
                  type="button"
                  className="pf-menu-link"
                  style={{ ['--i' as string]: i }}
                  tabIndex={open ? 0 : -1}
                  onClick={() => go(l.id!)}
                >
                  {l.label}
                </button>
              ),
            )}
          </nav>
          <div className="pf-menu-foot">
            <LanguageSwitcherInline tabbable={open} />
            <button type="button" className="pf-btn pf-btn-red pf-btn-lg" tabIndex={open ? 0 : -1} onClick={() => go('contacto')}>
              {t.nav.cta}
            </button>
            <a href="mailto:geral@pontofinal.site" tabIndex={open ? 0 : -1}>
              {t.common.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
