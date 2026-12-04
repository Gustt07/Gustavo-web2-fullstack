export interface Produto {
  id: number;
  nome: string;
  descricao: string;
  descricaoDetalhada: string;
  categoria: string;
  preco: number;
  quantidadeEstoque: number;
  midiaUrl?: string | null;
}
