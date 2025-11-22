import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { quizQuestions } from '../data/quiz';
import { QuizAnswer } from '../types/quiz';

export const Quiz = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  
  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
  const isLastQuestion = currentQuestion === quizQuestions.length - 1;
  const currentAnswer = answers.find(a => a.questionId === question.id);
  
  const handleOptionSelect = (optionId: string, value: number) => {
    const newAnswer: QuizAnswer = {
      questionId: question.id,
      optionId,
      value
    };
    
    const updatedAnswers = answers.filter(a => a.questionId !== question.id);
    setAnswers([...updatedAnswers, newAnswer]);
  };
  
  const handleNext = () => {
    if (isLastQuestion) {
      localStorage.setItem('quizAnswers', JSON.stringify(answers));
      navigate('/results');
    } else {
      setCurrentQuestion(prev => prev + 1);
    }
  };
  
  const handlePrevious = () => {
    setCurrentQuestion(prev => prev - 1);
  };
  
  const canProceed = currentAnswer !== undefined;
  
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-8 sm:py-12 md:py-16">
      <div className="w-full h-2 sm:h-3 bg-border-light dark:bg-border-dark rounded-full overflow-hidden mb-6 sm:mb-8">
        <div
          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <div className="font-body text-sm sm:text-base md:text-lg text-textSecondary-light dark:text-textSecondary-dark mb-4 sm:mb-6 font-semibold">
        Pergunta {currentQuestion + 1} de {quizQuestions.length}
      </div>
      
      <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6 sm:p-8 md:p-10 lg:p-12 mb-6 sm:mb-8">
        <h2 className="font-heading text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-text-light dark:text-text-dark">
          {question.question}
        </h2>
        <div className="flex flex-col gap-3 sm:gap-4">
          {question.options.map(option => (
            <button
              key={option.id}
              onClick={() => handleOptionSelect(option.id, option.value)}
              className={`
                p-4 sm:p-5 md:p-6 text-sm sm:text-base md:text-lg text-left rounded-lg font-body font-semibold transition-all duration-300
                ${currentAnswer?.optionId === option.id
                  ? 'border-2 border-primary bg-primary/20 text-text-light dark:text-text-dark'
                  : 'border-2 border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark hover:border-primary hover:bg-primary/20'
                }
              `.trim().replace(/\s+/g, ' ')}
            >
              {option.text}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="w-full sm:w-auto"
        >
          ← Anterior
        </Button>
        <Button
          onClick={handleNext}
          disabled={!canProceed}
          className="w-full sm:w-auto"
        >
          {isLastQuestion ? 'Finalizar' : 'Próximo →'}
        </Button>
      </div>
    </div>
  );
};
