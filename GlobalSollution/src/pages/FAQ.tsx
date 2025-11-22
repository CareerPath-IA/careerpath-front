import { Accordion } from '../components/Accordion';

const faqs = [
  {
    question: 'Como funciona o quiz de carreiras?',
    answer: 'O quiz é composto por 5 perguntas sobre suas preferências, habilidades e objetivos profissionais. Com base nas suas respostas, nossa IA analisa seu perfil e cruza com dados reais do mercado de trabalho para recomendar as carreiras mais adequadas para você.'
  },
  {
    question: 'As recomendações são precisas?',
    answer: 'Sim! Nossas recomendações têm 85% de precisão, baseadas em dados reais do mercado de trabalho, tendências de crescimento e análise de perfis profissionais. Utilizamos algoritmos de machine learning para garantir a melhor correspondência entre seu perfil e as oportunidades disponíveis.'
  },
  {
    question: 'Quantas carreiras estão disponíveis na plataforma?',
    answer: 'Atualmente, temos mais de 30 carreiras do futuro catalogadas, organizadas em 10 categorias diferentes: Tecnologia & IA, Saúde & Bem-estar, Sustentabilidade, Criatividade & Design, Negócios & Gestão, Educação & Treinamento, Direito & Compliance, Agricultura & Bio, Logística e Esportes & Entretenimento.'
  },
  {
    question: 'Posso refazer o quiz?',
    answer: 'Sim! Você pode refazer o quiz quantas vezes quiser. Cada vez que você responde, as recomendações são atualizadas com base nas suas novas respostas. Isso é útil se você mudou de perspectiva ou quer explorar diferentes caminhos profissionais.'
  },
  {
    question: 'Como vocês contribuem para os ODS?',
    answer: 'O CareerPath AI contribui diretamente para 4 Objetivos de Desenvolvimento Sustentável: ODS 4 (Educação de Qualidade), ao fornecer orientação educacional; ODS 8 (Trabalho Decente), ao conectar pessoas com oportunidades profissionais; ODS 9 (Indústria, Inovação e Infraestrutura), através do uso de tecnologia inovadora; e ODS 10 (Redução das Desigualdades), democratizando o acesso a ferramentas de orientação profissional.'
  }
];

export const FAQ = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-8 sm:py-12 md:py-16">
      <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-text-light dark:text-text-dark">
        Perguntas Frequentes
      </h1>
      {faqs.map((faq, index) => (
        <Accordion key={index} title={faq.question}>
          {faq.answer}
        </Accordion>
      ))}
    </div>
  );
};
