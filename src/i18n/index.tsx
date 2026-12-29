import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import pt, { type Messages } from './dict.pt';
import en from './dict.en';
import de from './dict.de';
import fr from './dict.fr';
import es from './dict.es';
import { LANGS, format, isLang, type Lang } from './types';

const DICTS: Record<Lang, Messages> = { pt, en, de, fr, es };
const STORAGE_KEY = 'pf-lang';

/** País (ISO 3166-1 alfa-2, via Cloudflare) → idioma. Tudo o que não está aqui fica em inglês. */
const COUNTRY_LANG: Record<string, Lang> = {
  PT: 'pt', BR: 'pt', AO: 'pt', MZ: 'pt', CV: 'pt', GW: 'pt', ST: 'pt', TL: 'pt',
  DE: 'de', AT: 'de', CH: 'de', LI: 'de',
  FR: 'fr', BE: 'fr', MC: 'fr', LU: 'fr',
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es', EC: 'es', GT: 'es',
  CU: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es', SV: 'es', NI: 'es', CR: 'es', PA: 'es',
  UY: 'es', PR: 'es', GQ: 'es',
};

/** Converte um país (ISO 3166-1 alfa-2) no idioma por omissão; `null` se não houver mapa. */
export function langForCountry(country: string | null | undefined): Lang | null {
  const code = typeof country === 'string' ? country.toUpperCase() : '';
  return COUNTRY_LANG[code] ?? null;
}

function langFromNavigator(): Lang | null {
  if (typeof navigator === 'undefined') return null;
  const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
  for (const raw of list) {
    const code = String(raw || '').toLowerCase().split('-')[0];
    if (code === 'pt') return 'pt';
    if (code === 'de') return 'de';
    if (code === 'fr') return 'fr';
    if (code === 'es') return 'es';
    if (code === 'en') return 'en';
  }
  return null;
}

/** Escolha explícita e síncrona: ?lang= → preferência guardada → idioma do browser. */
function readSyncChoice(): Lang | null {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (isLang(q)) {
      try {
        localStorage.setItem(STORAGE_KEY, q);
      } catch {
        /* ignorar */
      }
      return q;
    }
  } catch {
    /* ignorar */
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* ignorar */
  }
  return langFromNavigator();
}

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Messages;
};

const I18nContext = createContext<I18nValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(() => {
    const sync = readSyncChoice();
    return { lang: sync ?? ('en' as Lang), unresolved: sync === null };
  });
  const [lang, setLangState] = useState<Lang>(initial.lang);
  const manualRef = useRef(false);

  const applyLang = useCallback((next: Lang) => {
    setLangState(next);
    const meta = LANGS.find((l) => l.code === next);
    document.documentElement.lang = meta?.htmlLang ?? 'pt-PT';
  }, []);

  // Mantém o <html lang> certo também no carregamento inicial e quando o idioma muda.
  useEffect(() => {
    const meta = LANGS.find((l) => l.code === lang);
    document.documentElement.lang = meta?.htmlLang ?? 'pt-PT';
  }, [lang]);

  const setLang = useCallback(
    (next: Lang) => {
      manualRef.current = true;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignorar */
      }
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', next);
        window.history.replaceState(null, '', url.toString());
      } catch {
        /* ignorar */
      }
      applyLang(next);
    },
    [applyLang],
  );

  // Se o idioma do browser não é suportado (nem há escolha guardada), pergunta o país
  // à edge da Cloudflare (/api/geo). Ex.: browser em polaco vindo de Espanha → espanhol.
  useEffect(() => {
    if (!initial.unresolved) return;
    let alive = true;
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 1800);
    fetch('/api/geo', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!alive || manualRef.current) return;
        const mapped = langForCountry(typeof j?.country === 'string' ? j.country : null);
        if (mapped) applyLang(mapped);
      })
      .catch(() => {
        /* sem geo: fica em inglês */
      })
      .finally(() => window.clearTimeout(timer));
    return () => {
      alive = false;
      ctrl.abort();
      window.clearTimeout(timer);
    };
  }, [initial.unresolved, applyLang]);

  const value = useMemo<I18nValue>(() => ({ lang, setLang, t: DICTS[lang] }), [lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n precisa de <LanguageProvider>');
  return ctx;
}

/** Renderiza texto do dicionário com `<em>…</em>` convertido em itálico (classe do site). */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(<em>.*?<\/em>)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('<em>') && part.endsWith('</em>') ? <em key={i}>{part.slice(4, -5)}</em> : part,
      )}
    </>
  );
}

/** Atualiza <title> e <meta name="description"> enquanto a página está montada. */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    const prevTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute('content') ?? '';
    document.title = title;
    if (description && meta) meta.setAttribute('content', description);
    return () => {
      document.title = prevTitle;
      if (meta) meta.setAttribute('content', prevDesc);
    };
  }, [title, description]);
}

export { LANGS, format, isLang };
export type { Lang, Messages };
