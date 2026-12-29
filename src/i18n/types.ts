export type Lang = 'pt' | 'en' | 'de' | 'fr' | 'es';

export type DeepString<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? DeepString<U>[]
    : T extends object
      ? { -readonly [K in keyof T]: DeepString<T[K]> }
      : T;

export const LANGS: { code: Lang; label: string; htmlLang: string; short: string }[] = [
  { code: 'pt', label: 'Português', htmlLang: 'pt-PT', short: 'PT' },
  { code: 'en', label: 'English', htmlLang: 'en', short: 'EN' },
  { code: 'de', label: 'Deutsch', htmlLang: 'de', short: 'DE' },
  { code: 'fr', label: 'Français', htmlLang: 'fr', short: 'FR' },
  { code: 'es', label: 'Español', htmlLang: 'es', short: 'ES' },
];

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && ['pt', 'en', 'de', 'fr', 'es'].includes(value);
}

/** Abreviatura de "inteligência artificial" em cada idioma (para diagramas e etiquetas curtas). */
export const AI_SHORT: Record<Lang, string> = {
  pt: 'IA',
  en: 'AI',
  de: 'KI',
  fr: 'IA',
  es: 'IA',
};

/**
 * Troca marcadores `{chave}` por valores.
 * Ex.: format('{shown} de {total} agentes', { shown: 3, total: 40 })
 */
export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}
