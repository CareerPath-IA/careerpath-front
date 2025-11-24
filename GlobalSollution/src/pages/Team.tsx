// Importar as fotos dos integrantes
import joaoVictorPhoto from '../assets/team/joao-victor.jpg';
import rodrigoTiezziPhoto from '../assets/team/rodrigo-tiezzi.jpg';
import christianFreitasPhoto from '../assets/team/christian-freitas.jpg';

const teamMembers = [
  {
    name: 'João Victor Semente Dias',
    rm: 'RM562065',
    turma: '1TDSPY',
    avatar: '👨‍💻',
    photo: joaoVictorPhoto,
    github: 'https://github.com/JotaDiasDevs',
    linkedin: 'https://www.linkedin.com/in/joão-victor-2778552ba'
  },
  {
    name: 'Rodrigo Tiezzi',
    rm: 'RM562975',
    turma: '1TDSPY',
    avatar: '👨‍💼',
    photo: rodrigoTiezziPhoto,
    github: 'https://github.com/rodrigotiezzi',
    linkedin: 'https://www.linkedin.com/in/rodrigo-tiezzi-97113a357/'
  },
  {
    name: 'Christian de Souza Freitas',
    rm: 'RM566098',
    turma: '1TDSPY',
    avatar: '👨‍🔬',
    photo: christianFreitasPhoto,
    github: 'https://github.com/ChrisDeSousaFreitas',
    linkedin: 'https://www.linkedin.com/in/christian-de-sousa-freitas-84818a357?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
  }
];

export const Team = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-8 sm:py-12 md:py-16">
      <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-text-light dark:text-text-dark">
        Nossa Equipe
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6 sm:p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            {/* Foto do integrante */}
            <div className="mb-4 flex justify-center">
              {member.photo ? (
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-primary/20 shadow-lg"
                  onError={(e) => {
                    // Fallback para emoji se a imagem não carregar
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      const emoji = document.createElement('div');
                      emoji.className = 'text-6xl sm:text-7xl';
                      emoji.textContent = member.avatar;
                      parent.appendChild(emoji);
                    }
                  }}
                />
              ) : (
                <div className="text-6xl sm:text-7xl">{member.avatar}</div>
              )}
            </div>
            
            <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-text-light dark:text-text-dark">
              {member.name}
            </h3>
            <p className="font-body text-sm sm:text-base text-textSecondary-light dark:text-textSecondary-dark my-1">
              RM: {member.rm}
            </p>
            <p className="font-body text-sm sm:text-base text-textSecondary-light dark:text-textSecondary-dark my-1">
              Turma: {member.turma}
            </p>

                        <div className="flex justify-center mt-4">
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 border-2 border-border-light dark:border-border-dark rounded-lg bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark no-underline font-body text-sm font-semibold transition-all duration-300 hover:border-primary hover:bg-primary/20 hover:text-primary flex items-center gap-2"
              >
                
                <span>LinkedIn</span>
              </a>
              
            </div>

            <div className="flex justify-center mt-4">
              <a
                href={member.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 border-2 border-border-light dark:border-border-dark rounded-lg bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark no-underline font-body text-sm font-semibold transition-all duration-300 hover:border-primary hover:bg-primary/20 hover:text-primary flex items-center gap-2"
              >
                <span>GitHub</span>
              </a>
              
            </div>
            
          </div>
        ))}
      </div>
    </div>
    
    
  );
};
