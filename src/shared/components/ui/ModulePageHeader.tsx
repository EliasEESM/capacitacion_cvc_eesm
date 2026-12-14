import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { AppIcon } from './AppIcon';

export interface ModulePageHeaderProps {
  title: string;
  titleId: string;
  subtitle?: string;
  icon?: LucideIcon;
  actions?: ReactNode;
}

export function ModulePageHeader({ title, titleId, subtitle, icon, actions }: ModulePageHeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="min-w-0 space-y-1">
        <div className="flex items-center gap-3">
          {icon && <AppIcon icon={icon} size={24} className="text-text-secondary" />}
          <h1 id={titleId} className="text-2xl font-bold text-text-primary">
            {title}
          </h1>
        </div>
        {subtitle && <p className="text-sm text-text-secondary">{subtitle}</p>}
      </div>
      {actions && (
        <div className="cv-btn-group-drop flex flex-wrap items-center gap-2">
          <span className="cv-btn-drop" aria-hidden="true" />
          {actions}
        </div>
      )}
    </header>
  );
}
