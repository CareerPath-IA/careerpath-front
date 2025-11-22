import { ReactNode } from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  onClick?: () => void;
  children: ReactNode;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}

const sizeClasses = {
  small: 'px-4 py-2 text-sm',
  medium: 'px-6 py-3 text-base',
  large: 'px-8 py-4 text-lg'
};

const variantClasses = {
  primary: 'bg-primary text-white hover:bg-[#E55A2B] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/40 disabled:hover:bg-primary disabled:hover:translate-y-0 disabled:hover:shadow-none',
  secondary: 'bg-secondary text-white hover:bg-[#003D6B] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-secondary/40 disabled:hover:bg-secondary disabled:hover:translate-y-0 disabled:hover:shadow-none',
  outline: 'bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white'
};

export const Button = ({
  variant = 'primary',
  size = 'medium',
  onClick,
  children,
  disabled = false,
  fullWidth = false,
  className = ''
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        font-body font-semibold rounded-lg cursor-pointer transition-all duration-300
        inline-flex items-center justify-center gap-2
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `.trim().replace(/\s+/g, ' ')}
    >
      {children}
    </button>
  );
};
