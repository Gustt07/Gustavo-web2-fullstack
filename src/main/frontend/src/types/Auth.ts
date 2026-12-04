export interface TokenResponse {
  token: string;
  tipo: string;
  username: string;
  nome: string;
  perfil: 'DONO' | 'ADMIN' | 'ALUNO';
}
