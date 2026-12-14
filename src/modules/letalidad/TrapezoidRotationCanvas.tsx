import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

import {
  clearCanvasSurface,
  drawAxesLines,
  prefersReducedMotion,
  prepareHiDpiCanvas,
} from '../../shared/lib/canvasTokens';
import { formatDecimal } from '../../shared/lib/formatDecimal';
import { Button } from '../../shared/components/ui/Button';
import { TabBar, type TabItem } from '../../shared/components/ui/TabBar';

type StageKey = 'graph' | 'rotate' | 'anatomy' | 'sum';

interface TrapStage {
  id: StageKey;
  label: string;
  duration: number;
  caption: string;
}

const STAGES: readonly TrapStage[] = [
  {
    id: 'graph',
    label: '1 · Gráfico original',
    duration: 5500,
    caption:
      'Etapa 1/4 · Dos lecturas en la gráfica: el eje horizontal (X) es el tiempo y el vertical (Y) es la letalidad instantánea (L). Entre Lᵢ₋₁ = 0,4888 y Lᵢ = 0,7748 se forma un trapecio acostado sobre el eje del tiempo.',
  },
  {
    id: 'rotate',
    label: '2 · Giro lento 90°',
    duration: 6500,
    caption:
      'Etapa 2/4 · Girando 90° en sentido horario: aparece el trapecio geométrico clásico; las dos letalidades verticales pasan a ser las bases horizontales (B, b) y el tiempo Δt queda como la altura (h).',
  },
  {
    id: 'anatomy',
    label: '3 · Bases y altura',
    duration: 6500,
    caption:
      'Etapa 3/4 · Partes del trapecio: Base mayor (B) = 0,7748, Base menor (b) = 0,4888, Altura (h) = Δt = 1,0 min. Área = ((0,7748 + 0,4888) ÷ 2) × 1,0 = 0,6318.',
  },
  {
    id: 'sum',
    label: '4 · Suma = ALeth',
    duration: 7500,
    caption:
      'Etapa 4/4 · Sumando cada trapecio: 0,3910 + 0,6318 + 0,7554 + 0,5724 = 2,3506 (ALeth acumulado o F₀ si D = 1 min).',
  },
];

const W = 620;
const H = 285;
const L5 = [0.2931, 0.4888, 0.7748, 0.7361, 0.4087] as const;
const AREAS = [0.391, 0.6318, 0.7554, 0.5724] as const;

function easeInOutCubic(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function TrapezoidRotationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stageIdx, setStageIdx] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());

  const stageTabs: TabItem<StageKey>[] = STAGES.map((s) => ({ id: s.id, label: s.label }));
  const currentStage = STAGES[stageIdx] ?? STAGES[0]!;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const setup = prepareHiDpiCanvas(canvas, W, H);
    if (!setup) return undefined;

    const { ctx, dpr, colors } = setup;
    const stageStart = performance.now();
    let frameId = 0;

    const drawLocalTrapezoid = (dtW: number, bH: number, BH: number) => {
      const halfW = dtW / 2;
      const baseLineY = BH / 2;
      ctx.beginPath();
      ctx.moveTo(-halfW, baseLineY);
      ctx.lineTo(-halfW, baseLineY - bH);
      ctx.lineTo(halfW, baseLineY - BH);
      ctx.lineTo(halfW, baseLineY);
      ctx.closePath();
      ctx.fillStyle = colors.actionSubtle;
      ctx.fill();
      ctx.strokeStyle = colors.actionPrimary;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      ctx.fillStyle = colors.textPrimary;
      ctx.beginPath();
      ctx.arc(-halfW, baseLineY - bH, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = colors.actionPrimary;
      ctx.beginPath();
      ctx.arc(halfW, baseLineY - BH, 5.5, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawLeader = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      label: string,
      sublabel: string,
      align: 'left' | 'right',
      color: string,
    ) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x1, y1, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.textAlign = align;
      ctx.font = `700 12px ${colors.fontFamily}`;
      ctx.fillText(label, align === 'left' ? x2 + 6 : x2 - 6, y2 + 3);
      ctx.font = `600 12px ${colors.fontFamily}`;
      ctx.fillStyle = colors.textSecondary;
      ctx.fillText(sublabel, align === 'left' ? x2 + 6 : x2 - 6, y2 + 18);
    };

    const draw = (now: number) => {
      const elapsed = now - stageStart;
      const t = playing ? Math.min(elapsed / currentStage.duration, 1) : 1;

      ctx.save();
      clearCanvasSurface(ctx, dpr, W, H, colors.bgSurface);

      const dtW = 104;
      const bH = 112;
      const BH = 178;

      if (currentStage.id === 'graph') {
        const ox = 115;
        const oy = 232;
        drawAxesLines(ctx, ox, 28, 540, oy, colors.borderDefault, 1.6);

        ctx.fillStyle = colors.textSecondary;
        ctx.font = `700 12px ${colors.fontFamily}`;
        ctx.textAlign = 'left';
        ctx.fillText('Eje Y: Letalidad instantánea (L)', ox + 8, 24);
        ctx.textAlign = 'right';
        ctx.fillText('Eje X: Tiempo (min)', 540, oy + 28);

        const cx = 305;
        const cy = oy - BH / 2;
        ctx.save();
        ctx.translate(cx, cy);
        drawLocalTrapezoid(dtW, bH, BH);
        ctx.restore();

        drawLeader(cx - dtW / 2, oy - bH, 198, oy - bH - 22, 'L anterior (tᵢ₋₁)', '0,4888 min⁻¹', 'right', colors.textPrimary);
        drawLeader(cx + dtW / 2, oy - BH, 405, oy - BH - 2, 'L actual (tᵢ)', '0,7748 min⁻¹', 'left', colors.actionPrimary);

        ctx.strokeStyle = colors.actionPrimary;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx - dtW / 2, oy + 12);
        ctx.lineTo(cx + dtW / 2, oy + 12);
        ctx.stroke();
        ctx.fillStyle = colors.actionPrimary;
        ctx.textAlign = 'center';
        ctx.font = `700 12px ${colors.fontFamily}`;
        ctx.fillText('Δt = 1,0 min', cx, oy + 28);
      } else if (currentStage.id === 'rotate') {
        const rotPhase = Math.max(0, Math.min(1, (t - 0.12) / 0.68));
        const angleRad = easeInOutCubic(rotPhase) * (Math.PI / 2);
        const angleDeg = Math.round((angleRad * 180) / Math.PI);

        ctx.fillStyle = colors.actionPrimary;
        ctx.font = `700 13px ${colors.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.fillText(`Ángulo de giro: ${angleDeg}° (0° gráfico original → 90° trapecio clásico)`, W / 2, 26);

        ctx.strokeStyle = colors.borderSubtle;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(W / 2, 152, 98, -Math.PI / 2, 0);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.save();
        ctx.translate(W / 2, 152);
        ctx.rotate(angleRad);
        drawLocalTrapezoid(dtW, bH, BH);
        ctx.restore();

        ctx.fillStyle = colors.textSecondary;
        ctx.font = `600 12px ${colors.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.fillText(
          angleDeg < 45
            ? 'Orientación del gráfico (tiempo horizontal, letalidades verticales)'
            : 'Orientación geométrica clásica (bases horizontales B y b, altura vertical h = Δt)',
          W / 2,
          H - 14,
        );
      } else if (currentStage.id === 'anatomy') {
        const cx = 310;
        const cy = 148;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.PI / 2);
        drawLocalTrapezoid(dtW, bH, BH);
        ctx.restore();

        const topY = cy - dtW / 2;
        const botY = cy + dtW / 2;
        const leftX = cx - BH / 2;

        drawLeader(leftX + bH / 2, topY, leftX + bH / 2 + 52, topY - 34, 'Base menor (b) = L anterior', '0,4888 min⁻¹ (tᵢ₋₁)', 'left', colors.textPrimary);
        drawLeader(cx, botY, cx + 44, botY + 34, 'Base mayor (B) = L actual', '0,7748 min⁻¹ (tᵢ)', 'left', colors.actionPrimary);

        ctx.strokeStyle = colors.actionPrimary;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(leftX - 18, topY);
        ctx.lineTo(leftX - 18, botY);
        ctx.moveTo(leftX - 24, topY);
        ctx.lineTo(leftX - 12, topY);
        ctx.moveTo(leftX - 24, botY);
        ctx.lineTo(leftX - 12, botY);
        ctx.stroke();

        ctx.textAlign = 'right';
        ctx.fillStyle = colors.actionPrimary;
        ctx.font = `700 12px ${colors.fontFamily}`;
        ctx.fillText('Altura (h) = Δt', leftX - 28, cy - 2);
        ctx.font = `600 12px ${colors.fontFamily}`;
        ctx.fillStyle = colors.textSecondary;
        ctx.fillText('1,0 min', leftX - 28, cy + 14);

        ctx.textAlign = 'center';
        ctx.fillStyle = colors.textPrimary;
        ctx.font = `700 12px ${colors.fontFamily}`;
        ctx.fillText('Área = 0,6318', leftX + bH * 0.62, cy + 4);
      } else {
        const visibleCount = Math.min(4, Math.floor(t * 4.8) + 1);
        const left = 68;
        const right = W - 36;
        const top = 46;
        const bottom = H - 56;
        const mapX = (i: number) => left + (i / 4) * (right - left);
        const mapY = (v: number) => bottom - (v / 0.95) * (bottom - top);

        drawAxesLines(ctx, left, top, right, bottom, colors.borderDefault, 1.4);

        ctx.fillStyle = colors.textMuted;
        ctx.font = `600 12px ${colors.fontFamily}`;
        ctx.textAlign = 'right';
        ctx.fillText('0,95', left - 8, top + 4);
        ctx.fillText('0,00', left - 8, bottom + 4);

        let runningSum = 0;
        for (let i = 0; i < visibleCount; i++) {
          const area = AREAS[i] ?? 0;
          const lPrev = L5[i] ?? 0;
          const lCurr = L5[i + 1] ?? 0;
          runningSum += area;
          const xA = mapX(i);
          const xB = mapX(i + 1);
          const yA = mapY(lPrev);
          const yB = mapY(lCurr);

          ctx.beginPath();
          ctx.moveTo(xA, bottom);
          ctx.lineTo(xA, yA);
          ctx.lineTo(xB, yB);
          ctx.lineTo(xB, bottom);
          ctx.closePath();
          ctx.fillStyle = i === visibleCount - 1 ? colors.accentSteelSubtle : colors.actionSubtle;
          ctx.fill();
          ctx.strokeStyle = colors.actionPrimary;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          ctx.fillStyle = colors.textPrimary;
          ctx.font = `700 12px ${colors.fontFamily}`;
          ctx.textAlign = 'center';
          ctx.fillText(`+${formatDecimal(area, 4)}`, (xA + xB) / 2, bottom - 18);
        }

        for (let i = 0; i < L5.length; i++) {
          const lVal = L5[i] ?? 0;
          ctx.fillStyle = colors.actionPrimary;
          ctx.beginPath();
          ctx.arc(mapX(i), mapY(lVal), 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = colors.textSecondary;
          ctx.font = `600 12px ${colors.fontFamily}`;
          ctx.textAlign = 'center';
          ctx.fillText(`min ${i}`, mapX(i), bottom + 18);
        }

        ctx.fillStyle = colors.actionPrimary;
        ctx.font = `700 13px ${colors.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.fillText(
          `ALeth acumulado (${visibleCount}/4 trapecios) = ${formatDecimal(runningSum, 4)} red. log`,
          W / 2,
          26,
        );
      }

      ctx.restore();

      if (playing) {
        if (elapsed >= currentStage.duration) {
          setStageIdx((prev) => (prev + 1) % STAGES.length);
          return;
        }
        frameId = window.requestAnimationFrame(draw);
      }
    };

    if (playing) {
      frameId = window.requestAnimationFrame(draw);
    } else {
      draw(stageStart + currentStage.duration);
    }

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [stageIdx, playing, currentStage]);

  return (
    <div className="cv-sim-stage space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong className="text-sm font-semibold text-text-primary">
          Del gráfico Tiempo–Letalidad al Trapecio Clásico (90°)
        </strong>
        <Button
          size="sm"
          variant="secondary"
          icon={playing ? Pause : Play}
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? 'Pausar' : 'Reproducir'}
        </Button>
      </div>

      <TabBar
        idPrefix="trap-stage"
        label="Etapas de la animación trapezoidal"
        tabs={stageTabs}
        value={currentStage.id}
        onChange={(nextId) => {
          const nextIndex = STAGES.findIndex((s) => s.id === nextId);
          if (nextIndex >= 0) setStageIdx(nextIndex);
        }}
      />

      <canvas
        ref={canvasRef}
        className="cv-sim-canvas"
        aria-label="Animación geométrica del método trapezoidal girado 90 grados"
      />
      <div className="cv-progress-track">
        <div className="cv-progress-fill" data-step={String(stageIdx + 1)} />
      </div>
      <p className="text-sm text-text-secondary">{currentStage.caption}</p>
    </div>
  );
}
