import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import request from 'supertest';
import { app, PORT } from './server.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

test('PORT é 3000', () => {
  assert.equal(PORT, 3000);
});

test('app interpreta JSON no corpo dos pedidos', async () => {
  app.post('/echo', (req, res) => res.json(req.body));

  const response = await request(app)
    .post('/echo')
    .send({ mensagem: 'ola' })
    .set('Content-Type', 'application/json');

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { mensagem: 'ola' });
});

test('o servidor escuta na porta 3000', async () => {
  const child = spawn(process.execPath, [path.join(__dirname, 'server.js')], {
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  const stdout = await new Promise((resolve, reject) => {
    let output = '';
    child.stdout.on('data', (chunk) => {
      output += chunk.toString();
      if (output.includes('3000')) resolve(output);
    });
    child.stderr.on('data', (chunk) => reject(new Error(chunk.toString())));
    child.on('error', reject);
  });

  child.kill();

  assert.match(stdout, /3000/);
});
