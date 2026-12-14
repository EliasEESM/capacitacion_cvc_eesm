import { useState } from 'react';

import { MetaText } from '../../shared/components/ui/StatusBadge';

type FormulaPartId = 'dhr' | 'ln' | 'avg' | 'exp' | 'kelvin' | 'celsius';

interface FormulaPartDetail {
  id: FormulaPartId;
  chipLabel: string;
  title: string;
  unit: string;
  description: string;
}

const PARTS: readonly FormulaPartDetail[] = [
  {
    id: 'dhr',
    chipLabel: '(ΔH / R)',
    title: 'Numerador ΔH / R (Constante térmica energética)',
    unit: 'Unidad resultante: K (kelvin)',
    description:
      'Divide la energía de activación (ΔH) entre la constante universal de los gases (R). En caracterización general de equipos equivale a 83,144 / 0,0083144 = 10 000 K.',
  },
  {
    id: 'ln',
    chipLabel: '-ln( ... )',
    title: 'Logaritmo natural negativo -ln(...)',
    unit: 'Unidad resultante: Adimensional (1)',
    description:
      'El logaritmo natural (ln) es la función inversa exacta de exp(). Despeja la temperatura equivalente desde el promedio exponencial; el signo negativo cancela el signo del exponente.',
  },
  {
    id: 'avg',
    chipLabel: '(1/n) · Σ',
    title: 'Promedio cinético (1/n) · Σ exp(...)',
    unit: 'Unidad resultante: Adimensional (1)',
    description:
      'Promedia las velocidades relativas de reacción de todas las lecturas (asumiendo intervalos de muestreo constantes Δt). Es el paso donde se integra el efecto acumulado.',
  },
  {
    id: 'exp',
    chipLabel: 'exp( -(ΔH/R) / Tᵢ )',
    title: 'Factor exponencial exp( -(ΔH/R) / Tᵢ )',
    unit: 'Unidad resultante: Adimensional (1)',
    description:
      'Transforma cada lectura en un peso proporcional a la velocidad de reacción química según Arrhenius. Las temperaturas altas reciben un peso exponencialmente mayor.',
  },
  {
    id: 'kelvin',
    chipLabel: 'Tᵢ = °C + 273,15',
    title: 'Conversión a temperatura absoluta (Tᵢ + 273,15)',
    unit: 'Unidad resultante: K (kelvin)',
    description:
      'La ecuación de Arrhenius exige temperatura termodinámica absoluta (cero real en -273,15 °C). Usar °C directamente produciría divisiones entre cero o signos negativos inválidos físicamente.',
  },
  {
    id: 'celsius',
    chipLabel: '- 273,15',
    title: 'Desplazamiento final a Celsius (- 273,15)',
    unit: 'Unidad resultante: °C (escala Celsius)',
    description:
      'Una vez obtenida la TCM en kelvin al dividir (ΔH/R) entre -ln(...), se restan 273,15 para expresar el resultado en grados Celsius operativos.',
  },
];

export function TcmFormulaInspector() {
  const [selectedId, setSelectedId] = useState<FormulaPartId>('dhr');
  const active = PARTS.find((p) => p.id === selectedId) ?? PARTS[0];
  if (!active) return null;

  return (
    <div className="space-y-4">
      <p className="text-sm text-text-secondary">
        Selecciona cualquier segmento de la ecuación para inspeccionar su función matemática y física:
      </p>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Inspector de fórmula TCM">
        {PARTS.map((part) => (
          <button
            key={part.id}
            type="button"
            className="cv-chip-btn font-mono"
            aria-pressed={part.id === selectedId}
            onClick={() => setSelectedId(part.id)}
          >
            {part.chipLabel}
          </button>
        ))}
      </div>

      <div className="cv-soft-callout space-y-2" data-tone="brand">
        <p className="text-base font-semibold text-text-primary">{active.title}</p>
        <MetaText tone="brand" mono>
          {active.unit}
        </MetaText>
        <p className="text-sm text-text-secondary">{active.description}</p>
      </div>
    </div>
  );
}
