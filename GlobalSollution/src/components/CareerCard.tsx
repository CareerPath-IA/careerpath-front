import { Link } from 'react-router-dom';
import { Career } from '../types/career';
import { Badge } from './Badge';

interface CareerCardProps {
  career: Career;
}

const getGrowthColor = (growth: number) => {
  if (growth >= 80) return { bg: '#10B98120', text: '#10B981' };
  if (growth >= 60) return { bg: '#F7B80120', text: '#F7B801' };
  return { bg: '#EF444420', text: '#EF4444' };
};

export const CareerCard = ({ career }: CareerCardProps) => {
  const growthColor = getGrowthColor(career.growth);
  
  return (
    <Link
      to={`/careers/${career.id}`}
      className="bg-card-light dark:bg-card-dark rounded-2xl p-6 border border-border-light dark:border-border-dark transition-all duration-300 cursor-pointer flex flex-col gap-4 no-underline text-inherit hover:-translate-y-1 hover:shadow-xl hover:border-primary"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="text-5xl leading-none">{career.emoji}</div>
        <h3 className="font-heading text-xl font-bold text-text-light dark:text-text-dark m-0 flex-1">
          {career.title}
        </h3>
      </div>
      
      <p className="font-body text-sm text-textSecondary-light dark:text-textSecondary-dark m-0 leading-relaxed">
        {career.description}
      </p>
      
      <div className="flex flex-wrap gap-2">
        <Badge color={career.categoryColor}>{career.category}</Badge>
        <Badge variant="status">{career.status}</Badge>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mt-2">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] text-textSecondary-light dark:text-textSecondary-dark font-medium uppercase tracking-wide">
            Demanda
          </span>
          <span className="text-sm text-text-light dark:text-text-dark font-semibold">
            {career.demand}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[11px] text-textSecondary-light dark:text-textSecondary-dark font-medium uppercase tracking-wide">
            Educação
          </span>
          <span className="text-sm text-text-light dark:text-text-dark font-semibold">
            {career.education}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[11px] text-textSecondary-light dark:text-textSecondary-dark font-medium uppercase tracking-wide">
            Salário
          </span>
          <span className="text-sm text-text-light dark:text-text-dark font-semibold">
            {career.salary}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[11px] text-textSecondary-light dark:text-textSecondary-dark font-medium uppercase tracking-wide">
            Crescimento
          </span>
          <span
            className="inline-flex items-center px-2 py-1 rounded-md text-xs font-bold"
            style={{ background: growthColor.bg, color: growthColor.text }}
          >
            +{career.growth}%
          </span>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-1.5 mt-2">
        {career.skills.map((skill, index) => (
          <span
            key={index}
            className="text-[11px] px-2 py-1 bg-border-light dark:bg-border-dark text-textSecondary-light dark:text-textSecondary-dark rounded-md font-medium"
          >
            {skill}
          </span>
        ))}
      </div>
    </Link>
  );
};
