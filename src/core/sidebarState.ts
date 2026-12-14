import { useSyncExternalStore } from 'react';

const SIDEBAR_STORAGE_KEY = 'cvcap.sidebarCollapsed';
const listeners = new Set<() => void>();

function readStoredCollapsed(): boolean {
  try {
    return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function emit(): void {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === SIDEBAR_STORAGE_KEY) {
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

/** Escribe el estado colapsado del menú lateral y notifica a los suscriptores. */
export function setSidebarCollapsed(collapsed: boolean): void {
  try {
    window.localStorage.setItem(SIDEBAR_STORAGE_KEY, collapsed ? '1' : '0');
  } catch {
    /* Almacenamiento bloqueado: el estado permanece en memoria. */
  }
  emit();
}

/** Alterna entre menú lateral expandido y rail minimizado. */
export function toggleSidebarCollapsed(): void {
  setSidebarCollapsed(!readStoredCollapsed());
}

/** Hook reactivo sincronizado con `localStorage`. */
export function useSidebarCollapsed(): boolean {
  return useSyncExternalStore(subscribe, readStoredCollapsed, () => false);
}
