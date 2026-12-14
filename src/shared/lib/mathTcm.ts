export interface TcmResult {
  meanCelsius: number;
  tcmKelvin: number;
  tcmCelsius: number;
  differenceCelsius: number;
  expSum: number;
  expAverage: number;
  negLnAvg: number;
}

/**
 * Calcula la Temperatura Cinética Media (TCM / MKT) mediante la ecuación de Arrhenius
 * para una serie de temperaturas en °C y un cociente ΔH / R en kelvin.
 */
export function calculateTcm(readingsCelsius: readonly number[], deltaHRKelvin = 10000): TcmResult {
  if (readingsCelsius.length === 0) {
    throw new Error('Se requiere al menos una lectura de temperatura para calcular TCM.');
  }
  if (deltaHRKelvin <= 0) {
    throw new Error('El cociente ΔH/R debe ser positivo.');
  }

  let sumC = 0;
  let expSum = 0;
  for (const tempC of readingsCelsius) {
    sumC += tempC;
    const tempK = tempC + 273.15;
    expSum += Math.exp(-deltaHRKelvin / tempK);
  }

  const n = readingsCelsius.length;
  const meanCelsius = sumC / n;
  const expAverage = expSum / n;
  const negLnAvg = -Math.log(expAverage);
  const tcmKelvin = deltaHRKelvin / negLnAvg;
  const tcmCelsius = tcmKelvin - 273.15;
  const differenceCelsius = tcmCelsius - meanCelsius;

  return {
    meanCelsius,
    tcmKelvin,
    tcmCelsius,
    differenceCelsius,
    expSum,
    expAverage,
    negLnAvg,
  };
}
