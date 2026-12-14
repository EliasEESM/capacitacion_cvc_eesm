import { useCallback, useSyncExternalStore } from 'react';

export const FONT_SCALES = ['chico', 'normal', 'grande'] as const;
export type FontScale = (typeof FONT_SCALES)[number];

export const FONT_SCALE_META: Record<FontScale, { short: string; label: string }> = {
  chico: { short: 'A−', label: 'Letra chica' },
  normal: { short: '12 pt', label: 'Letra normal (12 pt)' },
  grande: { short: 'A+', label: 'Letra grande' },
};

const STORAGE_KEY = 'cvcap.font-scale';
const listeners = new Set<() => void>();

function isFontScale(value: string | null | undefined): value is FontScale {
  return FONT_SCALES.some((scale) => scale === value);
}

function readStoredScale(): FontScale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isFontScale(stored) ? stored : 'normal';
  } catch {
    return 'normal';
  }
}

function getScale(): FontScale {
  const current = document.body.dataset.fontScale;
  return isFontScale(current) ? current : 'normal';
}

export function applyFontScale(scale: FontScale): void {
  document.body.dataset.fontScale = scale;
  try {
    window.localStorage.setItem(STORAGE_KEY, scale);
  } catch {
    /* Almacenamiento no disponible: la escala aplica solo a esta sesión. */
  }
  listeners.forEach((listener) => listener());
}

/** Restaura la escala tipográfica antes del primer renderizado. */
export function initFontScale(): void {
  document.body.dataset.fontScale = readStoredScale();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useFontScale(): [FontScale, (scale: FontScale) => void] {
  const scale = useSyncExternalStore<FontScale>(subscribe, getScale, () => 'normal');
  const setScale = useCallback((next: FontScale) => applyFontScale(next), []);
  return [scale, setScale];
}
