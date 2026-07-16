import express from 'express';

const PORT = process.env.PORT || 3000;

export const app = express();
app.use(express.json());

export const tarefas = [];

if (process.argv[1] === new URL(import.meta.url).pathname) {
  app.listen(PORT, () => {
    console.log(`Servidor a escutar na porta ${PORT}`);
  });
}
