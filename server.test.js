import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { app, tarefas } from './server.js';

test('estrutura em memória "tarefas" começa vazia', () => {
  assert.deepEqual(tarefas, []);
});

test('middleware JSON interpreta o corpo dos pedidos', async () => {
  app.post('/echo', (req, res) => {
    res.json(req.body);
  });

  const payload = { id: 1, descricao: 'Comprar leite', concluida: false };
  const response = await request(app).post('/echo').send(payload);

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, payload);
});
