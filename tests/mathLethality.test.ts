import assert from 'node:assert/strict';
import test from 'node:test';

import { calculateCycleLethality } from '../src/shared/lib/mathLethality';

test('Caso 1 (Kaye Validator D=1,8 · z=9): ALeth = 5,37 red. log y F = 9,67 min', () => {
  const readings = [118.0, 119.5, 121.0, 121.8, 122.2, 122.4, 122.1, 121.6, 120.8, 119.0];
  const res = calculateCycleLethality(readings, {
    trefCelsius: 121.0,
    zCelsius: 9.0,
    dMinutes: 1.8,
    dtMinutes: 1.0,
  });
  assert.equal(res.cumulativeAleth[0], 0);
  assert.equal(res.alethTotal.toFixed(2), '5.37');
  assert.equal(res.fEquivalentMinutes.toFixed(2), '9.67');
});

test('Caso 2 (Autoclave D=1,0 · z=10): F0 = ALeth = 8,47 min', () => {
  const readings = [116.0, 118.5, 120.5, 121.2, 121.8, 122.0, 121.9, 121.5, 120.0, 117.0];
  const res = calculateCycleLethality(readings, {
    trefCelsius: 121.0,
    zCelsius: 10.0,
    dMinutes: 1.0,
    dtMinutes: 1.0,
  });
  assert.equal(res.alethTotal.toFixed(2), '8.47');
  assert.equal(res.fEquivalentMinutes.toFixed(2), '8.47');
  assert.equal(res.fRectMinutes.toFixed(2), '8.82');
});

test('Caso 3 (Horno Calor Seco FH estándar z=20,0 °C): 13,39 min', () => {
  const readings = [152.0, 156.0, 160.0, 163.5, 166.0, 168.0, 167.5, 165.0, 161.0, 155.0];
  const res = calculateCycleLethality(readings, {
    trefCelsius: 160.0,
    zCelsius: 20.0,
    dMinutes: 1.0,
    dtMinutes: 1.0,
  });
  assert.equal(res.alethTotal.toFixed(4), '13.3862');
  assert.equal(res.alethTotal.toFixed(2), '13.39');
  assert.equal(res.fRectMinutes.toFixed(2), '13.87');
});

test('Caso 4 (Muestreo cada 30 s, Δt=0,5 min): 4,72 min', () => {
  const readings = [119.0, 120.2, 121.1, 121.6, 122.0, 122.1, 121.9, 121.4, 120.6, 119.2];
  const res = calculateCycleLethality(readings, {
    trefCelsius: 121.0,
    zCelsius: 10.0,
    dMinutes: 1.0,
    dtMinutes: 0.5,
  });
  assert.equal(res.alethTotal.toFixed(2), '4.72');
});

test('Relación Tref 121,0 °C vs 121,1 °C incrementa F0 en factor 10^(0,1/10) ≈ 1,0233', () => {
  const readings = [121.1, 121.1, 121.1];
  const r1211 = calculateCycleLethality(readings, {
    trefCelsius: 121.1,
    zCelsius: 10,
    dMinutes: 1,
    dtMinutes: 1,
  });
  const r1210 = calculateCycleLethality(readings, {
    trefCelsius: 121.0,
    zCelsius: 10,
    dMinutes: 1,
    dtMinutes: 1,
  });
  const ratio = r1210.fEquivalentMinutes / r1211.fEquivalentMinutes;
  assert.ok(Math.abs(ratio - Math.pow(10, 0.01)) < 1e-9);
});
