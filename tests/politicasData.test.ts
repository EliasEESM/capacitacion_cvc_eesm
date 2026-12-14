import assert from 'node:assert/strict';
import test from 'node:test';

import {
  METROLOGY_AVATARS,
  POLICY_FLASHCARDS,
  POLICY_SCENARIOS,
} from '../src/modules/politicas/politicasData';

test('Políticas CVC 2026 contiene exactamente 22 tarjetas (1 calidad + 7 objetivos + 14 complementarias)', () => {
  assert.equal(POLICY_FLASHCARDS.length, 22);
  assert.equal(POLICY_FLASHCARDS.filter((f) => f.category === 'calidad').length, 1);
  assert.equal(POLICY_FLASHCARDS.filter((f) => f.category === 'objetivos').length, 7);
  assert.equal(POLICY_FLASHCARDS.filter((f) => f.category === 'complementarias').length, 14);
});

test('Dinámica contiene 16 escenarios con opciones válidas y 1 respuesta correcta', () => {
  assert.equal(POLICY_SCENARIOS.length, 16);
  for (const scenario of POLICY_SCENARIOS) {
    assert.ok(scenario.options.length >= 4);
    const matches = scenario.options.filter((opt) => opt.letter === scenario.correctLetter);
    assert.equal(matches.length, 1, `Escenario ${scenario.id} debe tener una opción correcta`);
  }
});

test('Existen 5 avatares de metrología disponibles para los participantes', () => {
  assert.equal(METROLOGY_AVATARS.length, 5);
});
