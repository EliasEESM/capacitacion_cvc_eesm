import assert from 'node:assert/strict';
import test from 'node:test';

import { calculateTcm } from '../src/shared/lib/mathTcm';

test('Caso 1 (Cadena de Frío): TCM = 6,44 °C sobre promedio 6,20 °C', () => {
  const readings = [4.2, 4.5, 5.0, 5.4, 6.1, 7.8, 10.5, 8.2, 5.6, 4.7];
  const res = calculateTcm(readings, 10000);
  assert.equal(res.meanCelsius.toFixed(2), '6.20');
  assert.equal(res.tcmCelsius.toFixed(2), '6.44');
});

test('Caso 2 (Almacén con Excursión): TCM = 24,86 °C', () => {
  const readings = [20.5, 21.0, 21.4, 22.0, 24.5, 29.8, 31.2, 26.4, 22.8, 21.4];
  const res = calculateTcm(readings, 10000);
  assert.equal(res.meanCelsius.toFixed(2), '24.10');
  assert.equal(res.tcmCelsius.toFixed(2), '24.86');
});

test('Caso 3 (Producto ΔH específico): TCM = 27,38 °C', () => {
  const readings = [22.0, 22.5, 23.0, 24.0, 25.5, 28.0, 32.5, 34.0, 27.0, 23.5];
  const deltaHR = 104.6 / 0.0083144;
  const res = calculateTcm(readings, deltaHR);
  assert.equal(res.meanCelsius.toFixed(2), '26.20');
  assert.equal(res.tcmCelsius.toFixed(2), '27.38');
});

test('Caso 4 (Estabilidad Acelerada): TCM = 42,39 °C', () => {
  const readings = [38.0, 39.2, 40.0, 40.5, 42.0, 46.5, 48.0, 44.2, 41.0, 39.6];
  const res = calculateTcm(readings, 10000);
  assert.equal(res.meanCelsius.toFixed(2), '41.90');
  assert.equal(res.tcmCelsius.toFixed(2), '42.39');
});

test('Caso límite: lecturas constantes producen TCM idéntica al promedio', () => {
  const readings = [22.5, 22.5, 22.5, 22.5];
  const res = calculateTcm(readings, 10000);
  assert.ok(Math.abs(res.tcmCelsius - 22.5) < 1e-9);
  assert.ok(Math.abs(res.differenceCelsius) < 1e-9);
});

test('Entradas inválidas lanzan error explícito', () => {
  assert.throws(() => calculateTcm([]), /al menos una lectura/);
  assert.throws(() => calculateTcm([20], 0), /positivo/);
});
