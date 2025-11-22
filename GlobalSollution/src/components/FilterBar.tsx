import { CareerStatus } from '../types/career';

interface FilterBarProps {
  status: CareerStatus;
  category: string;
  onStatusChange: (status: CareerStatus) => void;
  onCategoryChange: (category: string) => void;
  categories: string[];
}

export const FilterBar = ({
  status,
  category,
  onStatusChange,
  onCategoryChange,
  categories
}: FilterBarProps) => {
  const statusOptions: CareerStatus[] = ['Todas', 'Emergente', 'Estável'];
  
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center">
      <div className="flex gap-2 flex-wrap">
        {statusOptions.map(option => (
          <button
            key={option}
            onClick={() => onStatusChange(option)}
            className={`
              px-4 py-2 border-2 rounded-lg font-body text-sm font-semibold cursor-pointer transition-all duration-300
              ${status === option 
                ? 'bg-primary text-white border-primary' 
                : 'bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark border-border-light dark:border-border-dark hover:border-primary hover:bg-primary/20'
              }
            `.trim().replace(/\s+/g, ' ')}
          >
            {option}
          </button>
        ))}
      </div>
      
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="px-4 py-2 border-2 border-border-light dark:border-border-dark rounded-lg bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark font-body text-sm font-semibold cursor-pointer transition-all duration-300 focus:outline-none focus:border-primary"
      >
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  );
};
