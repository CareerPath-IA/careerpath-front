import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export const Home = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24">
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 xl:py-32 text-center bg-gradient-to-br from-primary to-secondary rounded-b-[32px] mb-12 sm:mb-16 md:mb-20 text-white">
        <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold mb-6 leading-tight">
          O Futuro do Trabalho Começa AGORA
        </h1>
        <p className="font-body text-base sm:text-lg md:text-xl lg:text-2xl mb-8 opacity-95">
          Descubra sua carreira ideal com inteligência artificial e dados reais do mercado
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
          <Link to="/quiz">
            <Button size="large">Fazer Quiz</Button>
          </Link>
          <Link to="/careers">
            <Button 
              variant="outline" 
              size="large" 
              className="bg-white/20 text-white border-white hover:bg-white/30"
            >
              Ver Profissões
            </Button>
          </Link>
        </div>
      </section>
      
      <section className="mb-12 sm:mb-16 md:mb-20 lg:mb-24">
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-text-light dark:text-text-dark">
          Como Funciona
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6 sm:p-8 md:p-10 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="text-4xl sm:text-5xl md:text-6xl mb-4">📝</div>
            <h3 className="font-heading text-lg sm:text-xl md:text-2xl font-bold mb-3 text-text-light dark:text-text-dark">
              Responda Quiz
            </h3>
            <p className="font-body text-sm sm:text-base text-textSecondary-light dark:text-textSecondary-dark m-0 leading-relaxed">
              Responda 5 perguntas simples sobre suas preferências, habilidades e objetivos profissionais
            </p>
          </div>
          <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6 sm:p-8 md:p-10 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="text-4xl sm:text-5xl md:text-6xl mb-4">🤖</div>
            <h3 className="font-heading text-lg sm:text-xl md:text-2xl font-bold mb-3 text-text-light dark:text-text-dark">
              IA Analisa
            </h3>
            <p className="font-body text-sm sm:text-base text-textSecondary-light dark:text-textSecondary-dark m-0 leading-relaxed">
              Nossa inteligência artificial analisa suas respostas e cruza com dados reais do mercado de trabalho
            </p>
          </div>
          <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6 sm:p-8 md:p-10 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="text-4xl sm:text-5xl md:text-6xl mb-4">🎯</div>
            <h3 className="font-heading text-lg sm:text-xl md:text-2xl font-bold mb-3 text-text-light dark:text-text-dark">
              Recomendações
            </h3>
            <p className="font-body text-sm sm:text-base text-textSecondary-light dark:text-textSecondary-dark m-0 leading-relaxed">
              Receba recomendações personalizadas de carreiras alinhadas com seu perfil e o futuro do trabalho
            </p>
          </div>
        </div>
      </section>
      
      <section className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-8 sm:p-12 md:p-16 lg:p-20 mb-12 sm:mb-16 md:mb-20">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-12 text-center">
          <div>
            <div className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary mb-2">
              30+
            </div>
            <div className="font-body text-sm sm:text-base md:text-lg text-textSecondary-light dark:text-textSecondary-dark font-semibold">
              Profissões
            </div>
          </div>
          <div>
            <div className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary mb-2">
              170M
            </div>
            <div className="font-body text-sm sm:text-base md:text-lg text-textSecondary-light dark:text-textSecondary-dark font-semibold">
              Novos Empregos
            </div>
          </div>
          <div>
            <div className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary mb-2">
              85%
            </div>
            <div className="font-body text-sm sm:text-base md:text-lg text-textSecondary-light dark:text-textSecondary-dark font-semibold">
              Precisão
            </div>
          </div>
          <div>
            <div className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary mb-2">
              4
            </div>
            <div className="font-body text-sm sm:text-base md:text-lg text-textSecondary-light dark:text-textSecondary-dark font-semibold">
              ODS
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
