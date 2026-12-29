import { useEffect, useState } from 'react';
import type { Lang } from '../i18n/types';
import {
  AGENTS as PT_AGENTS,
  CATEGORIES as PT_CATEGORIES,
  type Agent,
  type AgentCategory,
} from './agents';

export type AgentLocale = {
  agents: Agent[];
  categories: AgentCategory[];
};

const PT: AgentLocale = { agents: PT_AGENTS, categories: PT_CATEGORIES };
const EMPTY: AgentLocale = { agents: [], categories: [] };
const cache = new Map<Lang, AgentLocale>([['pt', PT]]);

async function importLocale(lang: Lang): Promise<AgentLocale> {
  const mod =
    lang === 'en'
      ? await import('./agents.en')
      : lang === 'de'
        ? await import('./agents.de')
        : lang === 'fr'
          ? await import('./agents.fr')
          : await import('./agents.es');
  return { agents: mod.AGENTS, categories: mod.CATEGORIES };
}

/**
 * Catálogo de agentes no idioma pedido. Cada idioma vive num chunk próprio
 * (import dinâmico) — só o PT entra no bundle principal.
 *
 * - 1.º carregamento num idioma ainda não carregado → devolve um catálogo vazio
 *   (a página mostra "A carregar…") em vez de piscar o catálogo em português.
 * - Troca de idioma com catálogo já carregado → mantém o anterior até o novo chegar.
 */
export function useAgentLocale(lang: Lang): AgentLocale {
  const [data, setData] = useState<AgentLocale | null>(() => cache.get(lang) ?? null);

  useEffect(() => {
    const hit = cache.get(lang);
    if (hit) {
      setData(hit);
      return;
    }
    let alive = true;
    importLocale(lang)
      .then((loaded) => {
        cache.set(lang, loaded);
        if (alive) setData(loaded);
      })
      .catch(() => {
        if (alive) setData(PT);
      });
    return () => {
      alive = false;
    };
  }, [lang]);

  return data ?? EMPTY;
}

export function getCachedAgentLocale(lang: Lang): AgentLocale | undefined {
  return cache.get(lang);
}
