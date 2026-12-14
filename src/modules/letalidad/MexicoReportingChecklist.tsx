import { useState } from 'react';

import { SegmentedControl, type SegmentedOption } from '../../shared/components/ui/SegmentedControl';
import { Badge } from '../../shared/components/ui/StatusBadge';

type ReportScope = 'todos' | 'cvc' | 'cofepris';

interface ReportingRequirement {
  id: string;
  scope: 'cvc' | 'cofepris';
  scopeLabel: string;
  element: string;
  normativeRef: string;
  howToReport: string;
}

const SCOPE_OPTIONS: readonly SegmentedOption<ReportScope>[] = [
  { value: 'todos', label: 'Todos los requisitos' },
  { value: 'cvc', label: 'Informe Térmico CVC (17025)' },
  { value: 'cofepris', label: 'Expediente Cliente (COFEPRIS)' },
];

const REQUIREMENTS: readonly ReportingRequirement[] = [
  {
    id: 'rep-01',
    scope: 'cvc',
    scopeLabel: 'Informe CVC',
    element: 'Identificación completa del equipo, ciclo y configuración de carga',
    normativeRef: 'NOM-059 / NOM-241 / NMX-EC-17025',
    howToReport:
      'Razón social, equipo, marca, modelo, número de serie, código interno, nombre/receta del ciclo y patrón de carga (vacío vs carga mínima/máxima).',
  },
  {
    id: 'rep-02',
    scope: 'cvc',
    scopeLabel: 'Informe CVC',
    element: 'Trazabilidad metrológica y verificación pre/post estudio de termopares',
    normativeRef: 'NMX-EC-17025 / ISO 17665',
    howToReport:
      'Certificados de calibración vigentes de patrón y registrador (Kaye Validator / loggers) + verificación de deriva antes y después del estudio.',
  },
  {
    id: 'rep-03',
    scope: 'cvc',
    scopeLabel: 'Informe CVC',
    element: 'Distribución de calor (OQ vacío) vs Penetración de calor (PQ carga) e identificación del punto frío',
    normativeRef: 'NOM-059-SSA1-2015 / PDA TR 1',
    howToReport:
      'Mapa/diagrama de colocación de cada termopar (TP01…TP15), diferenciando sensores de cámara y sensores dentro de producto/envase e identificando explícitamente el punto frío.',
  },
  {
    id: 'rep-04',
    scope: 'cvc',
    scopeLabel: 'Informe CVC',
    element: 'Parámetros matemáticos explícitos (Tref, z, D, umbral de integración y Δt)',
    normativeRef: 'FEUM / USP <1229.1> / Kaye',
    howToReport:
      'Declarar sin constantes ocultas en Informe!C16, G16, K16 (Tref 121,1 o 121,0 °C, z = 10,0 °C o del IB, D del IB o 1,0 min), umbral de inicio de integración y frecuencia Δt.',
  },
  {
    id: 'rep-05',
    scope: 'cvc',
    scopeLabel: 'Informe CVC',
    element: 'F₀ mínimo entregado en el punto frío (min) y ALeth / SLR (red. log) + tabla tiempo a tiempo',
    normativeRef: 'NOM-059 / FEUM / Plantilla CVC',
    howToReport:
      'Reportar el F₀ mínimo por sensor (Datos!C11 en min) junto con ALeth (Datos!C10 / Informe!C14:K14 en red. log) y el anexo minuto a minuto en Informe!A57.',
  },
  {
    id: 'rep-06',
    scope: 'cvc',
    scopeLabel: 'Informe CVC',
    element: 'Estabilidad térmica en meseta (T mín., máx., promedio, ΔT) y correlación presión–vapor saturado',
    normativeRef: 'EN 285 / ISO 17665 / NOM-059',
    howToReport:
      'Temperaturas mínima, máxima y promedio en exposición, gradiente espacial (ΔT), tiempo de meseta, presión promedio y verificación de vapor saturado (sin sobrecalentamiento ni aire atrapado).',
  },
  {
    id: 'rep-07',
    scope: 'cofepris',
    scopeLabel: 'Expediente COFEPRIS',
    element: 'Pruebas previas de calidad de vapor, prueba de fugas y Bowie-Dick',
    normativeRef: 'NOM-059 / EN 285 / ISO 17665',
    howToReport:
      'Evidencia de título de vapor, gases no condensables, sobrecalentamiento, prueba de hermeticidad al vacío y penetración de vapor antes de la calificación con carga.',
  },
  {
    id: 'rep-08',
    scope: 'cofepris',
    scopeLabel: 'Expediente COFEPRIS',
    element: 'Correlación microbiológica: Indicadores Biológicos (Fbio) y certificado de D y z',
    normativeRef: 'NOM-059 / NOM-241 / FEUM',
    howToReport:
      'Resultados negativos post-incubación de Geobacillus stearothermophilus junto a los termopares de punto frío, anexando certificado del lote con población inicial N₀, valor D y valor z.',
  },
  {
    id: 'rep-09',
    scope: 'cofepris',
    scopeLabel: 'Expediente COFEPRIS',
    element: 'Evaluación de biocarga, criterios de aceptación del producto y análisis de desviaciones',
    normativeRef: 'NOM-059 / FEUM / USP <1229.1>',
    howToReport:
      'Justificación de enfoque Overkill (F₀ ≥ 12 min) o Biocarga controlada (F₀ ≥ 8 min), gestión de cualquier desviación y dictamen final de aptitud para liberación.',
  },
  {
    id: 'rep-10',
    scope: 'cofepris',
    scopeLabel: 'Expediente COFEPRIS',
    element: 'Autorización de Liberación Paramétrica (si aplica)',
    normativeRef: 'NOM-059-SSA1-2015 Numeral 3.68',
    howToReport:
      'Exclusiva de esterilización terminal por calor húmedo: requiere expediente validado robusto de F₀ físico y autorización previa expresa de la Secretaría de Salud (COFEPRIS).',
  },
];

export function MexicoReportingChecklist() {
  const [scope, setScope] = useState<ReportScope>('todos');

  const visibleRows = REQUIREMENTS.filter((item) => scope === 'todos' || item.scope === scope);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <strong className="text-sm font-semibold text-text-primary">
          Matriz de Reportabilidad Regulatoria en México
        </strong>
        <SegmentedControl
          value={scope}
          options={SCOPE_OPTIONS}
          onChange={setScope}
          ariaLabel="Filtrar requisitos de reporte en México"
        />
      </div>

      <div className="cv-table-wrap">
        <table className="cv-table">
          <thead>
            <tr>
              <th>Responsable</th>
              <th>Elemento obligatorio</th>
              <th>Marco normativo</th>
              <th>Cómo se documenta / reporta</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr key={row.id}>
                <td>
                  <Badge tone={row.scope === 'cvc' ? 'brand' : 'info'}>{row.scopeLabel}</Badge>
                </td>
                <td className="font-semibold text-text-primary">{row.element}</td>
                <td className="font-mono text-text-secondary">{row.normativeRef}</td>
                <td className="text-text-secondary">{row.howToReport}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
