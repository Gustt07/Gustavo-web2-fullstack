export interface ExercicioPlanejado {
  nome: string;
  grupoMuscular: string;
  series: number;
  repeticoes: string;
}

export interface SessaoTreino {
  dia: string;
  nome: string;
  foco: string;
  exercicios: ExercicioPlanejado[];
}

export interface FichaTreino {
  id: string;
  nome: string;
  divisao: string;
  frequencia: string;
  nivel: string;
  resumo: string;
  sessoes: SessaoTreino[];
}

export const treinosExemplo: FichaTreino[] = [
  {
    id: 'upper-lower',
    nome: 'Upper / Lower',
    divisao: 'Superior e inferior',
    frequencia: '4 dias por semana',
    nivel: 'Intermediário',
    resumo: 'Alterna sessões de tronco e pernas com movimentos compostos e complementares.',
    sessoes: [
      {
        dia: 'Segunda', nome: 'Upper A', foco: 'Peito, costas e braços',
        exercicios: [
          { nome: 'Supino inclinado com halteres', grupoMuscular: 'Peitoral', series: 4, repeticoes: '8–10' },
          { nome: 'Remada curvada com halteres', grupoMuscular: 'Costas', series: 4, repeticoes: '8–10' },
          { nome: 'Puxada supinada na polia', grupoMuscular: 'Costas', series: 3, repeticoes: '8–12' },
          { nome: 'Remada alta com barra EZ', grupoMuscular: 'Ombros', series: 3, repeticoes: '10–12' },
          { nome: 'Rosca direta com halteres', grupoMuscular: 'Bíceps', series: 3, repeticoes: '10–12' },
          { nome: 'Tríceps unilateral na polia', grupoMuscular: 'Tríceps', series: 3, repeticoes: '10–12' },
        ],
      },
      {
        dia: 'Terça', nome: 'Lower A', foco: 'Quadríceps e glúteos',
        exercicios: [
          { nome: 'Agachamento frontal', grupoMuscular: 'Quadríceps', series: 4, repeticoes: '6–8' },
          { nome: 'Afundo reverso com barra', grupoMuscular: 'Quadríceps', series: 3, repeticoes: '8 por perna' },
          { nome: 'Ponte de glúteos', grupoMuscular: 'Glúteos', series: 3, repeticoes: '10–12' },
          { nome: 'Caminhada lateral com elástico', grupoMuscular: 'Glúteos', series: 3, repeticoes: '10–12 passos por lado' },
        ],
      },
      {
        dia: 'Quinta', nome: 'Upper B', foco: 'Peito, costas e ombros',
        exercicios: [
          { nome: 'Crucifixo na máquina', grupoMuscular: 'Peitoral', series: 3, repeticoes: '10–15' },
          { nome: 'Crucifixo declinado com halteres', grupoMuscular: 'Peitoral', series: 3, repeticoes: '10–12' },
          { nome: 'Remada ajoelhada na polia', grupoMuscular: 'Costas', series: 4, repeticoes: '8–12' },
          { nome: 'Barra fixa', grupoMuscular: 'Costas', series: 3, repeticoes: '5–8' },
          { nome: 'Elevação lateral deitada', grupoMuscular: 'Ombros', series: 3, repeticoes: '10–15' },
          { nome: 'Rosca martelo', grupoMuscular: 'Bíceps', series: 3, repeticoes: '10–12' },
        ],
      },
      {
        dia: 'Sexta', nome: 'Lower B', foco: 'Pernas e estabilidade do quadril',
        exercicios: [
          { nome: 'Agachamento frontal no Smith', grupoMuscular: 'Quadríceps', series: 4, repeticoes: '8–10' },
          { nome: 'Agachamento unilateral no caixote', grupoMuscular: 'Quadríceps', series: 3, repeticoes: '8 por perna' },
          { nome: 'Ponte de glúteos', grupoMuscular: 'Glúteos', series: 3, repeticoes: '10–12' },
          { nome: 'Caminhada lateral com elástico', grupoMuscular: 'Glúteos', series: 3, repeticoes: '12 passos por lado' },
        ],
      },
    ],
  },
  {
    id: 'abcd',
    nome: 'Treino ABCD',
    divisao: 'Um foco por sessão',
    frequencia: '4 dias por semana',
    nivel: 'Intermediário',
    resumo: 'Separa empurrar, puxar, pernas e ombros/core em quatro sessões.',
    sessoes: [
      {
        dia: 'Segunda', nome: 'A · Peito e tríceps', foco: 'Empurrar',
        exercicios: [
          { nome: 'Supino inclinado com halteres', grupoMuscular: 'Peitoral', series: 4, repeticoes: '8–10' },
          { nome: 'Crucifixo declinado com halteres', grupoMuscular: 'Peitoral', series: 3, repeticoes: '8–12' },
          { nome: 'Crucifixo na máquina', grupoMuscular: 'Peitoral', series: 3, repeticoes: '10–15' },
          { nome: 'Tríceps unilateral na polia', grupoMuscular: 'Tríceps', series: 3, repeticoes: '10–12 por braço' },
        ],
      },
      {
        dia: 'Terça', nome: 'B · Costas e bíceps', foco: 'Puxar',
        exercicios: [
          { nome: 'Barra fixa', grupoMuscular: 'Costas', series: 4, repeticoes: '5–8' },
          { nome: 'Remada curvada com halteres', grupoMuscular: 'Costas', series: 4, repeticoes: '8–10' },
          { nome: 'Remada ajoelhada na polia', grupoMuscular: 'Costas', series: 3, repeticoes: '8–12' },
          { nome: 'Puxada supinada na polia', grupoMuscular: 'Costas', series: 3, repeticoes: '8–12' },
          { nome: 'Rosca concentrada', grupoMuscular: 'Bíceps', series: 3, repeticoes: '10–12 por braço' },
          { nome: 'Rosca inclinada com halteres', grupoMuscular: 'Bíceps', series: 3, repeticoes: '10–12' },
        ],
      },
      {
        dia: 'Quinta', nome: 'C · Pernas e glúteos', foco: 'Agachamentos e quadril',
        exercicios: [
          { nome: 'Agachamento frontal', grupoMuscular: 'Quadríceps', series: 4, repeticoes: '6–10' },
          { nome: 'Afundo reverso com barra', grupoMuscular: 'Quadríceps', series: 3, repeticoes: '8 por perna' },
          { nome: 'Agachamento unilateral no caixote', grupoMuscular: 'Quadríceps', series: 3, repeticoes: '8 por perna' },
          { nome: 'Ponte de glúteos', grupoMuscular: 'Glúteos', series: 3, repeticoes: '10–12' },
          { nome: 'Caminhada lateral com elástico', grupoMuscular: 'Glúteos', series: 3, repeticoes: '12 passos por lado' },
        ],
      },
      {
        dia: 'Sábado', nome: 'D · Ombros e core', foco: 'Complementos e estabilidade',
        exercicios: [
          { nome: 'Remada alta com barra EZ', grupoMuscular: 'Ombros', series: 3, repeticoes: '10–12' },
          { nome: 'Elevação lateral deitada', grupoMuscular: 'Ombros', series: 3, repeticoes: '10–15 por lado' },
          { nome: 'Ab wheel rollout', grupoMuscular: 'Core', series: 3, repeticoes: '6–10' },
          { nome: 'Crunch no domo de equilíbrio', grupoMuscular: 'Core', series: 3, repeticoes: '10–15' },
          { nome: 'Elevação de joelhos no banco', grupoMuscular: 'Core', series: 3, repeticoes: '10–15' },
        ],
      },
    ],
  },
  {
    id: 'ppl-superior',
    nome: 'Push / Pull + pernas',
    divisao: 'Empurrar, puxar e complemento',
    frequencia: '4 dias por semana',
    nivel: 'Intermediário',
    resumo: 'Agrupa empurradas, puxadas e pernas, com uma sessão superior mais curta.',
    sessoes: [
      {
        dia: 'Segunda', nome: 'Push', foco: 'Peito, ombros e tríceps',
        exercicios: [
          { nome: 'Supino inclinado com halteres', grupoMuscular: 'Peitoral', series: 4, repeticoes: '6–10' },
          { nome: 'Crucifixo na máquina', grupoMuscular: 'Peitoral', series: 3, repeticoes: '10–15' },
          { nome: 'Crucifixo declinado com halteres', grupoMuscular: 'Peitoral', series: 3, repeticoes: '10–12' },
          { nome: 'Remada alta com barra EZ', grupoMuscular: 'Ombros', series: 3, repeticoes: '10–12' },
          { nome: 'Tríceps unilateral na polia', grupoMuscular: 'Tríceps', series: 3, repeticoes: '10–12 por braço' },
        ],
      },
      {
        dia: 'Terça', nome: 'Pull', foco: 'Costas e bíceps',
        exercicios: [
          { nome: 'Barra fixa', grupoMuscular: 'Costas', series: 4, repeticoes: '5–8' },
          { nome: 'Remada curvada com halteres', grupoMuscular: 'Costas', series: 4, repeticoes: '8–10' },
          { nome: 'Remada ajoelhada na polia', grupoMuscular: 'Costas', series: 3, repeticoes: '8–12' },
          { nome: 'Puxada supinada na polia', grupoMuscular: 'Costas', series: 3, repeticoes: '8–12' },
          { nome: 'Rosca martelo', grupoMuscular: 'Bíceps', series: 3, repeticoes: '10–12' },
        ],
      },
      {
        dia: 'Quinta', nome: 'Legs', foco: 'Pernas e glúteos',
        exercicios: [
          { nome: 'Agachamento frontal', grupoMuscular: 'Quadríceps', series: 4, repeticoes: '6–10' },
          { nome: 'Agachamento frontal no Smith', grupoMuscular: 'Quadríceps', series: 3, repeticoes: '8–10' },
          { nome: 'Afundo reverso com barra', grupoMuscular: 'Quadríceps', series: 3, repeticoes: '8 por perna' },
          { nome: 'Ponte de glúteos', grupoMuscular: 'Glúteos', series: 3, repeticoes: '8–12' },
          { nome: 'Caminhada lateral com elástico', grupoMuscular: 'Glúteos', series: 3, repeticoes: '12 passos por lado' },
        ],
      },
      {
        dia: 'Sábado', nome: 'Upper', foco: 'Superior completo',
        exercicios: [
          { nome: 'Supino inclinado com halteres', grupoMuscular: 'Peitoral', series: 3, repeticoes: '8–12' },
          { nome: 'Remada unilateral com kettlebell', grupoMuscular: 'Costas', series: 3, repeticoes: '8–12 por braço' },
          { nome: 'Elevação lateral deitada', grupoMuscular: 'Ombros', series: 3, repeticoes: '10–15 por lado' },
          { nome: 'Rosca direta com halteres', grupoMuscular: 'Bíceps', series: 3, repeticoes: '10–12' },
          { nome: 'Tríceps unilateral na polia', grupoMuscular: 'Tríceps', series: 3, repeticoes: '10–12 por braço' },
        ],
      },
    ],
  },
  {
    id: 'forca-5x',
    nome: 'Força · 5 dias',
    divisao: 'Compostos e cargas altas',
    frequencia: '5 dias por semana',
    nivel: 'Avançado',
    resumo: 'A ficha mais exigente: menos repetições nos movimentos compostos e descanso entre sessões.',
    sessoes: [
      {
        dia: 'Segunda', nome: 'A · Agachamento', foco: 'Força de pernas',
        exercicios: [
          { nome: 'Agachamento frontal', grupoMuscular: 'Quadríceps', series: 5, repeticoes: '3–5' },
          { nome: 'Agachamento frontal no Smith', grupoMuscular: 'Quadríceps', series: 4, repeticoes: '6–8' },
          { nome: 'Afundo reverso com barra', grupoMuscular: 'Quadríceps', series: 3, repeticoes: '6–8 por perna' },
          { nome: 'Ponte de glúteos', grupoMuscular: 'Glúteos', series: 3, repeticoes: '8–10' },
        ],
      },
      {
        dia: 'Terça', nome: 'B · Empurrar', foco: 'Peito e tríceps',
        exercicios: [
          { nome: 'Supino inclinado com halteres', grupoMuscular: 'Peitoral', series: 5, repeticoes: '4–6' },
          { nome: 'Crucifixo na máquina', grupoMuscular: 'Peitoral', series: 3, repeticoes: '8–10' },
          { nome: 'Remada alta com barra EZ', grupoMuscular: 'Ombros', series: 3, repeticoes: '6–8' },
          { nome: 'Tríceps unilateral na polia', grupoMuscular: 'Tríceps', series: 3, repeticoes: '6–8 por braço' },
        ],
      },
      {
        dia: 'Quarta', nome: 'C · Puxar', foco: 'Costas e bíceps',
        exercicios: [
          { nome: 'Barra fixa', grupoMuscular: 'Costas', series: 4, repeticoes: '5–8' },
          { nome: 'Remada curvada com halteres', grupoMuscular: 'Costas', series: 4, repeticoes: '6–8' },
          { nome: 'Remada ajoelhada na polia', grupoMuscular: 'Costas', series: 3, repeticoes: '8–10' },
          { nome: 'Rosca spider com barra EZ', grupoMuscular: 'Bíceps', series: 3, repeticoes: '8–10' },
        ],
      },
      {
        dia: 'Quinta', nome: 'D · Unilateral e core', foco: 'Estabilidade de pernas e tronco',
        exercicios: [
          { nome: 'Agachamento unilateral no caixote', grupoMuscular: 'Quadríceps', series: 4, repeticoes: '6–8 por perna' },
          { nome: 'Caminhada lateral com elástico', grupoMuscular: 'Glúteos', series: 3, repeticoes: '12 passos por lado' },
          { nome: 'Ab wheel rollout', grupoMuscular: 'Core', series: 3, repeticoes: '6–10' },
          { nome: 'Crunch no domo de equilíbrio', grupoMuscular: 'Core', series: 3, repeticoes: '10–12' },
        ],
      },
      {
        dia: 'Sábado', nome: 'E · Corpo inteiro', foco: 'Movimento composto e complementos',
        exercicios: [
          { nome: 'Thruster com barra', grupoMuscular: 'Corpo inteiro', series: 4, repeticoes: '5–8' },
          { nome: 'Puxada supinada na polia', grupoMuscular: 'Costas', series: 3, repeticoes: '6–8' },
          { nome: 'Crucifixo declinado com halteres', grupoMuscular: 'Peitoral', series: 3, repeticoes: '8–10' },
          { nome: 'Rosca martelo', grupoMuscular: 'Bíceps', series: 3, repeticoes: '8–10' },
        ],
      },
    ],
  },
];
