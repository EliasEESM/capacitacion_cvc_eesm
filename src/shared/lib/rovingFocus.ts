import type { KeyboardEvent } from 'react';

const STEP: Partial<Record<string, number>> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

/**
 * Índice destino de la navegación por teclado WAI-ARIA en grupos (pestañas, segmentos).
 */
export function nextRovingIndex(current: number, key: string, length: number): number | null {
  if (length <= 0) return null;
  if (key === 'Home') return 0;
  if (key === 'End') return length - 1;
  const step = STEP[key];
  if (step === undefined) return null;
  return (current + step + length) % length;
}

export function handleRovingKeyDown<T>(
  event: KeyboardEvent<HTMLElement>,
  items: readonly T[],
  currentIndex: number,
  activate: (item: T) => void,
): void {
  const next = nextRovingIndex(currentIndex, event.key, items.length);
  if (next === null) return;
  event.preventDefault();
  const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('button');
  buttons[next]?.focus();
  activate(items[next] as T);
}
