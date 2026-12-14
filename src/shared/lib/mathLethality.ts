export interface LethalityParams {
  trefCelsius: number;
  zCelsius: number;
  dMinutes: number;
  dtMinutes: number;
}

export interface CycleLethalityResult {
  instantLethality: readonly number[];
  trapezoidalAreas: readonly number[];
  cumulativeAleth: readonly number[];
  alethTotal: number;
  fEquivalentMinutes: number;
  fRectMinutes: number;
  maxInstantLethality: number;
}

/**
 * Letalidad instantánea L_i en min⁻¹:
 * L_i = (1 / D) * 10^((T_i - T_ref) / z).
 * Con D = 1 min representa la tasa letal en minutos equivalentes por minuto real.
 */
export function instantaneousLethality(
  tempCelsius: number,
  trefCelsius: number,
  zCelsius: number,
  dMinutes = 1,
): number {
  if (zCelsius <= 0) throw new Error('El valor z debe ser mayor que cero.');
  if (dMinutes <= 0) throw new Error('El valor D debe ser mayor que cero.');
  return Math.pow(10, (tempCelsius - trefCelsius) / zCelsius) / dMinutes;
}

/** Área de un trapecio entre dos lecturas consecutivas de letalidad instantánea. */
export function trapezoidalArea(lPrev: number, lCurr: number, dtMinutes: number): number {
  if (dtMinutes < 0) throw new Error('El intervalo Δt no puede ser negativo.');
  return ((lPrev + lCurr) / 2) * dtMinutes;
}

/**
 * Calcula la secuencia completa de letalidad instantánea, áreas de trapecios,
 * serie acumulada (primera lectura = 0, equivalente al Kaye Validator y Plantilla_ALeth.xlsx),
 * ALeth (reducciones logarítmicas / SLR) y tiempo equivalente F (F₀ o F_H en minutos).
 */
export function calculateCycleLethality(
  tempsCelsius: readonly number[],
  params: LethalityParams,
): CycleLethalityResult {
  if (tempsCelsius.length === 0) {
    throw new Error('Se requiere al menos una lectura de temperatura.');
  }

  const { trefCelsius, zCelsius, dMinutes, dtMinutes } = params;
  const instantLethality = tempsCelsius.map((t) =>
    instantaneousLethality(t, trefCelsius, zCelsius, dMinutes),
  );

  const trapezoidalAreas: number[] = [];
  const cumulativeAleth: number[] = [0];
  let runningTotal = 0;

  for (let i = 1; i < instantLethality.length; i++) {
    const prev = instantLethality[i - 1] ?? 0;
    const curr = instantLethality[i] ?? 0;
    const area = trapezoidalArea(prev, curr, dtMinutes);
    trapezoidalAreas.push(area);
    runningTotal += area;
    cumulativeAleth.push(runningTotal);
  }

  const alethTotal = runningTotal;
  const fEquivalentMinutes = alethTotal * dMinutes;
  const fRectMinutes = instantLethality.reduce((acc, val) => acc + val * dtMinutes * dMinutes, 0);
  const maxInstantLethality = Math.max(...instantLethality);

  return {
    instantLethality,
    trapezoidalAreas,
    cumulativeAleth,
    alethTotal,
    fEquivalentMinutes,
    fRectMinutes,
    maxInstantLethality,
  };
}
