import type { Exercicio } from '../types/Exercicio';
import ExercicioItem from './ExercicioItem';

interface Props {
  exercicios: Exercicio[];
  onEditar: (exercicio: Exercicio) => void;
  onExcluir: (exercicio: Exercicio) => void;
}

export default function ExercicioList({ exercicios, onEditar, onExcluir }: Props) {
  if (exercicios.length === 0) {
    return <p>Nenhum exercício cadastrado.</p>;
  }

  return (
    <ul>
      {exercicios.map((exercicio) => (
        <li key={exercicio.id}>
          <ExercicioItem exercicio={exercicio} />
          <div className="acoes">
            <button onClick={() => onEditar(exercicio)}>Editar</button>
            <button className="excluir" onClick={() => onExcluir(exercicio)}>Excluir</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
