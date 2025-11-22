import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  color?: string;
  variant?: 'default' | 'status';
}

export const Badge = ({ children, color, variant = 'default' }: BadgeProps) => {
  if (variant === 'status') {
    const statusColor = children === 'Emergente' ? '#10B981' : '#3B82F6';
    return (
      <span
        className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-semibold font-body"
        style={{
          background: `${statusColor}20`,
          color: statusColor
        }}
      >
        {children}
      </span>
    );
  }

  const badgeColor = color || '#FF6B35';
  
  return (
    <span
      className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-semibold font-body"
      style={{
        background: `${badgeColor}20`,
        color: badgeColor
      }}
    >
      {children}
    </span>
  );
};
