import { ArrowRight, GraduationCap } from 'lucide-react';

import { MODULE_REGISTRY, type TrainingModuleProps } from '../../core/moduleRegistry';
import { AppLink } from '../../core/router';
import { MODULE_STATUS_META } from '../../shared/copy/statusDictionary';
import { UI_COPY } from '../../shared/copy/uiDictionary';
import { AppIcon } from '../../shared/components/ui/AppIcon';
import { Card } from '../../shared/components/ui/Card';
import { ModulePageHeader } from '../../shared/components/ui/ModulePageHeader';
import { MetaText, StatusBadge } from '../../shared/components/ui/StatusBadge';

export function HomePage(_props: TrainingModuleProps) {
  const catalogModules = MODULE_REGISTRY.filter((mod) => mod.id !== 'home');

  return (
    <div className="space-y-8">
      <ModulePageHeader
        title="Formación Técnica · Mediciones Especiales"
        titleId="home-title"
        subtitle="Portal de capacitación técnica y organizacional de CVC de Occidente: fundamento físico, rigor normativo mexicano, desarrollo en Excel y verificación práctica."
        icon={GraduationCap}
      />

      <Card className="cv-soft-callout space-y-2 p-5" data-tone="brand">
        <p className="text-sm font-semibold text-text-primary">
          Programa de Formación Continua · {UI_COPY.brand.company}
        </p>
        <p className="text-sm text-text-secondary">
          Selecciona cualquier módulo disponible en el catálogo o en el menú lateral para estudiar
          las fichas interactivas, explorar simuladores en vivo y resolver los talleres prácticos.
        </p>
      </Card>

      <section aria-labelledby="catalog-heading" className="space-y-4">
        <h2 id="catalog-heading" className="text-xl font-bold text-text-primary">
          Módulos del Plan de Formación
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {catalogModules.map((mod) => {
            if (mod.comingSoon) {
              return (
                <article
                  key={mod.id}
                  className="cv-study-card"
                  data-disabled="true"
                  aria-disabled="true"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <MetaText mono>{mod.code}</MetaText>
                      <StatusBadge meta={MODULE_STATUS_META.comingSoon} />
                    </div>
                    <div className="flex items-center gap-2">
                      <AppIcon icon={mod.icon} size={20} className="text-text-muted" />
                      <h3 className="text-lg font-semibold text-text-primary">{mod.label}</h3>
                    </div>
                    <p className="text-sm text-text-secondary">{mod.description}</p>
                  </div>
                  <div className="border-t border-border-subtle pt-3 text-sm text-text-muted">
                    En desarrollo · Próximamente disponible
                  </div>
                </article>
              );
            }

            return (
              <AppLink key={mod.id} to={mod.path} className="cv-study-card">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <MetaText tone="brand" mono>
                      {mod.code}
                    </MetaText>
                    <StatusBadge meta={MODULE_STATUS_META.live} />
                  </div>
                  <div className="flex items-center gap-2">
                    <AppIcon icon={mod.icon} size={20} className="text-action" />
                    <h3 className="text-lg font-semibold text-text-primary">{mod.label}</h3>
                  </div>
                  <p className="text-sm text-text-secondary">{mod.description}</p>
                </div>
                <div className="flex items-center justify-between border-t border-border-subtle pt-3 text-sm font-semibold text-action">
                  <span>Ingresar al módulo de capacitación</span>
                  <AppIcon icon={ArrowRight} size={16} />
                </div>
              </AppLink>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-border-subtle pt-4 text-xs text-text-muted">
        <p>{UI_COPY.compliance.privacySummary}</p>
      </footer>
    </div>
  );
}
