export type CareerStatus = 'Todas' | 'Emergente' | 'Estável';

export type DemandLevel = 'Alta' | 'Média' | 'Baixa';

export type EducationLevel = 'Ensino Médio' | 'Técnico' | 'Superior' | 'Pós-graduação';

// Base interface para entidades com identificação
export interface Identifiable {
  id: string;
}

// Interface para itens com metadados
export interface WithMetadata {
  emoji: string;
  title: string;
  description: string;
}

// Interface para informações de mercado
export interface MarketInfo {
  demand: DemandLevel;
  education: EducationLevel;
  salary: string;
  growth: number;
}

// Interface para categorização
export interface Categorizable {
  category: string;
  categoryColor: string;
  status: 'Emergente' | 'Estável';
}

// Interface para habilidades
export interface WithSkills {
  skills: string[];
}

// Intersection Type: Combina múltiplas interfaces para criar o tipo Career completo
export type Career = Identifiable & 
  WithMetadata & 
  Categorizable & 
  MarketInfo & 
  WithSkills;

// Union Type para filtros de carreira
export type CareerFilter = CareerStatus | DemandLevel | EducationLevel | string;

// Tipo para resultado de busca/filtro
export interface CareerSearchResult {
  careers: Career[];
  total: number;
  filters: {
    status?: CareerStatus;
    category?: string;
    searchTerm?: string;
  };
}

// Tipo para estatísticas de carreira
export interface CareerStats {
  totalCareers: number;
  byStatus: Record<CareerStatus, number>;
  byDemand: Record<DemandLevel, number>;
  averageGrowth: number;
}

// Tipo combinado para exibição de carreira com informações adicionais
export type CareerWithDetails = Career & {
  relatedCareers: Career[];
  isRecommended: boolean;
  matchScore?: number;
};

