// Base interface para opções selecionáveis
export interface Selectable {
  id: string;
  text: string;
}

// Interface para itens com valor numérico
export interface WithValue {
  value: number;
}

// Intersection Type: Combina Selectable e WithValue para QuizOption
export type QuizOption = Selectable & WithValue;

// Interface base para perguntas
export interface QuestionBase {
  id: string;
  question: string;
}

// Interface para perguntas com opções
export interface WithOptions {
  options: QuizOption[];
}

// Intersection Type: Combina QuestionBase e WithOptions para QuizQuestion
export type QuizQuestion = QuestionBase & WithOptions;

// Interface para respostas de quiz
export interface QuizAnswer {
  questionId: string;
  optionId: string;
  value: number;
}

// Interface para resultados de quiz
export interface QuizResult {
  score: number;
  careers: string[];
}

// Union Type para estado do quiz
export type QuizState = 'not-started' | 'in-progress' | 'completed' | 'reviewing';

// Tipo para progresso do quiz
export interface QuizProgress {
  currentQuestion: number;
  totalQuestions: number;
  answeredQuestions: number;
  percentage: number;
}

// Intersection Type: Combina QuizResult com informações adicionais
export type QuizResultWithDetails = QuizResult & {
  answers: QuizAnswer[];
  timestamp: Date;
  state: QuizState;
  progress: QuizProgress;
};

// Union Type para tipos de perguntas
export type QuestionType = 'multiple-choice' | 'rating' | 'boolean';

// Tipo estendido para perguntas com metadados
export type QuizQuestionExtended = QuizQuestion & {
  type: QuestionType;
  category?: string;
  weight?: number;
};

