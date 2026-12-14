import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import {
  Activity,
  Flame,
  Home,
  Scale,
  ShieldCheck,
  Thermometer,
  type LucideIcon,
} from 'lucide-react';

export type NavSection = 'inicio' | 'modulos';

export interface TrainingModuleProps {
  title: string;
  icon: LucideIcon;
}

export interface TrainingModuleDescriptor {
  id: string;
  code: string;
  path: string;
  label: string;
  shortLabel: string;
  description: string;
  section: NavSection;
  icon: LucideIcon;
  comingSoon?: boolean;
  component?: LazyExoticComponent<ComponentType<TrainingModuleProps>>;
}

const HomePage = lazy(() =>
  import('../modules/home/HomePage').then((m) => ({ default: m.HomePage })),
);
const TcmPage = lazy(() =>
  import('../modules/tcm/TcmPage').then((m) => ({ default: m.TcmPage })),
);
const PoliticasPage = lazy(() =>
  import('../modules/politicas/PoliticasPage').then((m) => ({ default: m.PoliticasPage })),
);
const LetalidadPage = lazy(() =>
  import('../modules/letalidad/LetalidadPage').then((m) => ({ default: m.LetalidadPage })),
);

export const NAV_SECTION_LABEL: Record<NavSection, string> = {
  inicio: 'Portal',
  modulos: 'Módulos de Formación',
};

export const MODULE_REGISTRY: readonly TrainingModuleDescriptor[] = [
  {
    id: 'home',
    code: 'PORTAL',
    path: '/',
    label: 'Inicio',
    shortLabel: 'Inicio',
    description: 'Catálogo general de formación técnica y organizacional de CVC de Occidente.',
    section: 'inicio',
    icon: Home,
    component: HomePage,
  },
  {
    id: 'tcm',
    code: 'MÓDULO 01',
    path: '/tcm',
    label: 'Temperatura Cinética Media',
    shortLabel: 'TCM / MKT',
    description:
      'Definición técnica, ecuación de Arrhenius, análisis dimensional, cálculo en Excel en una celda y taller práctico.',
    section: 'modulos',
    icon: Thermometer,
    component: TcmPage,
  },
  {
    id: 'politicas',
    code: 'MÓDULO 02',
    path: '/politicas',
    label: 'Políticas y Objetivos CVC 2026',
    shortLabel: 'Políticas 2026',
    description:
      'Política de Calidad, 7 Objetivos Organizacionales y 14 Políticas Complementarias (NMX-EC-17025 / ISO/IEC 17025) con dinámica de 16 escenarios.',
    section: 'modulos',
    icon: ShieldCheck,
    component: PoliticasPage,
  },
  {
    id: 'letalidad',
    code: 'MÓDULO 03',
    path: '/letalidad',
    label: 'Letalidad Acumulada (F₀ y ALeth)',
    shortLabel: 'Letalidad F₀ / ALeth',
    description:
      'Normativa mexicana aplicable a F₀ (NOM-059, NOM-241, FEUM), relación F₀ ↔ ALeth ↔ SLR, integración trapezoidal, reporte en México, plantilla Excel oficial y taller.',
    section: 'modulos',
    icon: Flame,
    component: LetalidadPage,
  },
  {
    id: 'incertidumbre',
    code: 'MÓDULO 04',
    path: '/incertidumbre',
    label: 'Estimación de Incertidumbre',
    shortLabel: 'Incertidumbre',
    description:
      'Presupuesto de incertidumbre Tipo A y Tipo B, inhomogeneidad espacial, inestabilidad temporal, deriva de sensores e incertidumbre expandida (k = 2).',
    section: 'modulos',
    icon: Scale,
    comingSoon: true,
  },
];

export const ACTIVE_MODULES = MODULE_REGISTRY.filter(
  (m): m is TrainingModuleDescriptor & { component: NonNullable<TrainingModuleDescriptor['component']> } =>
    !m.comingSoon && m.component !== undefined,
);

export const HEADER_DEFAULT_SUBTITLE = 'Formación Técnica · Mediciones Especiales';

export function resolveModule(pathname: string): TrainingModuleDescriptor | null {
  return ACTIVE_MODULES.find((mod) => mod.path === pathname) ?? null;
}

export const COMING_SOON_ICON = Activity;
