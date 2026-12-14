import { Download } from 'lucide-react';

import type { TrainingModuleProps } from '../../core/moduleRegistry';
import { MathFormula } from '../../shared/components/training/MathFormula';
import { TrainingModulePage } from '../../shared/components/training/TrainingModulePage';
import { UI_COPY } from '../../shared/copy/uiDictionary';
import {
  LETALIDAD_EXERCISES,
  LETALIDAD_HERO_TEX,
  LETALIDAD_REFERENCE_PARAMS,
  LETALIDAD_SECTIONS,
} from './letalidadData';

export function LetalidadPage({ title, icon }: TrainingModuleProps) {
  return (
    <TrainingModulePage
      title={title}
      titleId="letalidad-title"
      subtitle="Normativa mexicana aplicable a F₀ (NOM-059, NOM-241, FEUM), relación F₀ ↔ ALeth ↔ SLR, integración trapezoidal Kaye Validator y Plantilla_ALeth.xlsx"
      icon={icon}
      extraActions={
        <a
          href="./plantillas/Plantilla_ALeth.xlsx"
          download="Plantilla_ALeth.xlsx"
          className="cv-btn"
          data-variant="secondary"
        >
          <Download size={16} aria-hidden="true" />
          <span>{UI_COPY.actions.downloadTemplate}</span>
        </a>
      }
      workshopButtonLabel="Taller (4 casos)"
      heroTitle="Puente matemático F₀ (min) ↔ ALeth / SLR (red. log) e integración trapezoidal"
      heroFormulas={
        <>
          <MathFormula
            tex={LETALIDAD_HERO_TEX.f0}
            label="Relación entre F0 y Letalidad Acumulada ALeth"
          />
          <MathFormula
            tex={LETALIDAD_HERO_TEX.instant}
            label="Letalidad instantánea y área trapezoidal"
          />
        </>
      }
      referenceHeading="Resumen operativo y normativo"
      referenceParams={LETALIDAD_REFERENCE_PARAMS}
      sections={LETALIDAD_SECTIONS}
      workshopIdPrefix="let-quiz"
      workshopTitle="Taller Manual con Calculadora Científica (4 Casos de Estudio)"
      workshopDescription="Resuelve cada estudio de 10 lecturas manualmente con tu calculadora científica: calcula cada letalidad instantánea Lᵢ, forma los 9 trapecios ((B + b)/2) · Δt y verifica el dictamen normativo."
      exercises={LETALIDAD_EXERCISES}
    />
  );
}
