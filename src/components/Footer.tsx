import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n';

export default function Footer() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const location = useLocation();

  const NAV: { label: string; id?: string; to?: string }[] = [
    { label: t.footer.navAgents, to: '/agentes' },
    { label: t.nav.services, id: 'servicos' },
    { label: t.nav.how, id: 'como-funciona' },
    { label: t.nav.faq, id: 'perguntas' },
    { label: t.nav.contact, id: 'contacto' },
  ];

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
            <Link to="/" className="pf-logo pf-logo-light" aria-label={t.nav.homeLabel}>
              PontoFinal<em>.</em><span>site</span>
              <span className="pf-logo-by">by Lucca</span>
            </Link>
            <p>
              {t.footer.tagline1}
              <br />
              {t.footer.tagline2}
            </p>
          </div>

          <div className="pf-footer-cols">
            <div className="pf-footer-col">
              <p className="pf-footer-title">{t.footer.navTitle}</p>
              <ul>
                {NAV.map((l) =>
                  l.to ? (
                    <li key={l.label}>
                      <Link className="pf-footer-link" to={l.to}>
                        {l.label}
                      </Link>
                    </li>
                  ) : (
                    <li key={l.label}>
                      <button type="button" className="pf-footer-link" onClick={() => go(l.id!)}>
                        {l.label}
                      </button>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div className="pf-footer-col">
              <p className="pf-footer-title">{t.footer.contactTitle}</p>
              <ul>
                <li>
                  <a className="pf-footer-link" href={`mailto:${t.common.email}`}>
                    {t.common.email}
                  </a>
                </li>
                <li>
                  <span className="pf-footer-text">{t.common.location}</span>
                </li>
              </ul>
            </div>
            <div className="pf-footer-col">
              <p className="pf-footer-title">{t.footer.legalTitle}</p>
              <ul>
                <li>
                  <Link className="pf-footer-link" to="/termos">
                    {t.footer.terms}
                  </Link>
                </li>
                <li>
                  <Link className="pf-footer-link" to="/privacidade">
                    {t.footer.privacy}
                  </Link>
                </li>
                <li>
                  <Link className="pf-footer-link" to="/admin">
                    {t.footer.admin}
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
        <p>{t.footer.rights}</p>
        <p>
          {t.footer.support}{' '}
          <a href={`mailto:${t.common.email}`}>{t.common.email}</a>
        </p>
      </div>
    </footer>
  );
}
