import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import ProdutoImagem from '../components/ProdutoImagem';
import api from '../services/api';
import { errorMessage } from '../services/errorMessage';
import type { Produto } from '../types/Produto';

function formatarPreco(preco: number) {
  return preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function ProdutosPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todas');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const carregarProdutos = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      const resposta = await api.get<Produto[]>('/produtos');
      setProdutos(resposta.data);
    } catch (erroAoCarregar) {
      setErro(errorMessage(erroAoCarregar, 'Não foi possível carregar a loja da academia.'));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    void carregarProdutos();
  }, [carregarProdutos]);

  const categorias = useMemo(
    () => ['Todas', ...new Set(produtos.map((produto) => produto.categoria))],
    [produtos],
  );
  const produtosVisiveis = categoriaAtiva === 'Todas'
    ? produtos
    : produtos.filter((produto) => produto.categoria === categoriaAtiva);

  return (
    <section className="panel page-panel products-page">
      <div className="page-heading products-heading">
        <div>
          <span className="eyebrow">Loja da academia</span>
          <h2>Produtos</h2>
          <p>Consulte preços, disponibilidade e informações dos suplementos e acessórios.</p>
        </div>
        <span className="store-mode">Consulta de produtos</span>
      </div>

      {erro && <p className="erro" role="alert">{erro}</p>}
      {carregando ? <p className="estado-vazio">Carregando produtos…</p> : produtos.length === 0 ? (
        <p className="estado-vazio">Nenhum produto disponível no catálogo.</p>
      ) : (
        <>
          <div className="product-category-tabs" role="tablist" aria-label="Categorias de produtos">
            {categorias.map((categoria) => (
              <button
                className={categoria === categoriaAtiva ? 'active' : ''}
                key={categoria}
                type="button"
                role="tab"
                aria-selected={categoria === categoriaAtiva}
                onClick={() => setCategoriaAtiva(categoria)}
              >
                {categoria}
              </button>
            ))}
          </div>

          {produtosVisiveis.length === 0 ? (
            <p className="estado-vazio">Não há produtos nessa categoria.</p>
          ) : (
            <div className="product-grid">
              {produtosVisiveis.map((produto) => (
                <Link className="product-card" key={produto.id} to={'/produtos/' + produto.id}>
                  <ProdutoImagem produto={produto} className="product-card-art" />
                  <div className="product-card-info">
                    <span className="product-category-label">{produto.categoria}</span>
                    <h3>{produto.nome}</h3>
                    <strong className="product-price">{formatarPreco(produto.preco)}</strong>
                    <p>{produto.descricao}</p>
                    <div className={'product-stock ' + (produto.quantidadeEstoque === 0 ? 'product-stock--empty' : '')}>
                      {produto.quantidadeEstoque === 0 ? 'Sem estoque' : produto.quantidadeEstoque + ' unidades em estoque'}
                    </div>
                    <span className="product-open">Ver detalhes <b>↗</b></span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default ProdutosPage;
