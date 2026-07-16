import test from 'node:test';
import assert from 'node:assert/strict';
import { createTask } from './tasks.js';

test('createTask() com titulo valido devolve 201 e a tarefa criada', () => {
  const result = createTask({ title: 'Comprar leite' });

  assert.equal(result.status, 201);
  assert.equal(result.body.title, 'Comprar leite');
  assert.equal(result.body.completed, false);
  assert.equal(typeof result.body.id, 'string');
  assert.ok(result.body.id.length > 0);
});

test('createTask() atribui ids unicos a cada tarefa', () => {
  const first = createTask({ title: 'Primeira tarefa' });
  const second = createTask({ title: 'Segunda tarefa' });

  assert.notEqual(first.body.id, second.body.id);
});

test('createTask() sem titulo devolve 400 com mensagem explicativa', () => {
  const result = createTask({});

  assert.equal(result.status, 400);
  assert.equal(typeof result.body.error, 'string');
  assert.ok(result.body.error.length > 0);
});

test('createTask() com titulo vazio (so espacos) devolve 400', () => {
  const result = createTask({ title: '   ' });

  assert.equal(result.status, 400);
  assert.equal(typeof result.body.error, 'string');
});

test('createTask() com titulo de tipo invalido devolve 400', () => {
  const result = createTask({ title: 42 });

  assert.equal(result.status, 400);
  assert.equal(typeof result.body.error, 'string');
});

test('createTask() sem corpo de pedido devolve 400', () => {
  const result = createTask(undefined);

  assert.equal(result.status, 400);
  assert.equal(typeof result.body.error, 'string');
});
