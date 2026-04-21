import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:5000';

function App() {
  const [alunos, setAlunos] = useState([]);
  const [nome, setNome] = useState('');
  const [nota, setNota] = useState('');
  const [alunoSelecionado, setAlunoSelecionado] = useState(null);
  const [mensagem, setMensagem] = useState({ texto: '', tipo: '' });
  const [relatorio, setRelatorio] = useState([]);
  const [aba, setAba] = useState('alunos');

  // Carrega alunos ao iniciar
  useEffect(() => {
    fetchAlunos();
  }, []);

  const mostrarMensagem = (texto, tipo = 'sucesso') => {
    setMensagem({ texto, tipo });
    setTimeout(() => setMensagem({ texto: '', tipo: '' }), 3000);
  };

  const fetchAlunos = async () => {
    try {
      const response = await axios.get(`${API}/alunos`);
      setAlunos(response.data);
    } catch {
      mostrarMensagem('Erro ao carregar alunos. Verifique se o servidor está rodando.', 'erro');
    }
  };

  const adicionarAluno = async () => {
    if (!nome.trim()) return mostrarMensagem('Digite o nome do aluno.', 'erro');
    try {
      const response = await axios.post(`${API}/alunos`, { nome });
      setAlunos([...alunos, response.data]);
      setNome('');
      mostrarMensagem(`Aluno "${response.data.nome}" adicionado com sucesso!`);
    } catch (err) {
      mostrarMensagem(err.response?.data?.erro || 'Erro ao adicionar aluno.', 'erro');
    }
  };

  const removerAluno = async (id, nomeAluno) => {
    if (!window.confirm(`Remover o aluno "${nomeAluno}"?`)) return;
    try {
      await axios.delete(`${API}/alunos/${id}`);
      setAlunos(alunos.filter(a => a.id !== id));
      if (alunoSelecionado?.id === id) setAlunoSelecionado(null);
      mostrarMensagem(`Aluno "${nomeAluno}" removido.`);
    } catch {
      mostrarMensagem('Erro ao remover aluno.', 'erro');
    }
  };

  const adicionarNota = async () => {
    if (!alunoSelecionado) return mostrarMensagem('Selecione um aluno.', 'erro');
    const valor = parseFloat(nota);
    if (isNaN(valor) || valor < 0 || valor > 10) {
      return mostrarMensagem('Nota deve ser um número entre 0 e 10.', 'erro');
    }
    try {
      const response = await axios.post(`${API}/alunos/${alunoSelecionado.id}/notas`, { nota: valor });
      setAlunos(alunos.map(a => a.id === response.data.id ? response.data : a));
      setAlunoSelecionado(response.data);
      setNota('');
      mostrarMensagem(`Nota ${valor} adicionada para ${alunoSelecionado.nome}.`);
    } catch (err) {
      mostrarMensagem(err.response?.data?.erro || 'Erro ao adicionar nota.', 'erro');
    }
  };

  const carregarRelatorio = async () => {
    try {
      const response = await axios.get(`${API}/relatorio`);
      setRelatorio(response.data);
      setAba('relatorio');
    } catch {
      mostrarMensagem('Erro ao carregar relatório.', 'erro');
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Sistema de Gestão de Notas</h1>
        <nav>
          <button className={aba === 'alunos' ? 'ativo' : ''} onClick={() => setAba('alunos')}>
            Alunos
          </button>
          <button className={aba === 'notas' ? 'ativo' : ''} onClick={() => setAba('notas')}>
            Lançar Notas
          </button>
          <button className={aba === 'relatorio' ? 'ativo' : ''} onClick={carregarRelatorio}>
            Relatório
          </button>
        </nav>
      </header>

      <main>
        {mensagem.texto && (
          <div className={`mensagem ${mensagem.tipo}`} role="alert">
            {mensagem.texto}
          </div>
        )}

        {/* Aba: Alunos */}
        {aba === 'alunos' && (
          <section aria-label="Cadastro de alunos">
            <h2>Cadastrar Aluno</h2>
            <div className="form-grupo">
              <input
                aria-label="Nome do aluno"
                type="text"
                value={nome}
                onChange={e => setNome(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && adicionarAluno()}
                placeholder="Nome do aluno"
              />
              <button onClick={adicionarAluno}>Adicionar</button>
            </div>

            <h2>Lista de Alunos ({alunos.length})</h2>
            {alunos.length === 0 ? (
              <p className="vazio">Nenhum aluno cadastrado ainda.</p>
            ) : (
              <ul className="lista-alunos">
                {alunos.map(aluno => (
                  <li key={aluno.id}>
                    <span>{aluno.nome}</span>
                    <span className="badge">{aluno.notas.length} nota(s)</span>
                    <button
                      className="btn-remover"
                      aria-label={`Remover ${aluno.nome}`}
                      onClick={() => removerAluno(aluno.id, aluno.nome)}
                    >
                      Remover
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Aba: Lançar Notas */}
        {aba === 'notas' && (
          <section aria-label="Lançamento de notas">
            <h2>Lançar Nota</h2>
            <div className="form-grupo">
              <select
                aria-label="Selecionar aluno"
                value={alunoSelecionado?.id || ''}
                onChange={e => {
                  const aluno = alunos.find(a => a.id === parseInt(e.target.value));
                  setAlunoSelecionado(aluno || null);
                }}
              >
                <option value="">Selecione um aluno</option>
                {alunos.map(a => (
                  <option key={a.id} value={a.id}>{a.nome}</option>
                ))}
              </select>
              <input
                aria-label="Nota"
                type="number"
                min="0"
                max="10"
                step="0.1"
                value={nota}
                onChange={e => setNota(e.target.value)}
                placeholder="Nota (0–10)"
              />
              <button onClick={adicionarNota}>Lançar</button>
            </div>

            {alunoSelecionado && (
              <div className="notas-aluno">
                <h3>Notas de {alunoSelecionado.nome}</h3>
                {alunoSelecionado.notas.length === 0 ? (
                  <p className="vazio">Nenhuma nota lançada.</p>
                ) : (
                  <ul className="lista-notas">
                    {alunoSelecionado.notas.map((n, i) => (
                      <li key={i}><span>Nota {i + 1}:</span> {n}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </section>
        )}

        {/* Aba: Relatório */}
        {aba === 'relatorio' && (
          <section aria-label="Relatório de notas">
            <h2>Relatório Geral</h2>
            {relatorio.length === 0 ? (
              <p className="vazio">Nenhum dado disponível.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Aluno</th>
                    <th>Notas</th>
                    <th>Média</th>
                    <th>Situação</th>
                  </tr>
                </thead>
                <tbody>
                  {relatorio.map(r => (
                    <tr key={r.id} className={r.situacao === 'Aprovado' ? 'aprovado' : r.situacao === 'Reprovado' ? 'reprovado' : ''}>
                      <td>{r.nome}</td>
                      <td>{r.notas.length > 0 ? r.notas.join(', ') : '—'}</td>
                      <td>{r.media}</td>
                      <td>{r.situacao}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        )}
      </main>

      <footer>
        <p>© 2025 — Sistema de Gestão de Notas | Uniube</p>
      </footer>
    </div>
  );
}

export default App;