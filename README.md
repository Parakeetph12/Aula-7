# Aula 7 — Site de Gestão de Notas e Alunos

## Autor
| Campo | Info |
|-------|------|
| **Nome** | Guilherme Espicoz Almeida |
| **Instituição** | Uniube |
| **Período** | Matutino |

Aplicação web completa para cadastro de alunos, lançamento de notas e geração de relatórios, desenvolvida com React e Node.js.

## Sobre o Projeto

O sistema permite cadastrar alunos, lançar notas individuais, visualizar o histórico de notas e consultar um relatório geral com médias e situação de cada aluno (aprovado/reprovado). Os dados são enviados via `axios` para uma API REST em Node.js com Express, que valida e retorna as respostas com status HTTP adequados.

## Tecnologias Utilizadas

- **React** — biblioteca front-end para construção da interface
- **Node.js** — ambiente de execução do servidor
- **Express** — framework para a API REST
- **axios** — requisições HTTP entre front e back
- **CORS** — permite comunicação entre frontend (porta 3000) e backend (porta 5000)
- **HTML5 semântico / CSS3** — estrutura e estilo responsivo

## Estrutura do Projeto

```
gestao-notas-alunos/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js          # Componente principal (alunos, notas, relatório)
│   │   ├── App.css         # Estilo responsivo
│   │   └── index.js        # Ponto de entrada da aplicação React
│   └── package.json        # Dependências do front-end
└── backend/
    ├── server.js           # API REST (alunos, notas, relatório)
    └── package.json        # Dependências do back-end
```

## Como Rodar

### 1. Iniciar o back-end

```bash
cd backend
npm install
node server.js
```

> Servidor disponível em `http://localhost:5000`

### 2. Iniciar o front-end

```bash
cd frontend
npm install
npm start
```

> Aplicação disponível em `http://localhost:3000`

## Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/alunos` | Lista todos os alunos |
| `POST` | `/alunos` | Cadastra um novo aluno |
| `DELETE` | `/alunos/:id` | Remove um aluno |
| `POST` | `/alunos/:id/notas` | Lança nota para um aluno |
| `GET` | `/relatorio` | Retorna médias e situação de todos |

## Status HTTP Utilizados

| Código | Descrição |
|--------|-----------|
| `200` | Requisição bem-sucedida |
| `201` | Recurso criado com sucesso |
| `204` | Deletado com sucesso (sem conteúdo) |
| `400` | Dados inválidos ou ausentes |
| `404` | Aluno não encontrado |

## Funcionalidades

- Cadastro e remoção de alunos
- Lançamento de notas com validação (0 a 10)
- Visualização das notas por aluno
- Relatório geral com média e situação (Aprovado ≥ 7 / Reprovado < 7)
- Feedback visual para cada ação (mensagens de sucesso e erro)
- Layout responsivo com media queries
- Atributos `aria-label` para acessibilidade

## Segurança

- Validação de inputs no back-end (nome obrigatório, nota entre 0 e 10)
- Bloqueio de caracteres especiais (`<`, `>`, `;`) para evitar XSS
- CORS configurado para comunicação controlada entre as portas