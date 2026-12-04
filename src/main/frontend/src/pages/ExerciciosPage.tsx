import { useCallback, useEffect, useState } from 'react';
import ExercicioForm from '../components/ExercicioForm';
import ExercicioDetalhe from '../components/ExercicioDetalhe';
import ExercicioList from '../components/ExercicioList';
import { treinosExemplo } from '../data/treinosExemplo';
import type { ExercicioPlanejado } from '../data/treinosExemplo';
import api from '../services/api';
import { errorMessage } from '../services/errorMessage';
import type { Exercicio } from '../types/Exercicio';
import type { GrupoMuscular } from '../types/GrupoMuscular';

function ExerciciosPage() {
  const podeGerenciar = ['ADMIN', 'DONO'].includes(localStorage.getItem('perfil') ?? '');
  const [exercicios, setExercicios] = useState<Exercicio[]>([]);
  const [grupos, setGrupos] = useState<GrupoMuscular[]>([]);
  const [editando, setEditando] = useState<Exercicio | null>(null);
  const [fichaSelecionada, setFichaSelecionada] = useState(treinosExemplo[0].id);
  const [sessaoSelecionada, setSessaoSelecionada] = useState<number | null>(null);
  const [exercicioSelecionado, setExercicioSelecionado] = useState<ExercicioPlanejado | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const carregarDados = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      const [respostaExercicios, respostaGrupos] = await Promise.all([
        api.get<Exercicio[]>('/exercicios'),
        api.get<GrupoMuscular[]>('/grupos-musculares'),
      ]);
      setExercicios(respostaExercicios.data);
      setGrupos(respostaGrupos.data);
    } catch (erroAoCarregar) {
      setErro(errorMessage(erroAoCarregar, 'Não foi possível carregar o catálogo de exercícios.'));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    void carregarDados();
  }, [carregarDados]);

  async function excluir(exercicio: Exercicio) {
    setErro('');
    try {
      await api.delete(`/exercicios/${exercicio.id}`);
      await carregarDados();
    } catch (erroAoExcluir) {
      setErro(errorMessage(erroAoExcluir, 'Não foi possível excluir o exercício.'));
    }
  }

  const fichaAtiva = treinosExemplo.find((ficha) => ficha.id === fichaSelecionada) ?? treinosExemplo[0];
  const sessaoAtiva = sessaoSelecionada === null ? null : fichaAtiva.sessoes[sessaoSelecionada];

  return (
    <section className="panel page-panel">
      <div className="page-heading workout-page-heading">
        <span className="eyebrow">Fichas para começar</span>
        <h2>Treinos</h2>
        <p>Quatro divisões semanais com movimentos animados, séries e faixas de repetição.</p>
      </div>
      {erro && <p className="erro" role="alert">{erro}</p>}

      <div className="workout-grid">
        {treinosExemplo.map((ficha, indice) => (
          <button
            className={`workout-card ${ficha.id === fichaSelecionada ? 'selected' : ''} ${ficha.id === 'forca-5x' ? 'workout-card-heavy' : ''}`}
            key={ficha.id}
            type="button"
            onClick={() => {
              setFichaSelecionada(ficha.id);
              setSessaoSelecionada(null);
              setExercicioSelecionado(null);
            }}
            aria-pressed={ficha.id === fichaSelecionada}
          >
            <div className="workout-card-top">
              <span className="workout-number">0{indice + 1}</span>
              <span className="workout-frequency">{ficha.frequencia}</span>
            </div>
            <h3>{ficha.nome}</h3>
            <span className="workout-split">{ficha.divisao}</span>
            <p>{ficha.resumo}</p>
            <div className="workout-card-footer">
              <span>{ficha.nivel}</span>
              <span className="workout-open">Ver ficha <b>↗</b></span>
            </div>
          </button>
        ))}
      </div>

      <section className="plan-detail" aria-live="polite">
        <div className="plan-detail-heading">
          <div>
            <span className="eyebrow">Divisão semanal</span>
            <h3>{fichaAtiva.nome}</h3>
          </div>
          <span className={`frequency-badge ${fichaAtiva.id === 'forca-5x' ? 'frequency-badge-heavy' : ''}`}>
            {fichaAtiva.frequencia}
          </span>
        </div>
        <p className="plan-summary">{fichaAtiva.resumo}</p>
        {fichaAtiva.id === 'forca-5x' && (
          <p className="plan-note">Ficha de força com menor faixa de repetições nos movimentos principais. Use cargas compatíveis com sua técnica.</p>
        )}
        {exercicioSelecionado && sessaoAtiva ? (
          <ExercicioDetalhe exercicio={exercicioSelecionado} contexto={`${sessaoAtiva.dia} · ${sessaoAtiva.nome}`} aoVoltar={() => setExercicioSelecionado(null)} />
        ) : sessaoSelecionada === null ? (
          <div className="session-grid">
            {fichaAtiva.sessoes.map((sessao, indice) => (
              <button
                className="session-card session-card-button"
                key={`${fichaAtiva.id}-${sessao.nome}`}
                onClick={() => setSessaoSelecionada(indice)}
                type="button"
              >
                <span className="session-heading">
                  <span>{sessao.dia}</span>
                  <span>{sessao.foco}</span>
                </span>
                <span className="session-title">{sessao.nome}</span>
                <span className="session-preview">
                  {sessao.exercicios.slice(0, 3).map((exercicio) => exercicio.nome).join(' · ')}
                  {sessao.exercicios.length > 3 ? ` · +${sessao.exercicios.length - 3} exercícios` : ''}
                </span>
                <span className="session-open">Abrir sessão <b>↗</b></span>
              </button>
            ))}
          </div>
        ) : (
          <section className="session-detail">
            <button className="guide-back" onClick={() => setSessaoSelecionada(null)} type="button">← Voltar para os dias</button>
            {(() => {
              const sessao = fichaAtiva.sessoes[sessaoSelecionada];
              return (
                <>
                  <div className="session-detail-heading">
                    <span className="eyebrow">{sessao.dia} · {sessao.foco}</span>
                    <h4>{sessao.nome}</h4>
                    <p>Toque em um exercício para abrir as instruções e a demonstração.</p>
                  </div>
                  <div className="session-exercise-list">
                    {sessao.exercicios.map((exercicio, indice) => (
                      <button
                        className="session-exercise-button"
                        key={`${sessao.nome}-${exercicio.nome}`}
                        onClick={() => setExercicioSelecionado(exercicio)}
                        type="button"
                      >
                        <span className="planned-index">{String(indice + 1).padStart(2, '0')}</span>
                        <span className="planned-exercise-name">
                          <strong>{exercicio.nome}</strong>
                          <span>{exercicio.grupoMuscular}</span>
                        </span>
                        <span className="planned-volume">{exercicio.series} × {exercicio.repeticoes}</span>
                        <span className="session-exercise-arrow" aria-hidden="true">›</span>
                      </button>
                    ))}
                  </div>
                </>
              );
            })()}
          </section>
        )}
        <p className="plan-footnote">Modelos de exemplo: ajuste a ficha ao seu nível e à orientação do seu professor ou treinador.</p>
      </section>

      {podeGerenciar && <details className="managed-section">
        <summary>Catálogo de exercícios <span>{carregando ? 'Carregando…' : `${exercicios.length} movimentos`}</span></summary>
        <div className="managed-content">
          <p>Cadastre movimentos e associe cada um ao grupo muscular correspondente.</p>
          <ExercicioForm
            key={editando?.id ?? 'novo'}
            grupos={grupos}
            exercicioEditando={editando}
            onExercicioSalvo={() => {
              setEditando(null);
              void carregarDados();
            }}
          />
          <div className="cabecalho-lista"><h3>Movimentos cadastrados</h3></div>
          {carregando ? <p>Carregando exercícios…</p> : (
            <ExercicioList exercicios={exercicios} onEditar={setEditando} onExcluir={excluir} />
          )}
        </div>
      </details>}
    </section>
  );
}

export default ExerciciosPage;
