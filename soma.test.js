import test from 'node:test';
import assert from 'node:assert/strict';
import { soma } from './soma.js';

test('soma(a, b) devolve a soma de dois numeros positivos', () => {
  assert.equal(soma(2, 3), 5);
});

test('soma(a, b) devolve a soma envolvendo numeros negativos', () => {
  assert.equal(soma(-2, 5), 3);
});
