import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const Header = () => {
  const { toggleTheme, mode } = useTheme();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const isActive = (path: string) => location.pathname === path;
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };
  
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/careers', label: 'Carreiras' },
    { path: '/quiz', label: 'Quiz' },
    { path: '/team', label: 'Equipe' },
    { path: '/about', label: 'Sobre' },
    { path: '/faq', label: 'FAQ' },
  ];
  
  return (
    <nav className="bg-card-light/90 dark:bg-card-dark/90 backdrop-blur-sm border-b border-border-light dark:border-border-dark py-3 sm:py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 flex justify-between items-center gap-6">
        <Link 
          to="/" 
          className="font-heading text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold text-primary no-underline flex items-center gap-2"
          onClick={closeMobileMenu}
        >
          🚀 CareerPath AI
        </Link>
        
        {/* Menu Desktop - oculto em mobile */}
        <div className="hidden sm:flex gap-2 md:gap-4 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs sm:text-sm md:text-base px-2 sm:px-3 md:px-4 py-2 rounded-lg font-body font-semibold transition-all duration-300 no-underline ${
                isActive(link.path)
                  ? 'bg-primary/20 text-primary'
                  : 'text-text-light dark:text-text-dark hover:bg-primary/20 hover:text-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        
        {/* Botão Menu Hambúrguer - visível apenas em mobile */}
        <div className="flex items-center gap-3 sm:hidden">
          <button
            onClick={toggleMobileMenu}
            className="p-2 border-2 border-border-light dark:border-border-dark rounded-lg bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark cursor-pointer transition-all duration-300 hover:border-primary hover:bg-primary/20"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <span className="text-xl">✕</span>
            ) : (
              <span className="text-xl">☰</span>
            )}
          </button>
        </div>
        
        {/* Botão Tema - sempre visível */}
        <button
          onClick={toggleTheme}
          className="hidden sm:block text-base sm:text-lg md:text-xl p-2 sm:p-3 border-2 border-border-light dark:border-border-dark rounded-lg bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark cursor-pointer transition-all duration-300 hover:border-primary hover:bg-primary/20"
        >
          {mode === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
      
      {/* Menu Mobile - dropdown */}
      {isMobileMenuOpen && (
        <div className="sm:hidden border-t border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMobileMenu}
                className={`px-4 py-3 rounded-lg font-body font-semibold text-base transition-all duration-300 no-underline ${
                  isActive(link.path)
                    ? 'bg-primary/20 text-primary'
                    : 'text-text-light dark:text-text-dark hover:bg-primary/20 hover:text-primary'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => {
                toggleTheme();
                closeMobileMenu();
              }}
              className="px-4 py-3 rounded-lg font-body font-semibold text-base text-text-light dark:text-text-dark border-2 border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark transition-all duration-300 hover:border-primary hover:bg-primary/20 flex items-center justify-center gap-2"
            >
              <span>{mode === 'light' ? '🌙' : '☀️'}</span>
              <span>Tema {mode === 'light' ? 'Escuro' : 'Claro'}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
