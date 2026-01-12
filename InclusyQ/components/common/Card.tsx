
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  padded?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  onClick, 
  hoverable = false,
  padded = true 
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        card-gradient rounded-[2.5rem] blue-shadow transition-all duration-300 border border-white/60
        ${padded ? 'p-8' : ''}
        ${hoverable ? 'hover:shadow-xl hover:-translate-y-1 cursor-pointer' : ''} 
        ${className}
      `}
    >
      {children}
    </div>
  );
};
