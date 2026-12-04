import axios from 'axios';

export function errorMessage(erro: unknown, mensagemPadrao: string): string {
  if (axios.isAxiosError<{ mensagem?: string }>(erro)) {
    return erro.response?.data?.mensagem ?? mensagemPadrao;
  }
  return erro instanceof Error ? erro.message : mensagemPadrao;
}
