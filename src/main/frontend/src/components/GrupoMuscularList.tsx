import type { GrupoMuscular } from '../types/GrupoMuscular';
import GrupoMuscularItem from './GrupoMuscularItem';

interface Props {
  grupos: GrupoMuscular[];
  onEditar: (grupo: GrupoMuscular) => void;
  onExcluir: (grupo: GrupoMuscular) => void;
}

export default function GrupoMuscularList({ grupos, onEditar, onExcluir }: Props) {
  if (grupos.length === 0) {
    return <p>Nenhum grupo muscular cadastrado.</p>;
  }

  return (
    <ul>
      {grupos.map((grupo) => (
        <li key={grupo.id}>
          <GrupoMuscularItem grupo={grupo} />
          <div className="acoes">
            <button onClick={() => onEditar(grupo)}>Editar</button>
            <button className="excluir" onClick={() => onExcluir(grupo)}>Excluir</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
