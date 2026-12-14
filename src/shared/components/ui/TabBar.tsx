import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { handleRovingKeyDown } from '../../lib/rovingFocus';
import { AppIcon } from './AppIcon';

export interface TabItem<T extends string> {
  id: T;
  label: string;
  icon?: LucideIcon;
  count?: number;
}

interface TabBarProps<T extends string> {
  idPrefix: string;
  label: string;
  tabs: readonly TabItem<T>[];
  value: T;
  onChange: (next: T) => void;
}

export function TabBar<T extends string>({ idPrefix, label, tabs, value, onChange }: TabBarProps<T>) {
  const activeIndex = Math.max(0, tabs.findIndex((tab) => tab.id === value));
  return (
    <div
      role="tablist"
      aria-label={label}
      className="cv-tabs"
      onKeyDown={(event) => handleRovingKeyDown(event, tabs, activeIndex, (tab) => onChange(tab.id))}
    >
      <span className="cv-tab-drop" aria-hidden="true" />
      {tabs.map((tab) => (
        <button
          key={tab.id}
          id={`${idPrefix}-tab-${tab.id}`}
          type="button"
          role="tab"
          aria-selected={tab.id === value}
          aria-controls={`${idPrefix}-panel`}
          tabIndex={tab.id === value ? 0 : -1}
          className="cv-tab"
          onClick={() => onChange(tab.id)}
        >
          {tab.icon && <AppIcon icon={tab.icon} />}
          {tab.label}
          {tab.count !== undefined && <span className="cv-tab-count font-mono tabular">{tab.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function TabPanel<T extends string>({
  idPrefix,
  value,
  children,
}: {
  idPrefix: string;
  value: T;
  children: ReactNode;
}) {
  return (
    <div id={`${idPrefix}-panel`} role="tabpanel" aria-labelledby={`${idPrefix}-tab-${value}`}>
      <div key={value} className="cv-panel-stage space-y-4">
        {children}
      </div>
    </div>
  );
}
