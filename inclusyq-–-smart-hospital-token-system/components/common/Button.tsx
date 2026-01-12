
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-2xl transition-all duration-300 active:scale-[0.98] focus:outline-none focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 focus:ring-blue-200",
    secondary: "bg-blue-50 text-blue-600 hover:bg-blue-100 focus:ring-blue-50",
    outline: "border-2 border-blue-100 text-blue-600 hover:border-blue-200 hover:bg-blue-50 focus:ring-blue-50",
    ghost: "bg-transparent text-slate-600 hover:bg-slate-100 focus:ring-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
    danger: "bg-red-50 text-red-600 hover:bg-red-100 focus:ring-red-50",
    white: "bg-white text-blue-600 shadow-sm hover:shadow-md hover:bg-blue-50"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    xl: "px-10 py-5 text-xl tracking-tight"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
