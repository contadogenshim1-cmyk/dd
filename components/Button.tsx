import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  icon?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '',
  icon = true
}) => {
  const { t } = useTranslation();
  
  const handleClick = () => {
    // If custom onClick is provided, use it directly
    if (onClick) {
      onClick();
    } else {
      // Default behavior: copy username, show alert, and redirect to Discord
      navigator.clipboard.writeText('@masaricoss');
      alert(t('button.discord_copied'));
      window.open('https://discord.gg/7zj3GfFeX', '_blank');
    }
  };

  const baseStyles = "relative group overflow-hidden px-8 py-4 font-semibold text-sm tracking-widest uppercase transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0";
  
  const variants = {
    primary: "bg-gradient-to-r from-neutral-200 to-neutral-400 text-graphite-950 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]",
    secondary: "bg-transparent border border-metal-red/40 text-neutral-300 hover:border-metal-red hover:bg-metal-red/10 hover:shadow-[0_0_20px_rgba(127,29,29,0.2)]"
  };

  return (
    <button 
      onClick={handleClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      <div className="relative z-10 flex items-center gap-3">
        {children}
        {icon && (variant === 'primary' ? <ArrowRight className="w-4 h-4" /> : <MessageCircle className="w-4 h-4" />)}
      </div>
      
      {/* Chrome sheen effect on hover */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
    </button>
  );
};