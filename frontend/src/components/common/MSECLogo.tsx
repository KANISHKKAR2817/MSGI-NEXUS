import React from 'react';

interface MSECLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const MSECLogo: React.FC<MSECLogoProps> = ({
  className = '',
  size = 'md',
  showText = false,
}) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-11',
    lg: 'h-14',
    xl: 'h-18',
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <img
        src="/images/msec-crest.svg"
        alt="Meenakshi Sundararajan Engineering College Crest"
        className={`${sizeClasses[size]} w-auto object-contain drop-shadow-[0_4px_16px_rgba(245,197,66,0.35)] transition-transform duration-300 hover:scale-105 rounded-xl bg-white/10 p-0.5 border border-[#F5C542]/30`}
      />
      {showText && (
        <div>
          <div className="font-serif font-bold tracking-tight text-[#F4E9CF] text-lg flex items-center gap-1.5">
            MSGI <span className="gold-gradient-text">NEXUS</span>
          </div>
          <p className="text-[9px] font-bold tracking-widest text-[#D9AA35] uppercase font-mono">
            Institutional Ecosystem
          </p>
        </div>
      )}
    </div>
  );
};

export default MSECLogo;
