interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchInput = ({ value, onChange, placeholder = 'Buscar carreiras...' }: SearchInputProps) => {
  return (
    <div className="relative w-full">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-textSecondary-light dark:text-textSecondary-dark">
        🔍
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-11 pr-4 py-3 border-2 border-border-light dark:border-border-dark rounded-lg bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark font-body text-base transition-all duration-300 focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/20 placeholder:text-textSecondary-light dark:placeholder:text-textSecondary-dark"
      />
    </div>
  );
};
