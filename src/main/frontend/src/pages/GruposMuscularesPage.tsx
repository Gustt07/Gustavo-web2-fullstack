import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import { errorMessage } from '../services/errorMessage';
import type { Exercicio } from '../types/Exercicio';
import type { GrupoMuscular } from '../types/GrupoMuscular';
import GrupoMuscularForm from '../components/GrupoMuscularForm';
import GrupoMuscularList from '../components/GrupoMuscularList';
import ExercicioDetalhe from '../components/ExercicioDetalhe';
import { apiOrigin } from '../services/api';

function nivelEmPortugues(nivel: Exercicio['nivelDificuldade']) {
  const nomes = { FACIL: 'Iniciante', MEDIO: 'Intermediário', DIFICIL: 'Avançado' };
  return nomes[nivel];
}

function GruposMuscularesPage() {
  const podeGerenciar = ['ADMIN', 'DONO'].includes(localStorage.getItem('perfil') ?? '');
  const [grupos, setGrupos] = useState<GrupoMuscular[]>([]);
  const [exercicios, setExercicios] = useState<Exercicio[]>([]);
  const [editando, setEditando] = useState<GrupoMuscular | null>(null);
  const [grupoSelecionado, setGrupoSelecionado] = useState<GrupoMuscular | null>(null);
  const [exercicioSelecionado, setExercicioSelecionado] = useState<Exercicio | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const carregarDados = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      const [respostaGrupos, respostaExercicios] = await Promise.all([
        api.get<GrupoMuscular[]>('/grupos-musculares'),
        api.get<Exercicio[]>('/exercicios'),
      ]);
      setGrupos(respostaGrupos.data);
      setExercicios(respostaExercicios.data);
    } catch (erroAoCarregar) {
      setErro(errorMessage(erroAoCarregar, 'Não foi possível carregar o mapa muscular.'));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    void carregarDados();
  }, [carregarDados]);

  const exerciciosDoGrupoSelecionado = grupoSelecionado
    ? exercicios.filter((exercicio) => exercicio.grupoMuscular.id === grupoSelecionado.id)
    : [];

  async function excluir(grupo: GrupoMuscular) {
    setErro('');
    try {
      await api.delete(`/grupos-musculares/${grupo.id}`);
      if (grupoSelecionado?.id === grupo.id) {
        setGrupoSelecionado(null);
        setExercicioSelecionado(null);
      }
      await carregarDados();
    } catch (erroAoExcluir) {
      setErro(errorMessage(erroAoExcluir, 'Não foi possível excluir o grupo muscular.'));
    }
  }

  return (
    <section className="panel page-panel">
      <div className="page-heading">
        <span className="eyebrow">Biblioteca corporal</span>
        <h2>Grupos musculares</h2>
        <p>Explore cada região e veja os movimentos associados a ela.</p>
      </div>

      {erro && <p className="erro" role="alert">{erro}</p>}
      {carregando ? <p className="estado-vazio">Carregando grupos e exercícios…</p> : grupos.length === 0 ? (
        <p className="estado-vazio">Nenhum grupo cadastrado ainda.</p>
      ) : exercicioSelecionado && grupoSelecionado ? (
        <ExercicioDetalhe
          contexto={grupoSelecionado.nome}
          textoVoltar="Voltar aos exercícios"
          exercicio={{
            nome: exercicioSelecionado.nome,
            grupoMuscular: exercicioSelecionado.grupoMuscular.nome,
            descricao: exercicioSelecionado.descricao,
            nivelDificuldade: exercicioSelecionado.nivelDificuldade,
            midiaUrl: exercicioSelecionado.midiaUrl,
          }}
          aoVoltar={() => setExercicioSelecionado(null)}
        />
      ) : grupoSelecionado ? (
        <section className="session-detail muscle-detail">
          <button className="guide-back" onClick={() => setGrupoSelecionado(null)} type="button">← Voltar aos grupos</button>
          <div className="session-detail-heading">
            <span className="eyebrow">Região muscular · {exerciciosDoGrupoSelecionado.length} exercícios</span>
            <h3>{grupoSelecionado.nome}</h3>
            <p>{grupoSelecionado.descricao || 'Exercícios cadastrados para este grupo muscular.'}</p>
          </div>
          {grupoSelecionado.midiaUrl && (
            <figure className="group-media-detail">
              <img src={`${apiOrigin}${grupoSelecionado.midiaUrl}`} alt={`Imagem do grupo muscular ${grupoSelecionado.nome}`} />
              <figcaption>Mídia enviada no cadastro do grupo muscular</figcaption>
            </figure>
          )}
          {exerciciosDoGrupoSelecionado.length === 0 ? (
            <p className="estado-vazio">Ainda não há exercícios cadastrados para este grupo.</p>
          ) : (
            <div className="session-exercise-list">
              {exerciciosDoGrupoSelecionado.map((exercicio, indice) => (
                <button
                  className="session-exercise-button"
                  key={exercicio.id}
                  onClick={() => setExercicioSelecionado(exercicio)}
                  type="button"
                >
                  <span className="planned-index">{String(indice + 1).padStart(2, '0')}</span>
                  <span className="planned-exercise-name">
                    <strong>{exercicio.nome}</strong>
                    <span>{exercicio.descricao || exercicio.grupoMuscular.nome}</span>
                  </span>
                  <span className="difficulty-badge">{nivelEmPortugues(exercicio.nivelDificuldade)}</span>
                  <span className="session-exercise-arrow" aria-hidden="true">›</span>
                </button>
              ))}
            </div>
          )}
        </section>
      ) : (
        <div className="muscle-grid">
          {grupos.map((grupo, indice) => {
            const exerciciosDoGrupo = exercicios.filter((exercicio) => exercicio.grupoMuscular.id === grupo.id);
            return (
              <button className="muscle-card muscle-card-button" key={grupo.id} onClick={() => setGrupoSelecionado(grupo)} type="button">
                {grupo.midiaUrl && <img className="muscle-card-image" src={`${apiOrigin}${grupo.midiaUrl}`} alt={`Imagem do grupo ${grupo.nome}`} />}
                <div className="muscle-card-top">
                  <span className="muscle-index">{String(indice + 1).padStart(2, '0')}</span>
                  <span className="exercise-count">{exerciciosDoGrupo.length} movimentos</span>
                </div>
                <h3>{grupo.nome}</h3>
                <p>{grupo.descricao || 'Grupo usado para organizar os exercícios da ficha.'}</p>
                <div className="exercise-chips">
                  {exerciciosDoGrupo.length === 0 ? <span>Sem exercícios vinculados</span> : (
                    exerciciosDoGrupo.map((exercicio) => <span key={exercicio.id}>{exercicio.nome}</span>)
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {podeGerenciar && <details className="managed-section">
        <summary>Gerenciar grupos musculares <span>{grupos.length} cadastrados</span></summary>
        <div className="managed-content">
          <p>Adicione, edite ou remova grupos. Um grupo com exercícios vinculados não pode ser excluído.</p>
          <GrupoMuscularForm
            key={editando?.id ?? 'novo'}
            grupoEditando={editando}
            onGrupoSalvo={() => {
              setEditando(null);
              void carregarDados();
            }}
          />
          <div className="cabecalho-lista"><h3>Grupos cadastrados</h3></div>
          {carregando ? <p>Carregando grupos musculares…</p> : (
            <GrupoMuscularList grupos={grupos} onEditar={setEditando} onExcluir={excluir} />
          )}
        </div>
      </details>}
    </section>
  );
}

export default GruposMuscularesPage;
