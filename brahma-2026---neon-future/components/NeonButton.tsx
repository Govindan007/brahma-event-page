import React from 'react';

interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export const NeonButton: React.FC<NeonButtonProps> = ({ variant = 'primary', children, className, ...props }) => {
  const baseStyles = "relative px-8 py-3 font-bold uppercase tracking-wider transition-all duration-300 clip-path-slant group overflow-hidden";
  
  const variants = {
    primary: "bg-transparent border-2 border-neon-orange text-neon-orange hover:bg-neon-orange hover:text-black shadow-[0_0_10px_rgba(255,69,0,0.3)] hover:shadow-neon-orange",
    secondary: "bg-transparent border border-gray-600 text-gray-300 hover:border-neon-yellow hover:text-neon-yellow hover:shadow-[0_0_10px_rgba(255,255,0,0.3)]"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2 justify-center">{children}</span>
      
      {/* Glitch overlay effect on hover (CSS only) */}
      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-100"></div>
    </button>
  );
};