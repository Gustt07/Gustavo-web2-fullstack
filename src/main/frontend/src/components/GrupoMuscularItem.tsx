import type { GrupoMuscular } from '../types/GrupoMuscular';
import { apiOrigin } from '../services/api';

export default function GrupoMuscularItem({ grupo }: { grupo: GrupoMuscular }) {
  return (
    <div className="catalog-item">
      {grupo.midiaUrl && <img className="catalog-item-image" src={`${apiOrigin}${grupo.midiaUrl}`} alt={`Imagem do grupo ${grupo.nome}`} />}
      <div>
        <strong>{grupo.nome}</strong>
        {grupo.descricao && <p>{grupo.descricao}</p>}
        {grupo.midiaUrl && <small className="media-badge">Imagem/GIF anexado</small>}
      </div>
    </div>
  );
}
