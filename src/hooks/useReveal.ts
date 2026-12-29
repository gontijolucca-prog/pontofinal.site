import { useEffect } from 'react';

/**
 * Liga o reveal on-scroll a todos os elementos [data-reveal] montados na página.
 * Passa chaves primitivas (ex.: idioma, se os dados já chegaram) para voltar a ligar
 * o observer quando o conteúdo é montado mais tarde.
 */
export function useReveal(...keys: (string | number | boolean)[]) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => {
        el.classList.add('is-in');
        el.setAttribute('data-in', '1');
      });
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // data-in é um atributo que o React não gere — sobrevive a re-renders
            entry.target.setAttribute('data-in', '1');
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    );
    els.forEach((el) => {
      if (!el.classList.contains('is-in')) io.observe(el);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, keys);
}
