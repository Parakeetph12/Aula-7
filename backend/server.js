const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Banco de dados em memória
let alunos = [];
let nextId = 1;

// GET — listar todos os alunos
app.get('/alunos', (req, res) => {
  res.json(alunos);
});

// POST — adicionar aluno
app.post('/alunos', (req, res) => {
  const { nome } = req.body;

  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    return res.status(400).json({ erro: 'Nome é obrigatório.' });
  }

  // Proteção básica contra injeção
  if (nome.includes('<') || nome.includes('>') || nome.includes(';')) {
    return res.status(400).json({ erro: 'Nome contém caracteres inválidos.' });
  }

  const novoAluno = { id: nextId++, nome: nome.trim(), notas: [] };
  alunos.push(novoAluno);
  res.status(201).json(novoAluno);
});

// POST — adicionar nota a um aluno
app.post('/alunos/:id/notas', (req, res) => {
  const id = parseInt(req.params.id);
  const { nota } = req.body;
  const aluno = alunos.find(a => a.id === id);

  if (!aluno) return res.status(404).json({ erro: 'Aluno não encontrado.' });
  if (nota === undefined || nota < 0 || nota > 10) {
    return res.status(400).json({ erro: 'Nota deve ser entre 0 e 10.' });
  }

  aluno.notas.push(Number(nota));
  res.json(aluno);
});

// DELETE — remover aluno
app.delete('/alunos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = alunos.findIndex(a => a.id === id);

  if (index === -1) return res.status(404).json({ erro: 'Aluno não encontrado.' });

  alunos.splice(index, 1);
  res.status(204).send();
});

// GET — relatório com médias
app.get('/relatorio', (req, res) => {
  const relatorio = alunos.map(aluno => {
    const media = aluno.notas.length > 0
      ? aluno.notas.reduce((a, b) => a + b, 0) / aluno.notas.length
      : null;
    return {
      id: aluno.id,
      nome: aluno.nome,
      notas: aluno.notas,
      media: media !== null ? parseFloat(media.toFixed(2)) : 'Sem notas',
      situacao: media === null ? '-' : media >= 7 ? 'Aprovado' : 'Reprovado'
    };
  });
  res.json(relatorio);
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});