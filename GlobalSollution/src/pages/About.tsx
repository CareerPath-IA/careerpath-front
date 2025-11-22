export const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-8 sm:py-12 md:py-16">
      <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-text-light dark:text-text-dark">
        Sobre o CareerPath AI
      </h1>
      
      <section className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6 sm:p-8 mb-6 sm:mb-8">
        <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-primary mb-4">
          Missão
        </h2>
        <p className="font-body text-base sm:text-lg text-text-light dark:text-text-dark leading-relaxed m-0">
          Democratizar o acesso a informações sobre carreiras do futuro, ajudando pessoas a descobrirem 
          oportunidades profissionais alinhadas com suas habilidades, interesses e as demandas do mercado 
          de trabalho em constante evolução. Utilizamos inteligência artificial e dados reais para 
          proporcionar recomendações precisas e personalizadas.
        </p>
      </section>
      
      <section className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6 sm:p-8 mb-6 sm:mb-8">
        <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-primary mb-4">
          Visão
        </h2>
        <p className="font-body text-base sm:text-lg text-text-light dark:text-text-dark leading-relaxed m-0">
          Ser a plataforma líder em orientação profissional e descoberta de carreiras, contribuindo 
          para a redução do desemprego e subemprego através da conexão inteligente entre pessoas e 
          oportunidades. Visamos impactar milhões de vidas, preparando a próxima geração para os 
          desafios e oportunidades do futuro do trabalho.
        </p>
      </section>
      
      <section className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6 sm:p-8">
        <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-primary mb-4">
          Valores
        </h2>
        <p className="font-body text-base sm:text-lg text-text-light dark:text-text-dark leading-relaxed m-0">
          <strong>Inovação:</strong> Utilizamos tecnologia de ponta para oferecer soluções inovadoras 
          e eficazes.<br /><br />
          <strong>Precisão:</strong> Baseamos nossas recomendações em dados reais e análises 
          científicas do mercado de trabalho.<br /><br />
          <strong>Acessibilidade:</strong> Acreditamos que todos devem ter acesso a ferramentas de 
          orientação profissional de qualidade.<br /><br />
          <strong>Sustentabilidade:</strong> Contribuímos para os Objetivos de Desenvolvimento 
          Sustentável (ODS), especialmente os ODS 4 (Educação de Qualidade), 8 (Trabalho Decente), 
          9 (Indústria, Inovação e Infraestrutura) e 10 (Redução das Desigualdades).
        </p>
      </section>
    </div>
  );
};
