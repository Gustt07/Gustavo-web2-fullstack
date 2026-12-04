import { apiOrigin } from '../services/api';
import type { Produto } from '../types/Produto';

interface Props {
  produto: Produto;
  className?: string;
}

const nomeCurtoCategoria: Record<string, string> = {
  Proteínas: 'WHEY',
  Creatina: 'CREATINA',
  'Pré-treino': 'ENERGIA',
  Termogênico: 'THERMO',
  Desempenho: 'PERFORMANCE',
  Recuperação: 'RECUPERAÇÃO',
  'Bem-estar': 'VITAMINAS',
  Alimentação: 'NUTRIÇÃO',
  Acessórios: 'TREINO',
  Outros: 'WEBGYM',
};

export default function ProdutoImagem({ produto, className = '' }: Props) {
  return (
    <div className={`product-art ${className}`}>
      {produto.midiaUrl ? (
        <img src={`${apiOrigin}${produto.midiaUrl}`} alt={`Imagem de ${produto.nome}`} />
      ) : (
        <div className={`product-art-placeholder product-art-${produto.categoria.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}`} aria-label={`Imagem ilustrativa de ${produto.categoria}`}>
          <span className="product-art-brand">WG</span>
          <strong>{nomeCurtoCategoria[produto.categoria] ?? produto.categoria}</strong>
          <small>WEBGYM STORE</small>
        </div>
      )}
    </div>
  );
}
