import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { LanguageProvider, useI18n } from './i18n';

const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));
const Admin = lazy(() => import('./pages/Admin'));
const Proposta = lazy(() => import('./pages/Proposta'));
const PropostaPlan = lazy(() => import('./pages/PropostaPlan'));
const Contrato = lazy(() => import('./pages/Contrato'));
const MapaConteudos = lazy(() => import('./pages/MapaConteudos'));
const CRM = lazy(() => import('./pages/CRM'));
const PortfolioLucca = lazy(() => import('./pages/PortfolioLucca'));
const Inbox = lazy(() => import('./pages/Inbox'));
const Agentes = lazy(() => import('./pages/Agentes'));
const Leads = lazy(() => import('./pages/Leads'));

function RouteFallback() {
  const { t } = useI18n();
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="animate-pulse text-sm text-neutral-500">{t.common.loading}</div>
    </div>
  );
}

function Layout() {
  const location = useLocation();
  const isFullPage = location.pathname === '/proposta'
    || location.pathname.startsWith('/proposta/')
    || location.pathname === '/contrato'
    || location.pathname === '/mapa-conteudos'
    || location.pathname === '/crm'
    || location.pathname === '/portfolio/lucca'
    || location.pathname === '/inbox'
    || location.pathname === '/leads';

  useEffect(() => {
    document.body.classList.toggle('pf-public', !isFullPage);
    return () => document.body.classList.remove('pf-public');
  }, [isFullPage]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className={isFullPage ? 'min-h-screen flex flex-col' : 'min-h-screen flex flex-col pf-site'}>
      {!isFullPage && <Navbar />}
      <div className="flex-grow">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/privacidade" element={<PrivacyPolicy />} />
            <Route path="/termos" element={<Terms />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/proposta" element={<Proposta />} />
            <Route path="/proposta/:planId" element={<PropostaPlan />} />
            <Route path="/contrato" element={<Contrato />} />
            <Route path="/mapa-conteudos" element={<MapaConteudos />} />
            <Route path="/crm" element={<CRM />} />
            <Route path="/portfolio/lucca" element={<PortfolioLucca />} />
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/agentes" element={<Agentes />} />
            <Route path="/leads" element={<Leads />} />
          </Routes>
        </Suspense>
      </div>
      {!isFullPage && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <Layout />
      </HashRouter>
    </LanguageProvider>
  );
}
