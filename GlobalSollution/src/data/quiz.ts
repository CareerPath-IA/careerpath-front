import { QuizQuestion } from '../types/quiz';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Como você se sente com tecnologia?',
    options: [
      { id: 'q1-o1', text: 'Não é minha praia', value: 1 },
      { id: 'q1-o2', text: 'Estou aprendendo', value: 2 },
      { id: 'q1-o3', text: 'Estou me virando bem', value: 3 },
      { id: 'q1-o4', text: 'Sou um expert', value: 4 }
    ]
  },
  {
    id: 'q2',
    question: 'Qual sua prioridade?',
    options: [
      { id: 'q2-o1', text: 'Ganhar bem', value: 4 },
      { id: 'q2-o2', text: 'Ajudar pessoas', value: 3 },
      { id: 'q2-o3', text: 'Fazer diferença', value: 2 },
      { id: 'q2-o4', text: 'Equilíbrio vida-trabalho', value: 1 }
    ]
  },
  {
    id: 'q3',
    question: 'Como lida com dados?',
    options: [
      { id: 'q3-o1', text: 'Evito', value: 1 },
      { id: 'q3-o2', text: 'Consigo trabalhar', value: 2 },
      { id: 'q3-o3', text: 'Gosto de analisar', value: 3 },
      { id: 'q3-o4', text: 'Adoro explorar', value: 4 }
    ]
  },
  {
    id: 'q4',
    question: 'Estilo de comunicação?',
    options: [
      { id: 'q4-o1', text: 'Tímido', value: 1 },
      { id: 'q4-o2', text: 'Equilibrado', value: 2 },
      { id: 'q4-o3', text: 'Comunicativo', value: 3 },
      { id: 'q4-o4', text: 'Extrovertido', value: 4 }
    ]
  },
  {
    id: 'q5',
    question: 'O que emociona?',
    options: [
      { id: 'q5-o1', text: 'Resolver problemas', value: 4 },
      { id: 'q5-o2', text: 'Criar coisas novas', value: 3 },
      { id: 'q5-o3', text: 'Ajudar outros', value: 2 },
      { id: 'q5-o4', text: 'Liderar equipes', value: 1 }
    ]
  }
];

