import { Link, useLocation, useNavigate } from 'react-router-dom';

const NAV = [
  { label: 'Serviços', id: 'servicos' },
  { label: 'Como funciona', id: 'como-funciona' },
  { label: 'Perguntas', id: 'perguntas' },
  { label: 'Contacto', id: 'contacto' },
];

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const go = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 140);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="pf-footer">
      <div className="pf-wrap">
        <div className="pf-footer-top">
          <div className="pf-footer-brand">
            <Link to="/" className="pf-logo pf-logo-light" aria-label="PontoFinal.site — início">
              PontoFinal<em>.</em><span>site</span>
            </Link>
            <p>
              Automações com IA, agentes, sites e landing pages.
              <br />
              Feitos em Leiria, a trabalhar para todo o país.
            </p>
          </div>

          <div className="pf-footer-cols">
            <div className="pf-footer-col">
              <p className="pf-footer-title">Navegar</p>
              <ul>
                {NAV.map((l) => (
                  <li key={l.id}>
                    <button type="button" className="pf-footer-link" onClick={() => go(l.id)}>
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pf-footer-col">
              <p className="pf-footer-title">Contacto</p>
              <ul>
                <li>
                  <a className="pf-footer-link" href="mailto:geral@pontofinal.site">
                    geral@pontofinal.site
                  </a>
                </li>
                <li>
                  <span className="pf-footer-text">Leiria, Portugal</span>
                </li>
              </ul>
            </div>
            <div className="pf-footer-col">
              <p className="pf-footer-title">Legal</p>
              <ul>
                <li>
                  <Link className="pf-footer-link" to="/termos">
                    Termos e Condições
                  </Link>
                </li>
                <li>
                  <Link className="pf-footer-link" to="/privacidade">
                    Política de Privacidade
                  </Link>
                </li>
                <li>
                  <Link className="pf-footer-link" to="/admin">
                    Admin
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pf-footer-mark" aria-hidden="true">
          PontoFinal<em>.</em>
        </div>
      </div>

      <div className="pf-wrap pf-footer-bottom">
        <p>© 2026 Pontofinal.site. Todos os direitos reservados.</p>
        <p>
          Suporte:{' '}
          <a href="mailto:geral@pontofinal.site">geral@pontofinal.site</a>
        </p>
      </div>
    </footer>
  );
}
