import { useState, ReactNode } from 'react';

interface AccordionProps {
  title: string;
  children: ReactNode;
}

export const Accordion = ({ title, children }: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-border-light dark:border-border-dark rounded-lg mb-3 overflow-hidden bg-card-light dark:bg-card-dark">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 flex justify-between items-center bg-transparent border-none cursor-pointer text-left transition-colors duration-300 hover:bg-border-light/40 dark:hover:bg-border-dark/40"
      >
        <h3 className="font-heading text-base font-semibold text-text-light dark:text-text-dark m-0">
          {title}
        </h3>
        <span className={`text-xs text-textSecondary-light dark:text-textSecondary-dark transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[1000px]' : 'max-h-0'}`}>
        <div className="px-5 pb-4 text-textSecondary-light dark:text-textSecondary-dark font-body text-sm leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
};
