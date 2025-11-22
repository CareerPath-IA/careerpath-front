import { QuizAnswer } from '../types/quiz';
import { careers } from '../data/careers';

export const calculateScore = (answers: QuizAnswer[]): number => {
  const totalValue = answers.reduce((sum, answer) => sum + answer.value, 0);
  const maxValue = answers.length * 4;
  return Math.round((totalValue / maxValue) * 100);
};

export const getRecommendedCareers = (answers: QuizAnswer[]): string[] => {
  const score = calculateScore(answers);
  
  // Lógica de recomendação baseada no score e respostas
  let recommended: string[] = [];
  
  // Score alto (80-100): carreiras emergentes de alta demanda
  if (score >= 80) {
    recommended = careers
      .filter(c => c.status === 'Emergente' && c.demand === 'Alta')
      .sort((a, b) => b.growth - a.growth)
      .slice(0, 5)
      .map(c => c.id);
  }
  // Score médio-alto (60-79): mix de emergentes e estáveis
  else if (score >= 60) {
    recommended = careers
      .filter(c => c.demand === 'Alta' || c.demand === 'Média')
      .sort((a, b) => b.growth - a.growth)
      .slice(0, 5)
      .map(c => c.id);
  }
  // Score médio (40-59): carreiras estáveis
  else if (score >= 40) {
    recommended = careers
      .filter(c => c.status === 'Estável')
      .sort((a, b) => b.growth - a.growth)
      .slice(0, 5)
      .map(c => c.id);
  }
  // Score baixo (<40): carreiras com menor barreira de entrada
  else {
    recommended = careers
      .filter(c => c.education === 'Ensino Médio' || c.education === 'Técnico')
      .sort((a, b) => b.growth - a.growth)
      .slice(0, 5)
      .map(c => c.id);
  }
  
  // Se não tiver 5, completa com as mais populares
  if (recommended.length < 5) {
    const remaining = careers
      .filter(c => !recommended.includes(c.id))
      .sort((a, b) => b.growth - a.growth)
      .slice(0, 5 - recommended.length)
      .map(c => c.id);
    recommended = [...recommended, ...remaining];
  }
  
  return recommended.slice(0, 5);
};

