import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { careers } from '../data/careers';

export const CareerDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const career = careers.find(c => c.id === id);
  
  if (!career) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-8 sm:py-12 md:py-16">
        <div className="text-center py-16 sm:py-20 px-4 sm:px-6">
          <div className="text-6xl sm:text-7xl mb-4">🔍</div>
          <p className="font-body text-lg sm:text-xl md:text-2xl text-textSecondary-light dark:text-textSecondary-dark mb-6">
            Carreira não encontrada
          </p>
          <Button onClick={() => navigate('/careers')}>
            Voltar para Carreiras
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-8 sm:py-12 md:py-16">
      <Link
        to="/careers"
        className="inline-flex items-center gap-2 mb-4 sm:mb-6 text-sm sm:text-base md:text-lg text-textSecondary-light dark:text-textSecondary-dark no-underline font-body font-semibold transition-colors duration-300 hover:text-primary"
      >
        ← Voltar para Carreiras
      </Link>
      
      <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6 sm:p-8 md:p-10 lg:p-12 xl:p-16 mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none">{career.emoji}</div>
          <div className="flex-1">
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3 sm:mb-4 text-text-light dark:text-text-dark">
              {career.title}
            </h1>
            <p className="font-body text-base sm:text-lg md:text-xl mb-4 sm:mb-6 text-textSecondary-light dark:text-textSecondary-dark leading-relaxed">
              {career.description}
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-4 sm:mb-6">
              <Badge color={career.categoryColor}>{career.category}</Badge>
              <Badge variant="status">{career.status}</Badge>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs sm:text-sm text-textSecondary-light dark:text-textSecondary-dark font-semibold uppercase tracking-wide">
              Demanda
            </span>
            <span className="text-base sm:text-lg md:text-xl text-text-light dark:text-text-dark font-bold">
              {career.demand}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs sm:text-sm text-textSecondary-light dark:text-textSecondary-dark font-semibold uppercase tracking-wide">
              Educação
            </span>
            <span className="text-base sm:text-lg md:text-xl text-text-light dark:text-text-dark font-bold">
              {career.education}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs sm:text-sm text-textSecondary-light dark:text-textSecondary-dark font-semibold uppercase tracking-wide">
              Salário
            </span>
            <span className="text-base sm:text-lg md:text-xl text-text-light dark:text-text-dark font-bold">
              {career.salary}
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs sm:text-sm text-textSecondary-light dark:text-textSecondary-dark font-semibold uppercase tracking-wide">
              Crescimento
            </span>
            <span className="text-base sm:text-lg md:text-xl text-text-light dark:text-text-dark font-bold">
              +{career.growth}%
            </span>
          </div>
        </div>
        
        <section className="mb-6 sm:mb-8">
          <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-text-light dark:text-text-dark">
            Habilidades Necessárias
          </h2>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {career.skills.map((skill, index) => (
              <span
                key={index}
                className="text-xs sm:text-sm md:text-base px-3 sm:px-4 py-2 sm:py-3 bg-border-light dark:bg-border-dark text-text-light dark:text-text-dark rounded-lg font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
        <Link to="/quiz" className="w-full sm:w-auto">
          <Button className="w-full sm:w-auto">Fazer Quiz</Button>
        </Link>
        <Link to="/careers" className="w-full sm:w-auto">
          <Button variant="outline" className="w-full sm:w-auto">Ver Outras Carreiras</Button>
        </Link>
      </div>
    </div>
  );
};
