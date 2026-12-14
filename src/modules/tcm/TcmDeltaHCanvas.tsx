import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

import {
  clearCanvasSurface,
  drawDashedPath,
  prefersReducedMotion,
  prepareHiDpiCanvas,
} from '../../shared/lib/canvasTokens';
import { Button } from '../../shared/components/ui/Button';

interface DeltaHScene {
  title: string;
  text: string;
  barrierHeight: number;
  speed: number;
  crossingRate: number;
}

const SCENES: readonly DeltaHScene[] = [
  {
    title: 'Escena 1/4 · Estado inicial del material',
    text: 'Las moléculas de un principio activo o material permanecen estables mientras su energía térmica está por debajo de la barrera de activación (ΔH).',
    barrierHeight: 115,
    speed: 1.2,
    crossingRate: 0.08,
  },
  {
    title: 'Escena 2/4 · ¿Qué representa ΔH?',
    text: 'ΔH (energía de activación) es la energía mínima por mol requerida para superar la barrera y desencadenar la reacción de degradación térmica.',
    barrierHeight: 115,
    speed: 1.8,
    crossingRate: 0.22,
  },
  {
    title: 'Escena 3/4 · Incremento exponencial con la temperatura',
    text: 'Al elevar la temperatura (T), la fracción de moléculas capaces de cruzar la barrera ΔH crece de forma exponencial según Arrhenius: exp(-ΔH / RT).',
    barrierHeight: 115,
    speed: 3.1,
    crossingRate: 0.65,
  },
  {
    title: 'Escena 4/4 · Criterio normativo estándar (83,144 kJ/mol)',
    text: 'Al caracterizar equipos o áreas sin un producto único, se adopta ΔH = 83,144 kJ/mol (ΔH/R = 10 000 K). Si el producto tiene un ΔH específico mayor, su sensibilidad a picos térmicos aumenta.',
    barrierHeight: 135,
    speed: 2.3,
    crossingRate: 0.38,
  },
];

const LOGICAL_W = 580;
const LOGICAL_H = 220;
const PARTICLES = Array.from({ length: 24 }, (_, i) => ({ phase: i * 0.45 }));

export function TcmDeltaHCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % SCENES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const setup = prepareHiDpiCanvas(canvas, LOGICAL_W, LOGICAL_H);
    if (!setup) return undefined;

    const { ctx, dpr, colors } = setup;
    const scene = SCENES[sceneIdx] ?? SCENES[0];
    if (!scene) return undefined;

    let frameId = 0;

    const draw = (time: number) => {
      ctx.save();
      clearCanvasSurface(ctx, dpr, LOGICAL_W, LOGICAL_H, colors.bgSurface);

      const peakY = LOGICAL_H - 42 - scene.barrierHeight;
      ctx.beginPath();
      ctx.moveTo(24, LOGICAL_H - 48);
      ctx.bezierCurveTo(160, LOGICAL_H - 48, 210, peakY, 290, peakY);
      ctx.bezierCurveTo(370, peakY, 410, LOGICAL_H - 28, LOGICAL_W - 24, LOGICAL_H - 28);
      ctx.strokeStyle = colors.actionPrimary;
      ctx.lineWidth = 3;
      ctx.stroke();

      drawDashedPath(
        ctx,
        [
          [290, LOGICAL_H - 48],
          [290, peakY],
        ],
        colors.accentSteel,
        2,
      );

      ctx.fillStyle = colors.actionPrimary;
      ctx.font = `700 13px ${colors.fontFamily}`;
      ctx.fillText('Barrera ΔH', 300, peakY + 26);

      ctx.fillStyle = colors.textSecondary;
      ctx.font = `500 12px ${colors.fontFamily}`;
      ctx.fillText('Estado estable', 42, LOGICAL_H - 14);
      ctx.fillText('Reacción / Degradación', LOGICAL_W - 175, LOGICAL_H - 10);

      const t = time * 0.001 * scene.speed;
      PARTICLES.forEach((p, idx) => {
        const canCross = idx / PARTICLES.length < scene.crossingRate;
        const cycle = (t + p.phase) % 4;
        let px: number;
        let py: number;

        if (canCross && cycle > 1.8) {
          const prog = (cycle - 1.8) / 2.2;
          px = 120 + prog * (LOGICAL_W - 170);
          py = LOGICAL_H - 58 - Math.sin(prog * Math.PI) * (scene.barrierHeight + 8);
          ctx.fillStyle = colors.actionPrimary;
        } else {
          px = 55 + ((idx * 23) % 130) + Math.sin(t * 2 + p.phase) * 14;
          py = LOGICAL_H - 70 - Math.abs(Math.sin(t * 2.5 + p.phase)) * (canCross ? 45 : 22);
          ctx.fillStyle = colors.textMuted;
        }

        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
      if (playing) {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    if (playing) {
      frameId = window.requestAnimationFrame(draw);
    } else {
      draw(1200);
    }

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [sceneIdx, playing]);

  const activeScene = SCENES[sceneIdx] ?? SCENES[0];
  if (!activeScene) return null;

  return (
    <div className="cv-sim-stage space-y-3">
      <canvas
        ref={canvasRef}
        className="cv-sim-canvas"
        aria-label="Animación de la barrera de energía de activación ΔH"
      />
      <div className="cv-progress-track">
        <div className="cv-progress-fill" data-step={String(sceneIdx + 1)} />
      </div>
      <p className="text-sm text-text-secondary">
        <strong className="text-text-primary">{activeScene.title}:</strong> {activeScene.text}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          icon={ChevronLeft}
          onClick={() => setSceneIdx((i) => (i - 1 + SCENES.length) % SCENES.length)}
        >
          Escena anterior
        </Button>
        <Button
          size="sm"
          variant="primary"
          icon={playing ? Pause : Play}
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? 'Pausar animación' : 'Reproducir animación'}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setSceneIdx((i) => (i + 1) % SCENES.length)}
        >
          <span>Siguiente escena</span>
          <ChevronRight size={16} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
