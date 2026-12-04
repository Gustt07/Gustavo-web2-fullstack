import { detalhesExercicios } from '../data/detalhesExercicios';
import { apiOrigin } from '../services/api';

export interface ExercicioDemonstravel {
  nome: string;
  grupoMuscular: string;
  series?: number;
  repeticoes?: string;
  descricao?: string;
  nivelDificuldade?: string;
  midiaUrl?: string | null;
}

interface ExercicioDetalheProps {
  exercicio: ExercicioDemonstravel;
  contexto: string;
  textoVoltar?: string;
  aoVoltar: () => void;
}

function ExercicioDetalhe({ exercicio, contexto, textoVoltar = 'Voltar para a sessão', aoVoltar }: ExercicioDetalheProps) {
  const detalhe = detalhesExercicios[exercicio.nome];
  const demonstracaoEstatica = detalhe?.demonstracao.endsWith('.svg') ?? false;
  const demonstracaoQuadrada = detalhe?.demonstracao.endsWith('.webp') ?? false;
  const origemRepDb = demonstracaoQuadrada;
  const midiaEnviada = exercicio.midiaUrl ? `${apiOrigin}${exercicio.midiaUrl}` : null;
  const demonstracao = midiaEnviada ?? (detalhe ? `/exercises/${detalhe.demonstracao}` : null);

  return (
    <article className="exercise-guide">
      <button className="guide-back" onClick={aoVoltar} type="button">← {textoVoltar}</button>
      <div className="exercise-guide-heading">
        <div>
          <span className="eyebrow">{contexto} · Guia do exercício</span>
          <h4>{exercicio.nome}</h4>
          <p>{exercicio.grupoMuscular}</p>
          {exercicio.descricao && <p className="exercise-description">{exercicio.descricao}</p>}
        </div>
        {exercicio.series && exercicio.repeticoes ? (
          <div className="exercise-prescription">
            <span>{exercicio.series} séries</span>
            <strong>{exercicio.repeticoes} repetições</strong>
          </div>
        ) : exercicio.nivelDificuldade ? (
          <div className="exercise-prescription"><strong>{exercicio.nivelDificuldade}</strong></div>
        ) : null}
      </div>

      {demonstracao ? (
        <div className="exercise-guide-content">
          <figure className={`exercise-demo ${demonstracaoQuadrada && !midiaEnviada ? 'exercise-demo--square' : ''} ${demonstracaoEstatica && !midiaEnviada ? 'exercise-demo--static' : ''} ${midiaEnviada ? 'exercise-demo--uploaded' : ''}`}>
            <img src={demonstracao} alt={`${demonstracaoEstatica ? 'Ilustração da posição' : 'Demonstração do exercício'}: ${exercicio.nome}`} />
            <figcaption>{midiaEnviada ? 'Imagem/GIF enviado no catálogo' : demonstracaoEstatica ? 'Posição isométrica de referência' : origemRepDb ? 'Animação RepDB · CC BY-NC 4.0' : 'Demonstração animada do movimento'}</figcaption>
          </figure>
          {detalhe ? (
            <div className="exercise-instructions">
              <section>
                <h5>Preparação</h5>
                <p>{detalhe.preparacao}</p>
              </section>
              <section>
                <h5>Execução</h5>
                <ol>{detalhe.execucao.map((etapa) => <li key={etapa}>{etapa}</li>)}</ol>
              </section>
              <section>
                <h5>Dicas</h5>
                <ul className="exercise-tips">{detalhe.dicas.map((dica) => <li key={dica}>{dica}</li>)}</ul>
              </section>
            </div>
          ) : (
            <div className="exercise-instructions">
              <section>
                <h5>Demonstração enviada</h5>
                <p>Esta imagem ou GIF foi anexado ao exercício pelo catálogo.</p>
              </section>
            </div>
          )}
        </div>
      ) : <p className="estado-vazio">Este exercício ainda não tem uma demonstração ilustrada cadastrada.</p>}
      {(detalhe || midiaEnviada) && <p className="guide-note">{demonstracaoEstatica && !midiaEnviada ? 'Na prancha, o corpo fica parado: mantenha o alinhamento pelo tempo indicado e encerre a série se perder a postura.' : 'A demonstração é uma referência. Ajuste a carga e a execução ao seu nível e à orientação do professor ou treinador.'}</p>}
    </article>
  );
}

export default ExercicioDetalhe;
