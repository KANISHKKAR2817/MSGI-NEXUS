import React from 'react';

interface MSECLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export const MSECLogo: React.FC<MSECLogoProps> = ({
  className = '',
  size = 56,
  showText = false
}) => {
  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-md select-none"
        aria-label="Meenakshi Sundararajan Engineering College Logo"
      >
        {/* Outer Red Ring */}
        <circle cx="60" cy="60" r="58" fill="#102947" stroke="#E5252A" strokeWidth="3" />
        <circle cx="60" cy="60" r="53" fill="#102947" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 2" />

        {/* Circular text path guide */}
        <defs>
          <path
            id="textPathUpper"
            d="M 18,60 A 42,42 0 1,1 102,60"
            fill="none"
          />
          <path
            id="textPathLower"
            d="M 102,60 A 42,42 0 0,1 18,60"
            fill="none"
          />
          <linearGradient id="msecRedGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E5252A" />
            <stop offset="100%" stopColor="#B3191D" />
          </linearGradient>
          <linearGradient id="msecNavyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#172D48" />
            <stop offset="100%" stopColor="#102947" />
          </linearGradient>
        </defs>

        {/* Outer Circular Branding Text */}
        <text fill="#FFFFFF" fontSize="7.2" fontWeight="700" letterSpacing="0.8">
          <textPath href="#textPathUpper" startOffset="50%" textAnchor="middle">
            MEENAKSHI SUNDARARAJAN ENGG COLLEGE
          </textPath>
        </text>

        <text fill="#E5252A" fontSize="7" fontWeight="800" letterSpacing="1.2">
          <textPath href="#textPathLower" startOffset="50%" textAnchor="middle">
            CHENNAI • ESTD 2001
          </textPath>
        </text>

        {/* Inner Shield / Seal */}
        <circle cx="60" cy="60" r="34" fill="url(#msecNavyGrad)" stroke="#E5252A" strokeWidth="2" />

        {/* Engineering Cogwheel Silhouette */}
        <g transform="translate(60,60)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <rect
              key={angle}
              x="-2.5"
              y="-28"
              width="5"
              height="6"
              rx="1"
              fill="#FFFFFF"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle r="25" fill="#102947" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>

        {/* Temple Gopuram / Torch of Knowledge Tower (Meenakshi Heritage) */}
        <path
          d="M60 38 L54 48 L66 48 Z"
          fill="#E5252A"
        />
        <rect x="55" y="48" width="10" height="3" fill="#FFFFFF" rx="0.5" />
        <rect x="53" y="51" width="14" height="3" fill="#E5252A" rx="0.5" />
        <rect x="52" y="54" width="16" height="4" fill="#FFFFFF" rx="0.5" />

        {/* Open Book of Knowledge */}
        <path
          d="M48 68 C53 66 58 67 60 69 C62 67 67 66 72 68 L72 75 C67 73 62 74 60 76 C58 74 53 73 48 75 Z"
          fill="#FFFFFF"
          stroke="#102947"
          strokeWidth="0.8"
        />
        <line x1="60" y1="69" x2="60" y2="76" stroke="#E5252A" strokeWidth="1" />

        {/* MSEC Banner Ribbon */}
        <rect x="42" y="77" width="36" height="10" rx="3" fill="#E5252A" stroke="#FFFFFF" strokeWidth="0.8" />
        <text
          x="60"
          y="84.5"
          fill="#FFFFFF"
          fontSize="7.5"
          fontWeight="900"
          textAnchor="middle"
          letterSpacing="1"
        >
          MSEC
        </text>
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span className="text-white font-extrabold tracking-tight text-sm sm:text-base leading-tight uppercase">
            Meenakshi Sundararajan
          </span>
          <span className="text-white/80 font-bold text-xs uppercase tracking-wide">
            Engineering College
          </span>
          <span className="text-[#E5252A] font-semibold text-[10px] tracking-wider uppercase">
            Chennai • Estd 2001
          </span>
        </div>
      )}
    </div>
  );
};
