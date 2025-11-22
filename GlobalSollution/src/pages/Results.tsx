import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { careers } from '../data/careers';
import { QuizAnswer } from '../types/quiz';
import { calculateScore, getRecommendedCareers } from '../utils/quizLogic';

export const Results = () => {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [recommendedIds, setRecommendedIds] = useState<string[]>([]);
  
  useEffect(() => {
    const savedAnswers = localStorage.getItem('quizAnswers');
    if (!savedAnswers) {
      navigate('/quiz');
      return;
    }
    
    const answers: QuizAnswer[] = JSON.parse(savedAnswers);
    const calculatedScore = calculateScore(answers);
    const recommended = getRecommendedCareers(answers);
    
    setScore(calculatedScore);
    setRecommendedIds(recommended);
  }, [navigate]);
  
  const recommendedCareers = careers.filter(c => recommendedIds.includes(c.id));
  
  const getMessage = () => {
    if (score >= 80) return 'Excelente! Você está pronto para o futuro!';
    if (score >= 60) return 'Ótimo! Você tem grande potencial!';
    return 'Bom! Continue explorando suas opções!';
  };
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-8 sm:py-12 md:py-16 text-center">
      <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-8 sm:p-12 md:p-16 mb-8 sm:mb-12">
        <div className="font-heading text-5xl sm:text-6xl md:text-7xl font-extrabold text-primary mb-4">
          {score}%
        </div>
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-text-light dark:text-text-dark">
          {getMessage()}
        </h2>
        <p className="font-body text-base sm:text-lg md:text-xl text-textSecondary-light dark:text-textSecondary-dark m-0">
          Com base nas suas respostas, encontramos as carreiras ideais para você
        </p>
      </div>
      
      <section className="mb-8 sm:mb-12">
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-text-light dark:text-text-dark mb-6 sm:mb-8 text-left">
          Carreiras Recomendadas
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {recommendedCareers.map(career => (
            <div
              key={career.id}
              className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="text-5xl mb-4">{career.emoji}</div>
              <h3 className="font-heading text-xl font-bold mb-3 text-text-light dark:text-text-dark">
                {career.title}
              </h3>
              <Badge color={career.categoryColor}>{career.category}</Badge>
            </div>
          ))}
        </div>
      </section>
      
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center flex-wrap mt-8">
        <Link to="/careers">
          <Button size="large">Explorar Todas as Carreiras</Button>
        </Link>
        <Link to="/quiz">
          <Button variant="outline" size="large">Refazer Quiz</Button>
        </Link>
      </div>
    </div>
  );
};
