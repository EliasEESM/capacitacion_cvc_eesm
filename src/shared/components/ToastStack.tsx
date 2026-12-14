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
import { X } from 'lucide-react';

import { SEVERITY_META, STATUS_ICONS, type Severity } from '../copy/statusDictionary';
import { AppIcon } from './ui/AppIcon';
import { IconButton } from './ui/Button';

export interface ToastInput {
  title: string;
  body?: string;
  severity: Severity;
}

interface ToastItem extends ToastInput {
  id: number;
}

interface ToastContextValue {
  toasts: readonly ToastItem[];
  notify: (toast: ToastInput) => void;
  dismiss: (id: number) => void;
}

const AUTO_DISMISS_MS = 4500;
const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);
  const timers = useRef(new Map<number, number>());

  const dismiss = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer !== undefined) window.clearTimeout(timer);
    timers.current.delete(id);
    setToasts((current) => current.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (toast: ToastInput) => {
      const id = nextId.current++;
      setToasts((current) => [...current, { ...toast, id }]);
      timers.current.set(id, window.setTimeout(() => dismiss(id), AUTO_DISMISS_MS));
    },
    [dismiss],
  );

  useEffect(() => {
    const active = timers.current;
    return () => {
      active.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const value = useMemo(() => ({ toasts, notify, dismiss }), [toasts, notify, dismiss]);
  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast(): Pick<ToastContextValue, 'notify'> {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast requiere <ToastProvider>');
  return { notify: ctx.notify };
}

export function ToastStack() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('ToastStack requiere <ToastProvider>');
  const { toasts, dismiss } = ctx;

  if (toasts.length === 0) return null;

  return (
    <section role="region" aria-label="Avisos" aria-live="polite" className="cv-toast-stack">
      <div className="flex flex-col items-end gap-2">
        {toasts.map((toast) => {
          const meta = SEVERITY_META[toast.severity];
          return (
            <div key={toast.id} className="cv-toast" data-tone={meta.colorToken}>
              <span className="cv-tone-icon" title={meta.tooltip}>
                <AppIcon icon={STATUS_ICONS[meta.iconName]} size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-text-primary">{toast.title}</p>
                {toast.body && <p className="text-sm text-text-secondary">{toast.body}</p>}
              </div>
              <IconButton label="Cerrar aviso" icon={X} onClick={() => dismiss(toast.id)} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
