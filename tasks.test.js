import test from 'node:test';
import assert from 'node:assert/strict';
import { tasks, generateId } from './tasks.js';

test('tasks começa como um array vazio', () => {
  assert.deepEqual(tasks, []);
});

test('generateId() devolve identificadores incrementais únicos', () => {
  const first = generateId();
  const second = generateId();
  const third = generateId();

  assert.equal(second, first + 1);
  assert.equal(third, second + 1);
});
