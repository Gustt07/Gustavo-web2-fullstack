export interface Usuario {
  id: number;
  nome: string;
  username: string;
  email: string;
  perfil: 'DONO' | 'ADMIN' | 'ALUNO';
}
