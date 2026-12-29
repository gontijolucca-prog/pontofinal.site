import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANGS, useI18n, type Lang } from '../i18n';
import './LanguageSwitcher.css';

/** Botão de idioma do navbar (desktop): pílula com o código atual e menu acessível. */
export default function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    listRef.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (code: Lang) => {
    setLang(code);
    setOpen(false);
    btnRef.current?.focus();
  };

  const onListKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const items = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? []);
    if (!items.length) return;
    const idx = items.indexOf(document.activeElement as HTMLButtonElement);
    const next = e.key === 'ArrowDown' ? (idx + 1) % items.length : (idx - 1 + items.length) % items.length;
    items[next]?.focus();
  };

  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0];

  return (
    <div
      className="lang"
      ref={wrapRef}
      onBlur={(e) => {
        // Tab para fora do menu fecha-o (o foco seguinte já está fora do componente).
        const next = e.relatedTarget as Node | null;
        if (open && next && wrapRef.current && !wrapRef.current.contains(next)) setOpen(false);
      }}
    >
      <button
        ref={btnRef}
        type="button"
        className="lang-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${t.nav.languageChoose}: ${current.label} (${current.short})`}
        onClick={() => setOpen((o) => !o)}
      >
        <Globe size={16} strokeWidth={2.2} aria-hidden="true" />
        <span className="lang-btn-code">{current.short}</span>
        <ChevronDown size={14} strokeWidth={2.4} aria-hidden="true" className="lang-btn-chev" />
      </button>

      {open && (
        <div className="lang-menu" role="menu" aria-label={t.nav.language} ref={listRef} onKeyDown={onListKey}>
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              role="menuitemradio"
              aria-checked={l.code === lang}
              className={`lang-opt ${l.code === lang ? 'is-on' : ''}`}
              onClick={() => choose(l.code)}
            >
              <span className="lang-opt-label">{l.label}</span>
              <span className="lang-opt-code">{l.short}</span>
              {l.code === lang && <Check size={15} strokeWidth={2.8} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Seletor de idioma em linha, para o menu mobile (ecrã inteiro). */
export function LanguageSwitcherInline({ tabbable }: { tabbable: boolean }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div className="lang-mobile" role="group" aria-label={t.nav.languageChoose}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          className={`lang-mobile-btn ${l.code === lang ? 'is-on' : ''}`}
          aria-pressed={l.code === lang}
          tabIndex={tabbable ? 0 : -1}
          onClick={() => setLang(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
