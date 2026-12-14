import { useEffect, useId, useRef, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { X } from 'lucide-react';

import { cx } from '../../lib/cx';
import { UI_COPY } from '../../copy/uiDictionary';
import { IconButton } from './Button';

interface ModalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  className?: string;
  children: ReactNode;
  footer?: ReactNode;
  actions?: ReactNode;
}

/**
 * Diálogo modal nativo (`<dialog>` + `showModal()`) con cierre tolerante a arrastre de selección.
 */
export function ModalDialog({
  open,
  onOpenChange,
  title,
  subtitle,
  className,
  children,
  footer,
  actions,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const backdropDownRef = useRef(false);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleBackdropPointerDown = (event: PointerEvent<HTMLDialogElement>) => {
    backdropDownRef.current = event.target === event.currentTarget;
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (backdropDownRef.current && event.target === event.currentTarget) onOpenChange(false);
    backdropDownRef.current = false;
  };

  return (
    <dialog
      ref={dialogRef}
      className={cx('cv-dialog', className)}
      aria-labelledby={titleId}
      onClose={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
      onPointerDown={handleBackdropPointerDown}
      onClick={handleBackdropClick}
    >
      <div className="flex flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-5 py-4">
          <div className="min-w-0">
            {subtitle && <p className="text-xs font-semibold text-action">{subtitle}</p>}
            <h2 id={titleId} className="cv-wrap-anywhere text-lg font-semibold text-text-primary">
              {title}
            </h2>
          </div>
          <div className="flex flex-none items-center gap-2">
            {actions}
            <IconButton label={UI_COPY.actions.closeDialog} icon={X} onClick={() => onOpenChange(false)} />
          </div>
        </div>
        <div className="cv-dialog-body">{children}</div>
        {footer && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle px-5 py-3">
            {footer}
          </div>
        )}
      </div>
    </dialog>
  );
}
