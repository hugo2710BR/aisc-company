import test from 'node:test';
import assert from 'node:assert/strict';
import { health } from './health.js';

test('health() devolve {status: "ok"}', () => {
  assert.deepEqual(health(), { status: 'ok' });
});
