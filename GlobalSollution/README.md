# CareerPath AI

## 📋 Descrição

Aplicação web completa para descoberta de carreiras do futuro usando inteligência artificial. O CareerPath AI ajuda pessoas a descobrirem oportunidades profissionais alinhadas com suas habilidades, interesses e as demandas do mercado de trabalho em constante evolução.

## 📊 Status do Projeto

✅ **Em Desenvolvimento** - Versão 1.0.0

- ✅ Frontend completo e funcional
- ✅ Integração com API Java (em andamento)
- ✅ Deploy na Vercel (pendente)
- ⏳ Vídeo demonstrativo (pendente)

## 📑 Sumário

- [Sobre o Projeto](#-sobre-o-projeto)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Instalação](#-instalação)
- [Como Usar](#-como-usar)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Endpoints ou Rotas Principais](#-endpoints-ou-rotas-principais)
- [Autores e Créditos](#-autores-e-créditos)
- [Screenshots / Demonstração](#-screenshots--demonstração)
- [Contato](#-contato)
- [Links](#-links)

## 🎯 Sobre o Projeto

O **CareerPath AI** é uma plataforma inovadora que utiliza inteligência artificial para conectar pessoas com carreiras do futuro. O projeto foi desenvolvido como parte do Global Solution da FIAP, integrando conhecimentos de Front-End Design Engineering, Domain Driven Design Using Java e Building Relational Database.

### Objetivos

- Democratizar o acesso a informações sobre carreiras do futuro
- Proporcionar recomendações personalizadas baseadas em IA
- Contribuir para os Objetivos de Desenvolvimento Sustentável (ODS) 4, 8, 9 e 10
- Preparar a próxima geração para os desafios do futuro do trabalho

### Funcionalidades Principais

- ✅ Quiz interativo com 5 perguntas sobre preferências profissionais
- ✅ Catálogo com 30+ carreiras do futuro organizadas por categorias
- ✅ Sistema de busca e filtros avançados
- ✅ Recomendações personalizadas baseadas em IA
- ✅ Tema claro/escuro com Context API
- ✅ Design totalmente responsivo (Mobile, Tablet, Desktop)
- ✅ Rotas dinâmicas para detalhes de carreiras
- ✅ Páginas informativas (Sobre, FAQ, Equipe)

## 🚀 Tecnologias Utilizadas

### Frontend
- **React 18** - Biblioteca JavaScript para construção de interfaces
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Vite** - Build tool e dev server de alta performance
- **React Router DOM v6** - Roteamento para Single Page Application
- **TailwindCSS v3** - Framework CSS utility-first para estilização
- **Context API** - Gerenciamento de estado global (Tema)

### Ferramentas de Desenvolvimento
- **ESLint** - Linter para qualidade de código
- **PostCSS** - Processador CSS
- **Autoprefixer** - Adiciona prefixos CSS automaticamente

### Integração
- **API REST Java** - Backend desenvolvido em Domain Driven Design
- **Banco de Dados Relacional** - Integração com banco de dados

## 📦 Instalação

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Git

### Passos para Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/careerpath-ai.git
cd careerpath-ai
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente** (se necessário)
```bash
# Crie um arquivo .env na raiz do projeto
# VITE_API_URL=https://sua-api-java.com
```

4. **Execute o projeto em modo de desenvolvimento**
```bash
npm run dev
```

5. **Acesse a aplicação**
```
http://localhost:5173
```

### Build para Produção

```bash
npm run build
```

O build será gerado na pasta `dist/`.

## 🎮 Como Usar

### Acesso Online

A aplicação está disponível em: **[URL da Vercel será adicionada após deploy]**

### Funcionalidades Disponíveis

1. **Página Inicial (Home)**
   - Apresentação do projeto
   - Estatísticas sobre carreiras
   - Acesso rápido ao Quiz e Catálogo

2. **Quiz de Carreiras**
   - Responda 5 perguntas sobre suas preferências
   - Receba recomendações personalizadas
   - Visualize seu score e carreiras recomendadas

3. **Catálogo de Carreiras**
   - Explore 30+ carreiras do futuro
   - Use filtros por status, categoria e busca
   - Visualize detalhes completos de cada carreira

4. **Páginas Informativas**
   - **Sobre**: Missão, visão e valores do projeto
   - **FAQ**: Perguntas frequentes
   - **Equipe**: Conheça os desenvolvedores

5. **Tema Escuro/Claro**
   - Alterne entre temas usando o botão no header
   - Preferência salva no localStorage

## 📁 Estrutura de Pastas

```
GlobalSollution/
├── public/                 # Arquivos estáticos públicos
│   └── team/              # Fotos dos integrantes
├── src/
│   ├── assets/            # Recursos estáticos (imagens, etc.)
│   │   └── team/          # Fotos dos integrantes
│   ├── components/        # Componentes reutilizáveis
│   │   ├── Accordion.tsx
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   ├── CareerCard.tsx
│   │   ├── FilterBar.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Layout.tsx
│   │   └── SearchInput.tsx
│   ├── contexts/          # Context API
│   │   └── ThemeContext.tsx
│   ├── data/              # Dados estáticos
│   │   ├── careers.ts
│   │   └── quiz.ts
│   ├── pages/             # Páginas da aplicação
│   │   ├── About.tsx
│   │   ├── CareerDetail.tsx
│   │   ├── Careers.tsx
│   │   ├── FAQ.tsx
│   │   ├── Home.tsx
│   │   ├── Quiz.tsx
│   │   ├── Results.tsx
│   │   └── Team.tsx
│   ├── types/             # Definições TypeScript
│   │   ├── career.ts
│   │   ├── quiz.ts
│   │   └── theme.ts
│   ├── utils/             # Funções utilitárias
│   │   ├── filters.ts
│   │   └── quizLogic.ts
│   ├── App.tsx            # Componente principal
│   ├── main.tsx           # Entry point
│   └── index.css          # Estilos globais TailwindCSS
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🛣️ Endpoints ou Rotas Principais

### Rotas da Aplicação

| Rota | Descrição | Componente |
|------|-----------|------------|
| `/` | Página inicial | `Home` |
| `/careers` | Listagem de carreiras | `Careers` |
| `/careers/:id` | Detalhes de uma carreira específica | `CareerDetail` |
| `/quiz` | Quiz interativo | `Quiz` |
| `/results` | Resultados do quiz | `Results` |
| `/team` | Página dos integrantes | `Team` |
| `/about` | Sobre o projeto | `About` |
| `/faq` | Perguntas frequentes | `FAQ` |

### Rotas Dinâmicas

- `/careers/:id` - Rota dinâmica que recebe o ID da carreira como parâmetro
  - Exemplo: `/careers/ml-engineer` mostra detalhes da carreira "Engenheiro ML"

### API Endpoints (Java Backend)

**Nota:** A integração com a API Java será implementada. Os endpoints abaixo são exemplos da estrutura esperada:

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/careers` | Lista todas as carreiras |
| GET | `/api/careers/:id` | Busca carreira por ID |
| POST | `/api/careers` | Cria nova carreira |
| PUT | `/api/careers/:id` | Atualiza carreira existente |
| DELETE | `/api/careers/:id` | Remove carreira |
| POST | `/api/quiz/results` | Salva resultado do quiz |
| GET | `/api/quiz/results/:id` | Busca resultado do quiz |

## 👥 Autores e Créditos

### Equipe de Desenvolvimento

#### João Victor Semente Dias
- **RM:** 562065
- **Turma:** 1TDSPX
- **GitHub:** [@JotaDiasDevs](https://github.com/JotaDiasDevs)
- **Função:** Desenvolvedor Frontend

#### Rodrigo Tiezzi
- **RM:** 562975
- **Turma:** 1TDSPX
- **GitHub:** [@rodrigotiezzi](https://github.com/rodrigotiezzi)
- **Função:** Desenvolvedor Frontend/Backend

#### Christian de Souza Freitas
- **RM:** 566098
- **Turma:** 1TDSPX
- **GitHub:** [@ChrisDeSousaFreitas](https://github.com/ChrisDeSousaFreitas)
- **Função:** Desenvolvedor Frontend

### Contribuições

Este projeto foi desenvolvido como parte do **Global Solution da FIAP**, integrando conhecimentos de:
- Front-End Design Engineering
- Domain Driven Design Using Java
- Building Relational Database

### Agradecimentos

- FIAP - Faculdade de Informática e Administração Paulista
- Professores e orientadores do curso
- Comunidade open source

## 📸 Screenshots / Demonstração

### Página Inicial
![Home Page](screenshots/home.png)

### Quiz Interativo
![Quiz Page](screenshots/quiz.png)

### Catálogo de Carreiras
![Careers Page](screenshots/careers.png)

### Detalhes da Carreira
![Career Detail](screenshots/career-detail.png)

### Tema Escuro
![Dark Theme](screenshots/dark-theme.png)

**Nota:** Screenshots serão adicionados após finalização do projeto.

### Vídeo Demonstrativo

📹 **[Link do vídeo do YouTube será adicionado aqui]**

Vídeo de até 3 minutos apresentando:
- Funcionalidades principais
- Navegação entre páginas
- Sistema de quiz e recomendações
- Responsividade em diferentes dispositivos
- Integração com API Java

## 📞 Contato

### Informações da Equipe

#### João Victor Semente Dias
- **Nome:** João Victor Semente Dias
- **RM:** 562065
- **Turma:** 1TDSPX
- **GitHub:** [github.com/JotaDiasDevs](https://github.com/JotaDiasDevs)
- **Foto:** [Ver foto](src/assets/team/joao-victor.jpg)

#### Rodrigo Tiezzi
- **Nome:** Rodrigo Tiezzi
- **RM:** 562975
- **Turma:** 1TDSPX
- **GitHub:** [github.com/rodrigotiezzi](https://github.com/rodrigotiezzi)
- **Foto:** [Ver foto](src/assets/team/rodrigo-tiezzi.jpg)

#### Christian de Souza Freitas
- **Nome:** Christian de Souza Freitas
- **RM:** 566098
- **Turma:** 1TDSPX
- **GitHub:** [github.com/ChrisDeSousaFreitas](https://github.com/ChrisDeSousaFreitas)
- **Foto:** [Ver foto](src/assets/team/christian-freitas.jpg)

### Contato do Projeto

Para dúvidas, sugestões ou colaborações, entre em contato através do repositório GitHub.

## 🔗 Links

### Repositório GitHub
🔗 **[Link do repositório GitHub será adicionado aqui]**

### Deploy
🌐 **[URL da aplicação na Vercel será adicionada após deploy]**

### Vídeo Demonstrativo
📹 **[Link do vídeo do YouTube será adicionado aqui]**

### API Backend
🔌 **[URL da API Java será adicionada aqui]**

---

## 📄 Licença

Este projeto foi desenvolvido como parte do Global Solution da FIAP e é destinado exclusivamente para fins educacionais.

---

## 🎯 Objetivos de Desenvolvimento Sustentável (ODS)

Este projeto contribui para os seguintes ODS:

- **ODS 4** - Educação de Qualidade: Fornece orientação educacional e profissional
- **ODS 8** - Trabalho Decente e Crescimento Econômico: Conecta pessoas com oportunidades profissionais
- **ODS 9** - Indústria, Inovação e Infraestrutura: Utiliza tecnologia inovadora (IA) para orientação profissional
- **ODS 10** - Redução das Desigualdades: Democratiza o acesso a ferramentas de orientação profissional

---

**Desenvolvido com ❤️ pela equipe Global Solution - FIAP 2024**
