import React from 'react';
import { motion } from 'motion/react';

interface BirthdayCakeProps {
  candlesLit: boolean;
  showSmoke?: boolean;
  className?: string;
}

const CANDLE_POSITIONS = [
  { x: 102, color: '#FF6FA5', stripe: '#FFF0F6' },
  { x: 131, color: '#6EC6FF', stripe: '#E8F6FF' },
  { x: 160, color: '#FFB830', stripe: '#FFF8DF' },
  { x: 189, color: '#A29BFE', stripe: '#F1EEFF' },
  { x: 218, color: '#55EFC4', stripe: '#E8FFF7' },
];

/**
 * Handcrafted 3-tier pastel fairytale birthday cake with EXACTLY FIVE animated candles.
 */
export const BirthdayCakeSvg: React.FC<BirthdayCakeProps> = ({
  candlesLit,
  showSmoke = false,
  className = 'w-64 h-64',
}) => (
  <svg
    viewBox="0 0 320 310"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={candlesLit ? 'Birthday cake with five glowing candles' : 'Birthday cake with candles blown out'}
  >
    <defs>
      <linearGradient id="cakePlate" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FFE5B4" />
        <stop offset="50%" stopColor="#FFFDF9" />
        <stop offset="100%" stopColor="#FFD28A" />
      </linearGradient>
      <linearGradient id="bottomTier" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFC2DC" />
        <stop offset="100%" stopColor="#FF96C1" />
      </linearGradient>
      <linearGradient id="topTier" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFF0B8" />
        <stop offset="100%" stopColor="#FFD77B" />
      </linearGradient>
      <radialGradient id="flameGlow" cx="50%" cy="55%" r="55%">
        <stop offset="0%" stopColor="#FFF9C4" stopOpacity="0.9" />
        <stop offset="55%" stopColor="#FFB830" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#FF6FA5" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Soft Shadow */}
    <ellipse cx="160" cy="292" rx="124" ry="14" fill="#6D3B6E" fillOpacity="0.16" />

    {/* Golden Cake Stand */}
    <path d="M128 264 L192 264 L204 286 Q160 294 116 286 Z" fill="#F6C365" stroke="#C5882B" strokeWidth="2.5" />
    <ellipse cx="160" cy="264" rx="124" ry="20" fill="url(#cakePlate)" stroke="#D9A04C" strokeWidth="3" />

    {/* Bottom Cake Tier */}
    <rect x="58" y="182" width="204" height="80" rx="22" fill="url(#bottomTier)" stroke="#C74B80" strokeWidth="3" />
    {/* Bottom Cream Drip */}
    <path
      d="M58 198 Q74 220 92 200 Q108 226 126 202 Q144 224 160 202 Q178 226 196 202 Q214 222 230 200 Q246 218 262 198 L262 188 Q262 182 252 182 L68 182 Q58 182 58 188 Z"
      fill="#FFFDF9"
    />
    {/* Bottom Sprinkles & Hearts */}
    <circle cx="94" cy="234" r="5" fill="#FFE66D" />
    <circle cx="128" cy="242" r="5" fill="#7ED6DF" />
    <circle cx="160" cy="232" r="6" fill="#FFFDF9" />
    <circle cx="194" cy="242" r="5" fill="#A29BFE" />
    <circle cx="228" cy="234" r="5" fill="#55EFC4" />

    {/* Top Cake Tier */}
    <rect x="84" y="114" width="152" height="72" rx="20" fill="url(#topTier)" stroke="#D19228" strokeWidth="3" />
    {/* Berry Pink Frosting Drip on Top Tier */}
    <path
      d="M84 128 Q98 150 112 132 Q128 156 144 134 Q160 154 176 134 Q192 156 208 132 Q222 148 236 128 L236 120 Q236 114 226 114 L94 114 Q84 114 84 120 Z"
      fill="#FF75B0"
    />
    {/* Frosting Pearls */}
    {[96, 114, 132, 150, 168, 186, 204, 222].map((cx) => (
      <circle key={cx} cx={cx} cy="184" r="6.5" fill="#FFFDF9" stroke="#E4A7C3" strokeWidth="1.5" />
    ))}
    {/* Sprinkles on Top Tier */}
    <rect x="108" y="160" width="10" height="4" rx="2" transform="rotate(-24 108 160)" fill="#FF6FA5" />
    <rect x="148" y="162" width="10" height="4" rx="2" transform="rotate(18 148 162)" fill="#6EC6FF" />
    <rect x="188" y="160" width="10" height="4" rx="2" transform="rotate(-15 188 160)" fill="#A29BFE" />
    <rect x="208" y="168" width="9" height="4" rx="2" transform="rotate(25 208 168)" fill="#55EFC4" />

    {/* EXACTLY FIVE CANDLES */}
    {CANDLE_POSITIONS.map((candle, idx) => (
      <g key={candle.x}>
        {/* Candle Stick */}
        <rect
          x={candle.x - 7}
          y="64"
          width="14"
          height="52"
          rx="5"
          fill={candle.color}
          stroke="#4F2E59"
          strokeWidth="2.2"
        />
        {/* Diagonal Stripes */}
        <line x1={candle.x - 5} y1="78" x2={candle.x + 5} y2="73" stroke={candle.stripe} strokeWidth="3" strokeLinecap="round" />
        <line x1={candle.x - 5} y1="92" x2={candle.x + 5} y2="87" stroke={candle.stripe} strokeWidth="3" strokeLinecap="round" />
        <line x1={candle.x - 5} y1="106" x2={candle.x + 5} y2="101" stroke={candle.stripe} strokeWidth="3" strokeLinecap="round" />
        {/* Wick */}
        <line x1={candle.x} y1="64" x2={candle.x} y2="56" stroke="#4F2E59" strokeWidth="2.5" strokeLinecap="round" />

        {/* Glowing Flickering Flame */}
        {candlesLit && (
          <g>
            <circle cx={candle.x} cy="42" r="22" fill="url(#flameGlow)" />
            <g
              className="animate-flame"
              style={{
                transformOrigin: `${candle.x}px 56px`,
                animationDelay: `${idx * 0.11}s`,
              }}
            >
              <path
                d={`M${candle.x} 24 C${candle.x + 11} 38 ${candle.x + 9} 55 ${candle.x} 57 C${candle.x - 9} 55 ${candle.x - 11} 38 ${candle.x} 24 Z`}
                fill="#FF9F1C"
              />
              <path
                d={`M${candle.x} 33 C${candle.x + 6} 42 ${candle.x + 5} 53 ${candle.x} 55 C${candle.x - 5} 53 ${candle.x - 6} 42 ${candle.x} 33 Z`}
                fill="#FFF59D"
              />
            </g>
          </g>
        )}

        {/* Curling Smoke Wisps After Blowing Out */}
        {!candlesLit && showSmoke && (
          <g className="animate-smoke" style={{ animationDelay: `${idx * 0.08}s` }}>
            <path
              d={`M${candle.x} 54 Q${candle.x - 7} 42 ${candle.x + 2} 32 Q${candle.x + 9} 22 ${candle.x + 1} 12`}
              stroke="#B79BC4"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx={candle.x + 2} cy="16" r="4" fill="#D5C0E0" opacity="0.7" />
          </g>
        )}
      </g>
    ))}
  </svg>
);

interface GiftBoxProps {
  opened: boolean;
  variant?: 'mystery' | 'special';
  className?: string;
}

/**
 * Giant animated storybook Gift Box with lid pop animation.
 */
export const GiftBoxSvg: React.FC<GiftBoxProps> = ({
  opened,
  variant = 'mystery',
  className = 'w-56 h-56',
}) => {
  const boxMain = variant === 'mystery' ? '#FF7EB6' : '#A29BFE';
  const boxDark = variant === 'mystery' ? '#E84393' : '#7C6FF6';
  const ribbonMain = variant === 'mystery' ? '#FFD166' : '#FF7EB6';
  const ribbonDark = variant === 'mystery' ? '#F3A712' : '#E84393';

  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={opened ? 'Opened birthday gift box' : 'Closed birthday gift box'}
    >
      {/* Floor Shadow */}
      <ellipse cx="130" cy="242" rx="92" ry="12" fill="#5A2F66" fillOpacity="0.16" />

      {/* Gift Base */}
      <rect x="48" y="114" width="164" height="122" rx="22" fill={boxMain} stroke="#4D295B" strokeWidth="3.5" />
      {/* Polka Dots on Box */}
      <circle cx="76" cy="146" r="7" fill="#FFF" opacity="0.35" />
      <circle cx="184" cy="148" r="7" fill="#FFF" opacity="0.35" />
      <circle cx="80" cy="204" r="9" fill="#FFF" opacity="0.3" />
      <circle cx="182" cy="202" r="8" fill="#FFF" opacity="0.3" />
      <circle cx="100" cy="176" r="5" fill="#FFF" opacity="0.35" />
      <circle cx="164" cy="178" r="5" fill="#FFF" opacity="0.35" />

      {/* Vertical Ribbon */}
      <rect x="112" y="114" width="36" height="122" fill={ribbonMain} stroke="#4D295B" strokeWidth="3" />
      <rect x="126" y="116" width="8" height="118" fill={ribbonDark} opacity="0.35" />

      {/* Inner Magic Glow when Opened */}
      {opened && (
        <ellipse cx="130" cy="116" rx="74" ry="18" fill="#FFF8CC" opacity="0.9" />
      )}

      {/* Animated Lid + Sculpted Bow */}
      <motion.g
        initial={false}
        animate={
          opened
            ? { y: -56, x: 24, rotate: 20, opacity: 0.96 }
            : { y: 0, x: 0, rotate: 0, opacity: 1 }
        }
        transition={{ type: 'spring', stiffness: 210, damping: 14 }}
        style={{ originX: '130px', originY: '100px' }}
      >
        {/* Bow Loops */}
        <path
          d="M130 78 C98 32 58 48 82 78 C96 86 116 84 130 78 Z"
          fill={ribbonMain}
          stroke="#4D295B"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M130 78 C162 32 202 48 178 78 C164 86 144 84 130 78 Z"
          fill={ribbonMain}
          stroke="#4D295B"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <circle cx="130" cy="76" r="13" fill={ribbonDark} stroke="#4D295B" strokeWidth="3" />

        {/* Lid Rectangle */}
        <rect x="38" y="80" width="184" height="42" rx="14" fill={boxDark} stroke="#4D295B" strokeWidth="3.5" />
        <rect x="112" y="80" width="36" height="42" fill={ribbonMain} stroke="#4D295B" strokeWidth="3" />
      </motion.g>
    </svg>
  );
};

/**
 * Giant sculptural storybook number 5 with a tiny princess crown.
 */
export const GiantNumberFiveSvg: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg
    viewBox="0 0 180 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Giant number 5"
  >
    <defs>
      <linearGradient id="fiveGrad" x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stopColor="#FFE169" />
        <stop offset="50%" stopColor="#FF9E64" />
        <stop offset="100%" stopColor="#E84393" />
      </linearGradient>
    </defs>

    {/* Tiny Princess Crown perched on the 5 */}
    <g transform="translate(88 6) rotate(12)">
      <path
        d="M6 34 L2 10 L18 22 L30 4 L42 22 L58 10 L54 34 Z"
        fill="#FFD166"
        stroke="#B57400"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="4" r="4" fill="#FF6FA5" />
      <circle cx="2" cy="10" r="3.5" fill="#7ED6DF" />
      <circle cx="58" cy="10" r="3.5" fill="#A29BFE" />
    </g>

    {/* Soft Shadow Layer */}
    <text
      x="94"
      y="168"
      textAnchor="middle"
      fontFamily="Fredoka, sans-serif"
      fontWeight="700"
      fontSize="148"
      fill="#8D2B63"
      opacity="0.22"
    >
      5
    </text>

    {/* Main Number 5 */}
    <text
      x="88"
      y="162"
      textAnchor="middle"
      fontFamily="Fredoka, sans-serif"
      fontWeight="700"
      fontSize="148"
      fill="url(#fiveGrad)"
      stroke="#FFFFFF"
      strokeWidth="8"
      paintOrder="stroke"
    >
      5
    </text>
  </svg>
);
