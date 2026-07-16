import test from 'node:test';
import assert from 'node:assert/strict';
import { divide } from './divide.js';

test('divide(a, b) devolve o quociente de a por b', () => {
  assert.equal(divide(10, 2), 5);
});

test('divide(a, 0) atira um erro', () => {
  assert.throws(() => divide(10, 0), Error);
});
