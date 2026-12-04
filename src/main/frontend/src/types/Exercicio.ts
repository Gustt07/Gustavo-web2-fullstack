import type { GrupoMuscular } from './GrupoMuscular';

export type NivelDificuldade = 'FACIL' | 'MEDIO' | 'DIFICIL';

export interface Exercicio {
  id: number;
  nome: string;
  descricao: string;
  midiaUrl?: string | null;
  nivelDificuldade: NivelDificuldade;
  grupoMuscular: GrupoMuscular;
}
