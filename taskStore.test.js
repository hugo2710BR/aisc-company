import test from 'node:test';
import assert from 'node:assert/strict';
import { tasks, generateId } from './taskStore.js';

test('tasks começa como um array vazio', () => {
  assert.deepEqual(tasks, []);
  assert.ok(Array.isArray(tasks));
});

test('generateId() devolve identificadores incrementais a partir de 1', () => {
  assert.equal(generateId(), 1);
  assert.equal(generateId(), 2);
  assert.equal(generateId(), 3);
});

test('generateId() nunca repete um identificador já gerado', () => {
  const ids = new Set();
  for (let i = 0; i < 100; i++) {
    ids.add(generateId());
  }
  assert.equal(ids.size, 100);
});
