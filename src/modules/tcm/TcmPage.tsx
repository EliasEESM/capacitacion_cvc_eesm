import type { TrainingModuleProps } from '../../core/moduleRegistry';
import { MathFormula } from '../../shared/components/training/MathFormula';
import { TrainingModulePage } from '../../shared/components/training/TrainingModulePage';
import {
  TCM_EXERCISES,
  TCM_HERO_TEX,
  TCM_REFERENCE_PARAMS,
  TCM_SECTIONS,
} from './tcmData';

export function TcmPage({ title, icon }: TrainingModuleProps) {
  return (
    <TrainingModulePage
      title={title}
      titleId="tcm-title"
      subtitle="Mean Kinetic Temperature (MKT) · Definición, ecuación de Arrhenius, Excel en 1 celda y taller práctico"
      icon={icon}
      heroTitle="Ecuación general de Temperatura Cinética Media"
      heroFormulas={
        <MathFormula
          tex={TCM_HERO_TEX}
          label="Fórmula matemática de Temperatura Cinética Media"
        />
      }
      referenceHeading="Parámetros estándar de referencia"
      referenceParams={TCM_REFERENCE_PARAMS}
      sections={TCM_SECTIONS}
      workshopIdPrefix="tcm-quiz"
      workshopTitle="Taller con Calculadora Científica"
      workshopDescription="Calcula la TCM de cada estudio de 10 lecturas utilizando una calculadora científica, selecciona tu respuesta y verifica tu procedimiento paso a paso."
      exercises={TCM_EXERCISES}
    />
  );
}
