import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Info,
  Sparkles,
  XCircle,
  type LucideIcon,
} from 'lucide-react';

export type StatusTone =
  | 'neutral'
  | 'brand'
  | 'info'
  | 'success'
  | 'warning'
  | 'caution'
  | 'critical'
  | 'quote';

export type StatusIconName = 'check' | 'info' | 'warning' | 'critical' | 'clock' | 'brand';

export interface StatusMeta {
  colorToken: StatusTone;
  iconName: StatusIconName;
  label: string;
  tooltip: string;
}

export const STATUS_ICONS: Record<StatusIconName, LucideIcon> = {
  check: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  critical: XCircle,
  clock: Clock,
  brand: Sparkles,
};

export type Severity = 'INFO' | 'WARNING' | 'CRITICAL' | 'SUCCESS';

export const SEVERITY_META: Record<Severity, StatusMeta> = {
  INFO: {
    colorToken: 'info',
    iconName: 'info',
    label: 'Información',
    tooltip: 'Aviso informativo',
  },
  SUCCESS: {
    colorToken: 'success',
    iconName: 'check',
    label: 'Correcto',
    tooltip: 'Operación o resultado validado',
  },
  WARNING: {
    colorToken: 'warning',
    iconName: 'warning',
    label: 'Atención',
    tooltip: 'Requiere revisión técnica',
  },
  CRITICAL: {
    colorToken: 'critical',
    iconName: 'critical',
    label: 'Error',
    tooltip: 'Requiere corrección antes de continuar',
  },
};

export const MODULE_STATUS_META = {
  live: {
    colorToken: 'success',
    iconName: 'check',
    label: 'Disponible',
    tooltip: 'Módulo activo listo para estudio y práctica',
  },
  comingSoon: {
    colorToken: 'neutral',
    iconName: 'clock',
    label: 'Próximamente',
    tooltip: 'Módulo en preparación dentro del plan de formación',
  },
} as const satisfies Record<string, StatusMeta>;
