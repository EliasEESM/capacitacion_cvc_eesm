import { useState } from 'react';

import { formatDecimal } from '../../shared/lib/formatDecimal';
import { calculateTcm } from '../../shared/lib/mathTcm';
import { MetaText } from '../../shared/components/ui/StatusBadge';

const BASE_READINGS = [20, 20.5, 21, 21, 21.5, 21.5, 21, 20.5, 20] as const;
const WIDTH = 560;
const HEIGHT = 200;
const PAD_L = 44;
const PAD_R = 20;
const PAD_T = 18;
const PAD_B = 28;
const MIN_T = 15;
const MAX_T = 55;

export function TcmComparisonSim() {
  const [spike, setSpike] = useState(35);

  const data = [...BASE_READINGS.slice(0, 5), spike, ...BASE_READINGS.slice(5)];
  const result = calculateTcm(data, 10000);

  const mapX = (idx: number) => PAD_L + (idx / (data.length - 1)) * (WIDTH - PAD_L - PAD_R);
  const mapY = (t: number) => PAD_T + ((MAX_T - t) / (MAX_T - MIN_T)) * (HEIGHT - PAD_T - PAD_B);

  const points = data.map((t, idx) => `${mapX(idx).toFixed(1)},${mapY(t).toFixed(1)}`).join(' ');
  const yMean = mapY(result.meanCelsius);
  const yMkt = mapY(result.tcmCelsius);

  return (
    <div className="cv-sim-stage space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong className="text-sm font-semibold text-text-primary">
          Simulador interactivo: Impacto de una excursión térmica
        </strong>
        <label className="text-sm text-text-secondary" htmlFor="tcm-spike-slider">
          Pico de temperatura:{' '}
          <strong className="font-mono text-action">{formatDecimal(spike)} °C</strong>
        </label>
      </div>

      <input
        id="tcm-spike-slider"
        type="range"
        min={21}
        max={50}
        step={0.5}
        value={spike}
        onChange={(e) => setSpike(Number(e.target.value))}
        className="cv-range"
      />

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="cv-sim-svg"
        role="img"
        aria-label="Gráfica comparativa entre promedio aritmético y Temperatura Cinética Media"
      >
        <title>Comparación Promedio Aritmético vs TCM</title>
        <line
          x1={PAD_L}
          y1={PAD_T}
          x2={PAD_L}
          y2={HEIGHT - PAD_B}
          stroke="var(--border-default)"
        />
        <line
          x1={PAD_L}
          y1={HEIGHT - PAD_B}
          x2={WIDTH - PAD_R}
          y2={HEIGHT - PAD_B}
          stroke="var(--border-default)"
        />

        {[50, 35, 20].map((tick) => (
          <text
            key={tick}
            x={8}
            y={mapY(tick) + 4}
            fontSize="12"
            fill="var(--text-muted)"
          >
            {tick}°C
          </text>
        ))}

        <line
          x1={PAD_L}
          y1={yMean}
          x2={WIDTH - PAD_R}
          y2={yMean}
          stroke="var(--accent-steel)"
          strokeWidth={2}
          strokeDasharray="6,4"
        />
        <text
          x={WIDTH - 150}
          y={yMean + 16}
          fontSize="12"
          fontWeight={600}
          fill="var(--accent-steel)"
        >
          Promedio: {formatDecimal(result.meanCelsius)} °C
        </text>

        <line
          x1={PAD_L}
          y1={yMkt}
          x2={WIDTH - PAD_R}
          y2={yMkt}
          stroke="var(--action-primary)"
          strokeWidth={2.5}
        />
        <text
          x={WIDTH - 135}
          y={yMkt - 7}
          fontSize="12"
          fontWeight={700}
          fill="var(--action-primary)"
        >
          TCM: {formatDecimal(result.tcmCelsius)} °C
        </text>

        <polyline fill="none" stroke="var(--accent-glacier)" strokeWidth={2.5} points={points} />
        {data.map((t, idx) => (
          <circle
            key={`pt-${idx}`}
            cx={mapX(idx)}
            cy={mapY(t)}
            r={idx === 5 ? 6 : 3.5}
            fill={idx === 5 ? 'var(--action-primary-active)' : 'var(--action-primary)'}
          />
        ))}
      </svg>

      <div className="cv-table-wrap">
        <table className="cv-table">
          <thead>
            <tr>
              <th>Promedio aritmético</th>
              <th>TCM (ΔH/R = 10 000 K)</th>
              <th>Diferencia (TCM − Promedio)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono text-text-primary">{formatDecimal(result.meanCelsius)} °C</td>
              <td className="font-mono text-action">{formatDecimal(result.tcmCelsius)} °C</td>
              <td className="font-mono text-status-success">
                +{formatDecimal(result.differenceCelsius)} °C
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <MetaText>
        Observa cómo al subir el pico puntual, la TCM crece más rápido que el promedio aritmético por el peso exponencial de Arrhenius.
      </MetaText>
    </div>
  );
}
