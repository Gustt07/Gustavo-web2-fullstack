import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import ProdutoImagem from '../components/ProdutoImagem';
import api from '../services/api';
import { errorMessage } from '../services/errorMessage';
import type { Produto } from '../types/Produto';

function ProdutoDetalhePage() {
  const { id } = useParams();
  const [produto, setProduto] = useState<Produto | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarProduto() {
      setCarregando(true);
      setErro('');
      try {
        const resposta = await api.get<Produto>('/produtos/' + id);
        setProduto(resposta.data);
      } catch (erroAoCarregar) {
        setErro(errorMessage(erroAoCarregar, 'Não foi possível carregar esse produto.'));
      } finally {
        setCarregando(false);
      }
    }
    void carregarProduto();
  }, [id]);

  if (carregando) {
    return <section className="panel page-panel"><p className="estado-vazio">Carregando produto…</p></section>;
  }

  if (!produto) {
    return (
      <section className="panel page-panel">
        <Link className="guide-back product-back-link" to="/produtos">← Voltar à loja</Link>
        <p className="erro" role="alert">{erro || 'Produto não encontrado.'}</p>
      </section>
    );
  }

  return (
    <section className="panel page-panel product-detail-page">
      <Link className="guide-back product-back-link" to="/produtos">← Voltar à loja</Link>
      {erro && <p className="erro" role="alert">{erro}</p>}
      <div className="product-detail-layout">
        <ProdutoImagem produto={produto} className="product-detail-art" />
        <div className="product-detail-info">
          <span className="eyebrow">{produto.categoria}</span>
          <h2>{produto.nome}</h2>
          <strong className="product-detail-price">
            {produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </strong>
          <p className="product-detail-description">{produto.descricao || 'Consulte a equipe da academia para mais informações sobre este produto.'}</p>
          <div className={'product-stock product-stock--detail ' + (produto.quantidadeEstoque === 0 ? 'product-stock--empty' : '')}>
            {produto.quantidadeEstoque === 0 ? 'Sem estoque no momento' : produto.quantidadeEstoque + ' unidades disponíveis'}
          </div>
          <div className="product-detail-note">
            <strong>Disponibilidade</strong>
            <span>O estoque e o valor são informativos. Consulte a recepção da academia para a compra.</span>
          </div>
          <section className="product-detail-story">
            <h3>Sobre o produto</h3>
            <p>{produto.descricaoDetalhada || 'Consulte o rótulo para conhecer os ingredientes, as informações nutricionais e as orientações do fabricante.'}</p>
          </section>
        </div>
      </div>
    </section>
  );
}

export default ProdutoDetalhePage;
