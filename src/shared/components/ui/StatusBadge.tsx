import type { ReactNode } from 'react';

import { STATUS_ICONS, type StatusMeta, type StatusTone } from '../../copy/statusDictionary';
import { AppIcon } from './AppIcon';

interface BadgeProps {
  tone?: StatusTone;
  title?: string;
  children: ReactNode;
}

export function Badge({ tone = 'neutral', title, children }: BadgeProps) {
  return (
    <span className="cv-badge" data-tone={tone} title={title}>
      {children}
    </span>
  );
}

export function StatusBadge({ meta }: { meta: StatusMeta }) {
  return (
    <Badge tone={meta.colorToken} title={meta.tooltip}>
      <AppIcon icon={STATUS_ICONS[meta.iconName]} size={14} />
      {meta.label}
    </Badge>
  );
}

interface MetaTextProps {
  tone?: StatusTone;
  mono?: boolean;
  title?: string;
  children: ReactNode;
}

export function MetaText({ tone, mono = false, title, children }: MetaTextProps) {
  return (
    <span className={mono ? 'cv-meta font-mono tabular' : 'cv-meta'} data-tone={tone} title={title}>
      {children}
    </span>
  );
}

export function StatusText({ meta, children }: { meta: StatusMeta; children?: ReactNode }) {
  return (
    <MetaText tone={meta.colorToken} title={meta.tooltip}>
      <AppIcon icon={STATUS_ICONS[meta.iconName]} size={14} />
      {children ?? meta.label}
    </MetaText>
  );
}
