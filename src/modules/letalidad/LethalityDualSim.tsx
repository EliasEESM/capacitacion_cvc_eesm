import { useState } from 'react';

import { MODULE_STATUS_META, type StatusMeta } from '../../shared/copy/statusDictionary';
import { formatDecimal } from '../../shared/lib/formatDecimal';
import { calculateCycleLethality } from '../../shared/lib/mathLethality';
import { SegmentedControl, type SegmentedOption } from '../../shared/components/ui/SegmentedControl';
import { MetaText, StatusBadge } from '../../shared/components/ui/StatusBadge';

const OFFSETS = [-5.0, -2.5, -0.5, 0.2, 0.8, 1.0, 0.9, 0.5, -1.0, -4.0] as const;

type TrefChoice = '121.1' | '121.0';

const TREF_OPTIONS: readonly SegmentedOption<TrefChoice>[] = [
  { value: '121.1', label: 'Tref = 121,1 °C (250 °F normativo)' },
  { value: '121.0', label: 'Tref = 121,0 °C (base redondeada)' },
];

function classifyF0(f0Minutes: number): StatusMeta {
  if (f0Minutes >= 12) {
    return {
      colorToken: 'success',
      iconName: 'check',
      label: 'Cumple Overkill (≥ 12 min)',
      tooltip: 'Alcanza el criterio estándar de sobreesterilización (FEUM / PDA TR 1)',
    };
  }
  if (f0Minutes >= 8) {
    return {
      colorToken: 'warning',
      iconName: 'warning',
      label: 'Solo Biocarga (8–12 min)',
      tooltip: 'Aceptable únicamente si existe validación de biocarga controlada para termosensibles',
    };
  }
  return {
    colorToken: 'critical',
    iconName: 'critical',
    label: 'Por debajo de 8 min',
    tooltip: 'Insuficiente para esterilización terminal por vapor salvo justificación especial',
  };
}

function SvgHorizontalTicks({
  ticks,
  padL,
  rightX,
  mapY,
  formatTick,
}: {
  ticks: readonly number[];
  padL: number;
  rightX: number;
  mapY: (v: number) => number;
  formatTick: (v: number) => string;
}) {
  return (
    <>
      {ticks.map((tick) => {
        const y = mapY(tick);
        return (
          <g key={tick}>
            <line x1={padL} y1={y} x2={rightX} y2={y} stroke="var(--border-subtle)" />
            <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="12" fill="var(--text-muted)">
              {formatTick(tick)}
            </text>
          </g>
        );
      })}
    </>
  );
}

function SvgSeriesDots({
  values,
  keyPrefix,
  mapX,
  mapY,
  fill,
  labelY,
}: {
  values: readonly number[];
  keyPrefix: string;
  mapX: (idx: number) => number;
  mapY: (v: number) => number;
  fill: string;
  labelY: number;
}) {
  return (
    <>
      {values.map((v, idx) => (
        <g key={`${keyPrefix}-${idx}`}>
          <circle cx={mapX(idx)} cy={mapY(v)} r={3.5} fill={fill} />
          <text x={mapX(idx)} y={labelY} textAnchor="middle" fontSize="12" fill="var(--text-muted)">
            {idx}m
          </text>
        </g>
      ))}
    </>
  );
}

export function LethalityDualSim() {
  const [peakBase, setPeakBase] = useState(121.0);
  const [zVal, setZVal] = useState(10.0);
  const [dVal, setDVal] = useState(1.8);
  const [trefChoice, setTrefChoice] = useState<TrefChoice>('121.1');

  const tref = Number(trefChoice);
  const temps = OFFSETS.map((o) => peakBase + o);
  const result = calculateCycleLethality(temps, {
    trefCelsius: tref,
    zCelsius: zVal,
    dMinutes: dVal,
    dtMinutes: 1.0,
  });

  const f0Badge = classifyF0(result.fEquivalentMinutes);

  const w = 600;
  const h1 = 150;
  const padL = 56;
  const padR = 24;
  const padT = 16;
  const padB = 26;
  const tMin = 112;
  const tMax = 126;

  const x1 = (idx: number) => padL + (idx / (temps.length - 1)) * (w - padL - padR);
  const y1 = (val: number) => padT + ((tMax - val) / (tMax - tMin)) * (h1 - padT - padB);
  const yRef = y1(tref);
  const tPts = temps.map((t, idx) => `${x1(idx).toFixed(1)},${y1(t).toFixed(1)}`).join(' ');

  const h2 = 170;
  const padT2 = 16;
  const padB2 = 28;
  const lMax = Math.max(1.2, Math.ceil(result.maxInstantLethality * 1.25 * 4) / 4);
  const y2 = (val: number) => padT2 + ((lMax - val) / lMax) * (h2 - padT2 - padB2);
  const baseY = y2(0);
  const lPts = result.instantLethality
    .map((v, idx) => `${x1(idx).toFixed(1)},${y2(v).toFixed(1)}`)
    .join(' ');

  return (
    <div className="cv-sim-stage space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <strong className="text-sm font-semibold text-text-primary">
          Simulador Dual en Vivo: Perfil Térmico → F₀ (min) y ALeth / SLR (red. log)
        </strong>
        <SegmentedControl
          value={trefChoice}
          options={TREF_OPTIONS}
          onChange={setTrefChoice}
          ariaLabel="Seleccionar temperatura de referencia Tref"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <label className="space-y-1 text-sm text-text-secondary">
          <span className="flex justify-between">
            <span>Meseta del ciclo:</span>
            <strong className="font-mono text-action">{formatDecimal(peakBase, 1)} °C</strong>
          </span>
          <input
            type="range"
            min={118}
            max={124}
            step={0.2}
            value={peakBase}
            onChange={(e) => setPeakBase(Number(e.target.value))}
            className="cv-range"
          />
        </label>

        <label className="space-y-1 text-sm text-text-secondary">
          <span className="flex justify-between">
            <span>Valor z:</span>
            <strong className="font-mono text-action">{formatDecimal(zVal, 1)} °C</strong>
          </span>
          <input
            type="range"
            min={7}
            max={15}
            step={0.5}
            value={zVal}
            onChange={(e) => setZVal(Number(e.target.value))}
            className="cv-range"
          />
        </label>

        <label className="space-y-1 text-sm text-text-secondary">
          <span className="flex justify-between">
            <span>Valor D (certificado IB):</span>
            <strong className="font-mono text-action">{formatDecimal(dVal, 1)} min</strong>
          </span>
          <input
            type="range"
            min={1.0}
            max={2.5}
            step={0.1}
            value={dVal}
            onChange={(e) => setDVal(Number(e.target.value))}
            className="cv-range"
          />
        </label>
      </div>

      <div className="space-y-2">
        <MetaText>1. Lecturas de temperatura del termopar (°C) respecto a Tref ({formatDecimal(tref, 1)} °C)</MetaText>
        <svg viewBox={`0 0 ${w} ${h1}`} className="cv-sim-svg" role="img" aria-label="Perfil de temperatura del ciclo">
          <title>Perfil de temperatura del ciclo</title>
          <SvgHorizontalTicks
            ticks={[114, 118, 121, 125]}
            padL={padL}
            rightX={w - padR}
            mapY={y1}
            formatTick={(v) => `${v}°C`}
          />
          <line
            x1={padL}
            y1={yRef}
            x2={w - padR}
            y2={yRef}
            stroke="var(--accent-steel)"
            strokeWidth={1.5}
            strokeDasharray="5,4"
          />
          <line x1={padL} y1={padT} x2={padL} y2={h1 - padB} stroke="var(--border-default)" />
          <line x1={padL} y1={h1 - padB} x2={w - padR} y2={h1 - padB} stroke="var(--border-default)" />
          <polyline fill="none" stroke="var(--text-primary)" strokeWidth={2.4} points={tPts} />
          <SvgSeriesDots values={temps} keyPrefix="t" mapX={x1} mapY={y1} fill="var(--text-primary)" labelY={h1 - 7} />
        </svg>
      </div>

      <div className="space-y-2">
        <MetaText tone="brand">2. Letalidad instantánea Lᵢ (min⁻¹) y área trapezoidal acumulada</MetaText>
        <svg viewBox={`0 0 ${w} ${h2}`} className="cv-sim-svg" role="img" aria-label="Integración trapezoidal de letalidad">
          <title>Integración trapezoidal de letalidad</title>
          <SvgHorizontalTicks
            ticks={[0, lMax / 2, lMax]}
            padL={padL}
            rightX={w - padR}
            mapY={y2}
            formatTick={(v) => formatDecimal(v, 2)}
          />
          {result.instantLethality.slice(0, -1).map((val, idx) => {
            const nextVal = result.instantLethality[idx + 1] ?? val;
            const ax = x1(idx).toFixed(1);
            const bx = x1(idx + 1).toFixed(1);
            const ay = y2(val).toFixed(1);
            const by = y2(nextVal).toFixed(1);
            const base = baseY.toFixed(1);
            return (
              <polygon
                key={`trap-${idx}`}
                points={`${ax},${base} ${ax},${ay} ${bx},${by} ${bx},${base}`}
                fill="var(--sim-area-fill)"
                stroke="var(--accent-glacier)"
                strokeWidth={1.2}
              />
            );
          })}
          <line x1={padL} y1={padT2} x2={padL} y2={baseY} stroke="var(--border-default)" />
          <line x1={padL} y1={baseY} x2={w - padR} y2={baseY} stroke="var(--border-default)" />
          <polyline fill="none" stroke="var(--action-primary)" strokeWidth={2.5} points={lPts} />
          <SvgSeriesDots
            values={result.instantLethality}
            keyPrefix="l"
            mapX={x1}
            mapY={y2}
            fill="var(--action-primary)"
            labelY={h2 - 8}
          />
        </svg>
      </div>

      <div className="cv-table-wrap">
        <table className="cv-table">
          <thead>
            <tr>
              <th>F equivalente (F₀ / Datos!C11)</th>
              <th>ALeth / SLR (Datos!C10)</th>
              <th>Pico Lᵢ</th>
              <th>Lectura normativa (FEUM / PDA TR 1)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono text-action">{formatDecimal(result.fEquivalentMinutes)} min</td>
              <td className="font-mono text-text-primary">{formatDecimal(result.alethTotal)} red. log</td>
              <td className="font-mono">{formatDecimal(result.maxInstantLethality, 4)} min⁻¹</td>
              <td>
                <StatusBadge meta={zVal === 10 && trefChoice === '121.1' ? f0Badge : MODULE_STATUS_META.live} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
