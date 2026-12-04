import type { Exercicio } from '../types/Exercicio';
import { apiOrigin } from '../services/api';

const rotuloDificuldade = {
  FACIL: 'Fácil',
  MEDIO: 'Médio',
  DIFICIL: 'Difícil',
};

export default function ExercicioItem({ exercicio }: { exercicio: Exercicio }) {
  return (
    <div className="catalog-item">
      {exercicio.midiaUrl && <img className="catalog-item-image" src={`${apiOrigin}${exercicio.midiaUrl}`} alt={`Demonstração: ${exercicio.nome}`} />}
      <div>
        <strong>{exercicio.nome}</strong>
        {exercicio.descricao && <p>{exercicio.descricao}</p>}
        <span>{exercicio.grupoMuscular.nome} · {rotuloDificuldade[exercicio.nivelDificuldade]}</span>
        {exercicio.midiaUrl && <small className="media-badge">Imagem/GIF anexado</small>}
      </div>
    </div>
  );
}
