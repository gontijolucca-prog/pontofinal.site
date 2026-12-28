import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const LINKS = [
  { label: 'Serviços', id: 'servicos' },
  { label: 'Como funciona', id: 'como-funciona' },
  { label: 'Perguntas', id: 'perguntas' },
  { label: 'Contacto', id: 'contacto' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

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
      if (e.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setOpen(false);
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
      <nav className={`pf-nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-menu' : ''}`} aria-label="Navegação principal">
        <div className="pf-wrap pf-nav-inner">
          <Link to="/" className="pf-logo" onClick={handleLogoClick} aria-label="PontoFinal.site — início">
            PontoFinal<em>.</em><span>site</span>
          </Link>

          <div className="pf-nav-desktop">
            <div className="pf-nav-links">
              {LINKS.map((l) => (
                <button key={l.id} type="button" className="pf-nav-link" onClick={() => go(l.id)}>
                  {l.label}
                </button>
              ))}
            </div>
            <button type="button" className="pf-btn pf-btn-dark pf-nav-cta" onClick={() => go('contacto')}>
              Diagnóstico gratuito
            </button>
          </div>

          <button
            type="button"
            className={`pf-burger ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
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
          <nav className="pf-menu-links" aria-label="Menu móvel">
            {LINKS.map((l, i) => (
              <button
                key={l.id}
                type="button"
                className="pf-menu-link"
                style={{ ['--i' as string]: i }}
                tabIndex={open ? 0 : -1}
                onClick={() => go(l.id)}
              >
                {l.label}
              </button>
            ))}
          </nav>
          <div className="pf-menu-foot">
            <button type="button" className="pf-btn pf-btn-red pf-btn-lg" tabIndex={open ? 0 : -1} onClick={() => go('contacto')}>
              Diagnóstico gratuito
            </button>
            <a href="mailto:geral@pontofinal.site" tabIndex={open ? 0 : -1}>
              geral@pontofinal.site
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
