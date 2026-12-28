import { useEffect, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Sequência em loop: 0 → length-1, com pausa `rest` ms no último passo antes de recomeçar.
 * Com movimento reduzido ativo, salta logo para o último passo (estado final visível).
 */
export function useCycle(length: number, interval: number, rest: number): number {
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduced) {
      setStep(length - 1);
      return;
    }
    const atEnd = step >= length - 1;
    const id = window.setTimeout(() => setStep(atEnd ? 0 : step + 1), atEnd ? rest : interval);
    return () => window.clearTimeout(id);
  }, [step, length, interval, rest, reduced]);

  return step;
}
