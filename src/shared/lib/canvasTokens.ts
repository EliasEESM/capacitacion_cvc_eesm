export interface CanvasThemeColors {
  bgSurface: string;
  bgSubtle: string;
  borderDefault: string;
  borderSubtle: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  actionPrimary: string;
  actionSubtle: string;
  accentSteel: string;
  accentSteelSubtle: string;
  statusSuccess: string;
  statusWarning: string;
  statusCritical: string;
  fontFamily: string;
}

/**
 * Lee tokens CSS computados desde `:root` para usarlos en Canvas 2D sin escribir colores hexadecimales literales.
 */
export function readCanvasThemeColors(): CanvasThemeColors {
  const styles = getComputedStyle(document.documentElement);
  const read = (token: string): string => styles.getPropertyValue(token).trim();

  return {
    bgSurface: read('--bg-surface'),
    bgSubtle: read('--bg-subtle'),
    borderDefault: read('--border-default'),
    borderSubtle: read('--border-subtle'),
    textPrimary: read('--text-primary'),
    textSecondary: read('--text-secondary'),
    textMuted: read('--text-muted'),
    actionPrimary: read('--action-primary'),
    actionSubtle: read('--action-primary-subtle'),
    accentSteel: read('--accent-steel'),
    accentSteelSubtle: read('--accent-steel-subtle'),
    statusSuccess: read('--status-success'),
    statusWarning: read('--status-warning'),
    statusCritical: read('--status-critical'),
    fontFamily: read('--font-sans') || 'sans-serif',
  };
}

export interface HiDpiCanvasContext {
  ctx: CanvasRenderingContext2D;
  dpr: number;
  colors: CanvasThemeColors;
}

/** Prepara un canvas HiDPI y retorna contexto 2D, escala DPR y tokens de color resueltos. */
export function prepareHiDpiCanvas(
  canvas: HTMLCanvasElement,
  logicalWidth: number,
  logicalHeight: number,
): HiDpiCanvasContext | null {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = logicalWidth * dpr;
  canvas.height = logicalHeight * dpr;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  return { ctx, dpr, colors: readCanvasThemeColors() };
}

/** Limpia y rellena el fondo sólido del canvas bajo la transformación HiDPI. */
export function clearCanvasSurface(
  ctx: CanvasRenderingContext2D,
  dpr: number,
  width: number,
  height: number,
  fillStyle: string,
): void {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = fillStyle;
  ctx.fillRect(0, 0, width, height);
}

/** Dibuja una polilínea discontinua con estilo y ancho configurable. */
export function drawDashedPath(
  ctx: CanvasRenderingContext2D,
  points: ReadonlyArray<readonly [number, number]>,
  strokeStyle: string,
  lineWidth = 1.5,
): void {
  if (points.length < 2) return;
  ctx.save();
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  const [x0, y0] = points[0]!;
  ctx.moveTo(x0, y0);
  for (let i = 1; i < points.length; i++) {
    const [xi, yi] = points[i]!;
    ctx.lineTo(xi, yi);
  }
  ctx.stroke();
  ctx.restore();
}

/** Dibuja los ejes cartesianos L (izquierdo e inferior). */
export function drawAxesLines(
  ctx: CanvasRenderingContext2D,
  left: number,
  top: number,
  right: number,
  bottom: number,
  strokeStyle: string,
  lineWidth = 1.5,
): void {
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.moveTo(left, top);
  ctx.lineTo(left, bottom);
  ctx.lineTo(right, bottom);
  ctx.stroke();
}

/** Retorna true si el usuario activó la preferencia de movimiento reducido en el sistema. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
