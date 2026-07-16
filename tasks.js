import { randomUUID } from 'node:crypto';

const tasks = [];

export function createTask(body) {
  const title = body?.title;

  if (typeof title !== 'string' || title.trim() === '') {
    return {
      status: 400,
      body: { error: 'O campo "title" é obrigatório e tem de ser uma string não vazia.' },
    };
  }

  const task = {
    id: randomUUID(),
    title,
    completed: false,
  };

  tasks.push(task);

  return { status: 201, body: task };
}
