import { useState, useMemo } from 'react';
import { CareerCard } from '../components/CareerCard';
import { SearchInput } from '../components/SearchInput';
import { FilterBar } from '../components/FilterBar';
import { careers, categories } from '../data/careers';
import { CareerStatus } from '../types/career';
import { filterCareers } from '../utils/filters';

export const Careers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [status, setStatus] = useState<CareerStatus>('Todas');
  const [category, setCategory] = useState('Todas');
  
  const filteredCareers = useMemo(() => {
    return filterCareers(careers, searchTerm, status, category);
  }, [searchTerm, status, category]);
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-8 sm:py-12 md:py-16">
      <div className="mb-6 sm:mb-8 md:mb-10">
        <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-text-light dark:text-text-dark">
          Carreiras do Futuro
        </h1>
        <div className="mb-4 sm:mb-6">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Buscar por nome, categoria ou habilidades..."
          />
        </div>
        <div className="mb-6 sm:mb-8">
          <FilterBar
            status={status}
            category={category}
            onStatusChange={setStatus}
            onCategoryChange={setCategory}
            categories={categories}
          />
        </div>
        <div className="font-body text-sm sm:text-base md:text-lg text-textSecondary-light dark:text-textSecondary-dark mb-6 font-semibold">
          {filteredCareers.length} {filteredCareers.length === 1 ? 'carreira encontrada' : 'carreiras encontradas'}
        </div>
      </div>
      
      {filteredCareers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {filteredCareers.map(career => (
            <CareerCard key={career.id} career={career} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 sm:py-16 md:py-20 px-4 sm:px-6 text-textSecondary-light dark:text-textSecondary-dark">
          <div className="text-5xl sm:text-6xl md:text-7xl mb-4">🔍</div>
          <p className="font-body text-base sm:text-lg md:text-xl m-0">
            Nenhuma carreira encontrada. Tente ajustar os filtros.
          </p>
        </div>
      )}
    </div>
  );
};
