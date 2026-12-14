import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from 'react';

const listeners = new Set<() => void>();

function normalizePath(raw: string): string {
  const cleaned = raw.replace(/^#/, '').trim();
  if (!cleaned || cleaned === '/') return '/';
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

function readHashPath(): string {
  if (typeof window === 'undefined') return '/';
  return normalizePath(window.location.hash);
}

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onHashChange = () => listener();
  window.addEventListener('hashchange', onHashChange);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('hashchange', onHashChange);
  };
}

/** Navega usando hash routing (`#/...`) seguro ante recarga `F5` en GitHub Pages. */
export function navigate(to: string): void {
  const target = normalizePath(to);
  if (readHashPath() === target) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = target === '/' ? '#/' : `#${target}`;
  notifyListeners();
  window.scrollTo({ top: 0 });
}

export function usePathname(): string {
  return useSyncExternalStore(subscribe, readHashPath, () => '/');
}

export interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

export function AppLink({ to, onClick, ...rest }: AppLinkProps) {
  const target = normalizePath(to);
  const href = target === '/' ? '#/' : `#${target}`;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    navigate(target);
  };

  return <a href={href} onClick={handleClick} {...rest} />;
}
