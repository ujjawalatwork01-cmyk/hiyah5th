import React from 'react';

export const FluffyCloud: React.FC<{ className?: string; opacity?: number }> = ({
  className = 'w-32 h-20',
  opacity = 0.92,
}) => (
  <svg viewBox="0 0 180 100" fill="none" className={className} aria-hidden="true">
    <path
      d="M36 82 H144 C162 82 174 70 174 54 C174 40 163 29 149 28 C144 12 128 2 110 2 C92 2 76 12 71 27 C67 25 62 24 57 24 C40 24 26 37 26 54 C15 56 8 64 8 73 C8 78 16 82 36 82 Z"
      fill="#FFFFFF"
      fillOpacity={opacity}
    />
  </svg>
);

export const PastelBalloon: React.FC<{
  color?: string;
  highlight?: string;
  className?: string;
}> = ({ color = '#FF85B3', highlight = '#FFD6E7', className = 'w-14 h-20' }) => (
  <svg viewBox="0 0 80 120" fill="none" className={className} aria-hidden="true">
    {/* String */}
    <path d="M40 78 Q34 94 42 106 Q46 114 38 119" stroke="#9B7EB0" strokeWidth="2" strokeLinecap="round" fill="none" />
    {/* Knot */}
    <polygon points="36,79 44,79 40,73" fill={color} />
    {/* Balloon Body */}
    <ellipse cx="40" cy="40" rx="28" ry="34" fill={color} />
    {/* Soft Gloss Highlight */}
    <ellipse cx="29" cy="27" rx="7" ry="12" transform="rotate(-22 29 27)" fill={highlight} opacity="0.72" />
    <circle cx="24" cy="41" r="2.8" fill="#FFFFFF" opacity="0.6" />
  </svg>
);

export const TwinkleStar: React.FC<{ color?: string; className?: string }> = ({
  color = '#FFB830',
  className = 'w-7 h-7',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M24 3 L29.5 16.5 L44 18 L33 27.5 L36.5 42 L24 34.2 L11.5 42 L15 27.5 L4 18 L18.5 16.5 Z"
      fill={color}
      stroke="#FFFDF9"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const PastelRainbow: React.FC<{ className?: string }> = ({ className = 'w-72 h-40' }) => (
  <svg viewBox="0 0 320 170" fill="none" className={className} aria-hidden="true">
    <path d="M24 160 A136 136 0 0 1 296 160" stroke="#FF99C8" strokeWidth="16" strokeLinecap="round" opacity="0.6" />
    <path d="M40 160 A120 120 0 0 1 280 160" stroke="#FFD6A5" strokeWidth="16" strokeLinecap="round" opacity="0.6" />
    <path d="M56 160 A104 104 0 0 1 264 160" stroke="#FDFFB6" strokeWidth="16" strokeLinecap="round" opacity="0.7" />
    <path d="M72 160 A88 88 0 0 1 248 160" stroke="#CAFFBF" strokeWidth="16" strokeLinecap="round" opacity="0.6" />
    <path d="M88 160 A72 72 0 0 1 232 160" stroke="#9BF6FF" strokeWidth="16" strokeLinecap="round" opacity="0.6" />
    <path d="M104 160 A56 56 0 0 1 216 160" stroke="#BDB2FF" strokeWidth="16" strokeLinecap="round" opacity="0.6" />
  </svg>
);

export const ButterflySvg: React.FC<{
  wingColor?: string;
  accentColor?: string;
  className?: string;
}> = ({ wingColor = '#FF85B3', accentColor = '#FFE066', className = 'w-12 h-10' }) => (
  <svg viewBox="0 0 64 52" fill="none" className={className} aria-hidden="true">
    {/* Upper Wings */}
    <ellipse cx="18" cy="18" rx="15" ry="12" transform="rotate(-18 18 18)" fill={wingColor} />
    <ellipse cx="46" cy="18" rx="15" ry="12" transform="rotate(18 46 18)" fill={wingColor} />
    {/* Lower Wings */}
    <ellipse cx="21" cy="34" rx="11" ry="9" transform="rotate(16 21 34)" fill={wingColor} opacity="0.88" />
    <ellipse cx="43" cy="34" rx="11" ry="9" transform="rotate(-16 43 34)" fill={wingColor} opacity="0.88" />
    {/* Wing Dots */}
    <circle cx="16" cy="17" r="4" fill={accentColor} />
    <circle cx="48" cy="17" r="4" fill={accentColor} />
    {/* Body */}
    <ellipse cx="32" cy="27" rx="3.2" ry="13" fill="#4D295B" />
    <path d="M30 14 Q26 6 22 8" stroke="#4D295B" strokeWidth="2" strokeLinecap="round" />
    <path d="M34 14 Q38 6 42 8" stroke="#4D295B" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const GardenFlower: React.FC<{
  petalColor?: string;
  centerColor?: string;
  className?: string;
}> = ({ petalColor = '#FF99C8', centerColor = '#FFD166', className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 60 60" fill="none" className={className} aria-hidden="true">
    <circle cx="30" cy="14" r="10" fill={petalColor} />
    <circle cx="45" cy="25" r="10" fill={petalColor} />
    <circle cx="39" cy="43" r="10" fill={petalColor} />
    <circle cx="21" cy="43" r="10" fill={petalColor} />
    <circle cx="15" cy="25" r="10" fill={petalColor} />
    <circle cx="30" cy="30" r="9.5" fill={centerColor} stroke="#FFFDF9" strokeWidth="2" />
  </svg>
);

export const SparklingFirework: React.FC<{
  color?: string;
  className?: string;
  delay?: string;
}> = ({ color = '#FFB830', className = 'w-20 h-20', delay = '0s' }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    className={`animate-firework ${className}`}
    style={{ animationDelay: delay }}
    aria-hidden="true"
  >
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      const x1 = 50 + Math.cos(angle) * 14;
      const y1 = 50 + Math.sin(angle) * 14;
      const x2 = 50 + Math.cos(angle) * 40;
      const y2 = 50 + Math.sin(angle) * 40;
      return (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={x2} cy={y2} r="3" fill="#FFFDF9" />
        </g>
      );
    })}
    <circle cx="50" cy="50" r="6" fill="#FFFDF9" />
  </svg>
);

export const FloatingHeart: React.FC<{ color?: string; className?: string }> = ({
  color = '#FF6FA5',
  className = 'w-6 h-6',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M18 31 C6 22 3 13 9 8 C13 5 17 8 18 11 C19 8 23 5 27 8 C33 13 30 22 18 31 Z"
      fill={color}
    />
  </svg>
);
