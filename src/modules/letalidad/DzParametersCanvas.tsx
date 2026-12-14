import { useEffect, useRef, useState } from 'react';

import {
  clearCanvasSurface,
  drawAxesLines,
  drawDashedPath,
  prepareHiDpiCanvas,
} from '../../shared/lib/canvasTokens';
import { TabBar, type TabItem } from '../../shared/components/ui/TabBar';

type DzTabKey = 'D' | 'Z' | 'Tref';

interface DzScene {
  id: DzTabKey;
  label: string;
  caption: string;
}

const DZ_SCENES: readonly DzScene[] = [
  {
    id: 'D',
    label: '1 · Valor D (min)',
    caption:
      'Valor D (min) — Celda Datos!$E$6: Tiempo a temperatura constante para reducir el 90% de la población microbiana (1 ciclo log₁₀). Divide el resultado para expresar reducciones logarítmicas (ALeth / SLR).',
  },
  {
    id: 'Z',
    label: '2 · Valor z (°C)',
    caption:
      'Valor z (°C) — Celda Datos!$E$5: Incremento de temperatura requerido para reducir el valor D a la décima parte (multiplicar ×10 la velocidad letal). En calor húmedo estándar z = 10,0 °C; en calor seco z = 20,0 °C.',
  },
  {
    id: 'Tref',
    label: '3 · Referencia Tref (°C)',
    caption:
      'Temperatura de referencia (Tref) — Celda Datos!$E$4: Temperatura patrón a la cual se refiere el valor D (121,1 °C / 250 °F normativo en F₀, o 121,0 °C cuando se declara base redondeada). Fija el punto donde 10^((T − Tref)/z) = 1.',
  },
];

const W = 600;
const H = 235;

function drawXLabelsAndTitles(
  ctx: CanvasRenderingContext2D,
  textPrimary: string,
  left: number,
  plotW: number,
  bottom: number,
  xTicks: readonly string[],
  xTitle: string,
  topTitle: string,
): void {
  ctx.textAlign = 'center';
  xTicks.forEach((lbl, i) => ctx.fillText(lbl, left + (i / (xTicks.length - 1)) * plotW, bottom + 17));
  ctx.fillText(xTitle, left + plotW / 2, H - 7);
  ctx.textAlign = 'left';
  ctx.fillStyle = textPrimary;
  ctx.fillText(topTitle, left, 18);
}

export function DzParametersCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeKey, setActiveKey] = useState<DzTabKey>('D');
  const currentScene = DZ_SCENES.find((s) => s.id === activeKey) ?? DZ_SCENES[0]!;
  const tabs: TabItem<DzTabKey>[] = DZ_SCENES.map((s) => ({ id: s.id, label: s.label }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const setup = prepareHiDpiCanvas(canvas, W, H);
    if (!setup) return;

    const { ctx, dpr, colors } = setup;
    ctx.save();
    clearCanvasSurface(ctx, dpr, W, H, colors.bgSurface);

    const left = 76;
    const right = W - 36;
    const top = 32;
    const bottom = H - 44;
    const plotW = right - left;
    const plotH = bottom - top;

    ctx.strokeStyle = colors.borderSubtle;
    ctx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const gy = top + (g / 4) * plotH;
      ctx.beginPath();
      ctx.moveTo(left, gy);
      ctx.lineTo(right, gy);
      ctx.stroke();
    }

    drawAxesLines(ctx, left, top, right, bottom, colors.borderDefault, 1.5);

    ctx.fillStyle = colors.textSecondary;
    ctx.font = `600 12px ${colors.fontFamily}`;

    const drawYLabels = (labels: readonly string[]) => {
      ctx.textAlign = 'right';
      labels.forEach((lbl, i) => ctx.fillText(lbl, left - 10, top + (i / 4) * plotH + 4));
    };

    if (activeKey === 'D') {
      drawYLabels(['10⁶', '10⁵', '10⁴', '10³', '10²']);
      ctx.textAlign = 'center';
      ctx.fillText('Tiempo a Tref constante (min)', left + plotW / 2, H - 10);
      ctx.textAlign = 'left';
      ctx.fillStyle = colors.textPrimary;
      ctx.fillText('Población sobreviviente (log₁₀)', left, 18);

      ctx.strokeStyle = colors.actionPrimary;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(left, top);
      ctx.lineTo(right - 16, bottom);
      ctx.stroke();

      const x1D = left + (plotW - 16) * 0.25;
      const y1D = top + plotH * 0.25;
      ctx.fillStyle = colors.actionSubtle;
      ctx.fillRect(left, top, x1D - left, bottom - top);
      drawDashedPath(
        ctx,
        [
          [left, y1D],
          [x1D, y1D],
          [x1D, bottom],
        ],
        colors.accentSteel,
      );

      ctx.fillStyle = colors.actionPrimary;
      ctx.font = `700 12px ${colors.fontFamily}`;
      ctx.fillText('1 ciclo log (−90%) = Valor D', x1D + 14, y1D + 4);
    } else if (activeKey === 'Z') {
      drawYLabels(['10 min', '3,2 min', '1,0 min', '0,3 min', '0,1 min']);
      drawXLabelsAndTitles(
        ctx,
        colors.textPrimary,
        left,
        plotW,
        bottom,
        ['111°C', '116°C', '121°C', '126°C', '131°C'],
        'Temperatura (°C)',
        'Valor D (escala log₁₀)',
      );

      ctx.strokeStyle = colors.actionPrimary;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(left, top);
      ctx.lineTo(right, bottom);
      ctx.stroke();

      const xB = left + plotW * 0.5;
      const yB = top + plotH * 0.5;
      drawDashedPath(
        ctx,
        [
          [left, top],
          [xB, top],
          [xB, yB],
        ],
        colors.accentSteel,
      );

      ctx.fillStyle = colors.actionPrimary;
      ctx.font = `700 12px ${colors.fontFamily}`;
      ctx.fillText('+z °C', left + plotW * 0.2, top + 18);
      ctx.fillText('D ÷ 10 (×10 letalidad)', xB + 12, top + plotH * 0.28);
    } else {
      drawYLabels(['4,0', '3,0', '2,0', '1,0', '0,0']);
      drawXLabelsAndTitles(
        ctx,
        colors.textPrimary,
        left,
        plotW,
        bottom,
        ['111°C', '116°C', '121°C', '124°C', '127°C'],
        'Temperatura medida Tᵢ (°C)',
        'Factor térmico 10^((Tᵢ − Tref) / z)',
      );

      ctx.strokeStyle = colors.actionPrimary;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const temp = 111 + (i / 100) * 16;
        const val = Math.pow(10, (temp - 121.1) / 10);
        const cx = left + (i / 100) * plotW;
        const cy = bottom - (Math.min(val, 4) / 4) * plotH;
        if (i === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      }
      ctx.stroke();

      const refX = left + ((121.1 - 111) / 16) * plotW;
      const refY = bottom - (1 / 4) * plotH;
      ctx.fillStyle = colors.actionPrimary;
      ctx.beginPath();
      ctx.arc(refX, refY, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = `700 12px ${colors.fontFamily}`;
      ctx.fillText('Tref = 121,1 °C → Factor = 1,00', left + 16, refY - 10);
    }

    ctx.restore();
  }, [activeKey]);

  return (
    <div className="cv-sim-stage space-y-3">
      <TabBar
        idPrefix="dz-params"
        label="Parámetros de entrada D, z y Tref"
        tabs={tabs}
        value={activeKey}
        onChange={setActiveKey}
      />
      <canvas
        ref={canvasRef}
        className="cv-sim-canvas"
        aria-label="Curvas de comportamiento de los parámetros D, z y Tref"
      />
      <p className="text-sm text-text-secondary">{currentScene.caption}</p>
    </div>
  );
}
