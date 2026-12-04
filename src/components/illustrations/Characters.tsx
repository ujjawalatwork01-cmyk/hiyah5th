import React from 'react';

interface CharacterProps {
  className?: string;
  excited?: boolean;
}

interface TeddyProps extends CharacterProps {
  waving?: boolean;
  holdingHeart?: boolean;
  partyHat?: boolean;
}

/**
 * Handcrafted storybook Teddy Bear with soft 3D radial shading, blinking eyes,
 * optional waving paw, heart, or birthday party hat.
 */
export const TeddyBearSvg: React.FC<TeddyProps> = ({
  className = 'w-32 h-32',
  waving = false,
  holdingHeart = false,
  partyHat = true,
  excited = false,
}) => (
  <svg
    viewBox="0 0 220 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Cute teddy bear"
  >
    <defs>
      <radialGradient id="teddyFur" cx="42%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#F5C491" />
        <stop offset="65%" stopColor="#D9985F" />
        <stop offset="100%" stopColor="#B87640" />
      </radialGradient>
      <radialGradient id="teddyBelly" cx="50%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FFF2DF" />
        <stop offset="100%" stopColor="#F4D3AF" />
      </radialGradient>
      <linearGradient id="teddyHat" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FF85B3" />
        <stop offset="100%" stopColor="#E84393" />
      </linearGradient>
    </defs>

    {/* Soft floor shadow */}
    <ellipse cx="110" cy="224" rx="64" ry="11" fill="#6D3B6E" fillOpacity="0.14" />

    {/* Optional Birthday Party Hat */}
    {partyHat && (
      <g transform="translate(84 8) rotate(-8 26 42)">
        <path d="M26 6 L52 56 Q26 64 0 56 Z" fill="url(#teddyHat)" stroke="#A92266" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="18" cy="36" r="4" fill="#FFE66D" />
        <circle cx="34" cy="42" r="4.5" fill="#7ED6DF" />
        <circle cx="28" cy="24" r="3.5" fill="#FFFDF9" />
        <circle cx="26" cy="5" r="8" fill="#FFB830" stroke="#D98A00" strokeWidth="2" />
      </g>
    )}

    {/* Round Ears */}
    <circle cx="62" cy="72" r="24" fill="url(#teddyFur)" stroke="#8F572B" strokeWidth="3" />
    <circle cx="62" cy="72" r="13" fill="#FAD2D2" />
    <circle cx="158" cy="72" r="24" fill="url(#teddyFur)" stroke="#8F572B" strokeWidth="3" />
    <circle cx="158" cy="72" r="13" fill="#FAD2D2" />

    {/* Chubby Body */}
    <ellipse cx="110" cy="176" rx="54" ry="48" fill="url(#teddyFur)" stroke="#8F572B" strokeWidth="3" />
    <ellipse cx="110" cy="180" rx="34" ry="32" fill="url(#teddyBelly)" />

    {/* Little Feet */}
    <ellipse cx="74" cy="212" rx="22" ry="16" fill="url(#teddyFur)" stroke="#8F572B" strokeWidth="3" />
    <ellipse cx="74" cy="213" rx="12" ry="8" fill="#FAD2D2" />
    <ellipse cx="146" cy="212" rx="22" ry="16" fill="url(#teddyFur)" stroke="#8F572B" strokeWidth="3" />
    <ellipse cx="146" cy="213" rx="12" ry="8" fill="#FAD2D2" />

    {/* Left Arm */}
    <ellipse
      cx="54"
      cy="166"
      rx="16"
      ry="26"
      transform="rotate(24 54 166)"
      fill="url(#teddyFur)"
      stroke="#8F572B"
      strokeWidth="3"
    />

    {/* Right Arm (waving if requested) */}
    <g className={waving || excited ? 'animate-paw-wave' : ''}>
      <ellipse
        cx="166"
        cy={waving || excited ? '138' : '166'}
        rx="16"
        ry="27"
        transform={waving || excited ? 'rotate(38 166 138)' : 'rotate(-24 166 166)'}
        fill="url(#teddyFur)"
        stroke="#8F572B"
        strokeWidth="3"
      />
      {(waving || excited) && (
        <circle cx="174" cy="123" r="6" fill="#FAD2D2" />
      )}
    </g>

    {/* Cute Bow Tie */}
    {!holdingHeart && (
      <g transform="translate(110 143)">
        <path d="M-22 -10 L0 0 L-22 10 Q-26 0 -22 -10 Z" fill="#FF6FA5" stroke="#B62D68" strokeWidth="2" />
        <path d="M22 -10 L0 0 L22 10 Q26 0 22 -10 Z" fill="#FF6FA5" stroke="#B62D68" strokeWidth="2" />
        <circle cx="0" cy="0" r="6" fill="#FFB830" stroke="#B62D68" strokeWidth="2" />
      </g>
    )}

    {/* Heart Held in Paws (Slide 8 reveal) */}
    {holdingHeart && (
      <g transform="translate(110 176)">
        <path
          d="M0 24 C-32 4 -34 -22 -16 -24 C-6 -25 0 -15 0 -10 C0 -15 6 -25 16 -24 C34 -22 32 4 0 24 Z"
          fill="#FF4D8D"
          stroke="#B51D58"
          strokeWidth="2.5"
        />
        <path d="M-14 -12 C-18 -12 -18 -5 -13 -3" stroke="#FFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </g>
    )}

    {/* Round Head */}
    <ellipse cx="110" cy="100" rx="54" ry="48" fill="url(#teddyFur)" stroke="#8F572B" strokeWidth="3" />

    {/* Snout */}
    <ellipse cx="110" cy="113" rx="24" ry="18" fill="url(#teddyBelly)" />
    <ellipse cx="110" cy="106" rx="9" ry="6.5" fill="#5A3320" />
    <ellipse cx="107" cy="104" rx="2.5" ry="1.5" fill="#FFF" opacity="0.65" />

    {/* Happy Smile */}
    <path
      d={excited ? 'M98 117 Q110 130 122 117' : 'M100 117 Q110 125 120 117'}
      stroke="#5A3320"
      strokeWidth="3"
      strokeLinecap="round"
      fill={excited ? '#FF85A1' : 'none'}
    />
    <line x1="110" y1="112" x2="110" y2="119" stroke="#5A3320" strokeWidth="2.5" strokeLinecap="round" />

    {/* Blinking Glossy Eyes */}
    <g className="animate-blink">
      <circle cx="88" cy="94" r="7.5" fill="#2E1A2B" />
      <circle cx="85.5" cy="91.5" r="2.6" fill="#FFFFFF" />
      <circle cx="90.5" cy="96" r="1.2" fill="#FFFFFF" />

      <circle cx="132" cy="94" r="7.5" fill="#2E1A2B" />
      <circle cx="129.5" cy="91.5" r="2.6" fill="#FFFFFF" />
      <circle cx="134.5" cy="96" r="1.2" fill="#FFFFFF" />
    </g>

    {/* Rosy Cheeks */}
    <ellipse cx="72" cy="108" rx="9" ry="5.5" fill="#FF85A1" opacity="0.55" />
    <ellipse cx="148" cy="108" rx="9" ry="5.5" fill="#FF85A1" opacity="0.55" />
  </svg>
);

/**
 * Handcrafted storybook Bunny with pastel ears, daisy accessory, and blinking eyes.
 */
export const BunnySvg: React.FC<CharacterProps> = ({ className = 'w-32 h-32', excited = false }) => (
  <svg
    viewBox="0 0 220 250"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Cute bunny"
  >
    <defs>
      <radialGradient id="bunnyFur" cx="45%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="70%" stopColor="#F9ECFA" />
        <stop offset="100%" stopColor="#E6D2F0" />
      </radialGradient>
    </defs>

    <ellipse cx="110" cy="234" rx="58" ry="10" fill="#6D3B6E" fillOpacity="0.14" />

    {/* Long Soft Ears */}
    <g transform={excited ? 'rotate(-10 82 78)' : 'rotate(-4 82 78)'}>
      <ellipse cx="80" cy="54" rx="18" ry="44" fill="url(#bunnyFur)" stroke="#9B7EB0" strokeWidth="3" />
      <ellipse cx="80" cy="56" rx="9" ry="30" fill="#FFB8D2" />
    </g>
    <g transform={excited ? 'rotate(12 138 78)' : 'rotate(6 138 78)'}>
      <ellipse cx="140" cy="54" rx="18" ry="44" fill="url(#bunnyFur)" stroke="#9B7EB0" strokeWidth="3" />
      <ellipse cx="140" cy="56" rx="9" ry="30" fill="#FFB8D2" />
    </g>

    {/* Little Flower near Right Ear */}
    <g transform="translate(152 84)">
      <circle cx="0" cy="-7" r="5" fill="#FFE066" />
      <circle cx="7" cy="-2" r="5" fill="#FFE066" />
      <circle cx="4" cy="6" r="5" fill="#FFE066" />
      <circle cx="-4" cy="6" r="5" fill="#FFE066" />
      <circle cx="-7" cy="-2" r="5" fill="#FFE066" />
      <circle cx="0" cy="0" r="4.5" fill="#FF6FA5" />
    </g>

    {/* Plump Body */}
    <ellipse cx="110" cy="186" rx="48" ry="44" fill="url(#bunnyFur)" stroke="#9B7EB0" strokeWidth="3" />
    <ellipse cx="110" cy="190" rx="28" ry="26" fill="#FFF8FE" />

    {/* Paws & Feet */}
    <ellipse cx="64" cy="176" rx="14" ry="20" transform="rotate(24 64 176)" fill="url(#bunnyFur)" stroke="#9B7EB0" strokeWidth="3" />
    <ellipse cx="156" cy="176" rx="14" ry="20" transform="rotate(-24 156 176)" fill="url(#bunnyFur)" stroke="#9B7EB0" strokeWidth="3" />
    <ellipse cx="82" cy="222" rx="18" ry="13" fill="url(#bunnyFur)" stroke="#9B7EB0" strokeWidth="3" />
    <ellipse cx="138" cy="222" rx="18" ry="13" fill="url(#bunnyFur)" stroke="#9B7EB0" strokeWidth="3" />

    {/* Lavender Ribbon */}
    <path d="M90 156 Q110 166 130 156" stroke="#A29BFE" strokeWidth="7" strokeLinecap="round" />
    <circle cx="110" cy="161" r="6.5" fill="#FF85B3" stroke="#9B7EB0" strokeWidth="2" />

    {/* Head */}
    <ellipse cx="110" cy="116" rx="50" ry="44" fill="url(#bunnyFur)" stroke="#9B7EB0" strokeWidth="3" />

    {/* Blinking Eyes */}
    <g className="animate-blink">
      <circle cx="88" cy="112" r="7.2" fill="#321F3B" />
      <circle cx="85.8" cy="109.5" r="2.5" fill="#FFF" />
      <circle cx="132" cy="112" r="7.2" fill="#321F3B" />
      <circle cx="129.8" cy="109.5" r="2.5" fill="#FFF" />
    </g>

    {/* Pink Nose & Whiskers */}
    <path d="M104 122 Q110 118 116 122 L110 128 Z" fill="#FF79A8" />
    <path d="M100 131 Q105 137 110 130 Q115 137 120 131" stroke="#5F436B" strokeWidth="2.6" strokeLinecap="round" fill="none" />

    {/* Cheeks */}
    <ellipse cx="74" cy="124" rx="9" ry="5.5" fill="#FFA6C9" opacity="0.65" />
    <ellipse cx="146" cy="124" rx="9" ry="5.5" fill="#FFA6C9" opacity="0.65" />
  </svg>
);

/**
 * Handcrafted storybook Puppy with floppy ears, playful tongue, and sky-blue bandana.
 */
export const PuppySvg: React.FC<CharacterProps> = ({ className = 'w-32 h-32', excited = false }) => (
  <svg
    viewBox="0 0 220 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Cute puppy"
  >
    <defs>
      <radialGradient id="puppyCoat" cx="45%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFF0D4" />
        <stop offset="70%" stopColor="#F5CF95" />
        <stop offset="100%" stopColor="#DCA765" />
      </radialGradient>
      <linearGradient id="puppyEar" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#B87643" />
        <stop offset="100%" stopColor="#8A4F26" />
      </linearGradient>
    </defs>

    <ellipse cx="110" cy="224" rx="60" ry="10" fill="#6D3B6E" fillOpacity="0.14" />

    {/* Wagging Tail */}
    <path
      d="M154 188 Q186 172 178 148"
      stroke="#B87643"
      strokeWidth="12"
      strokeLinecap="round"
      className={excited ? 'animate-paw-wave' : ''}
    />

    {/* Body */}
    <ellipse cx="110" cy="176" rx="50" ry="44" fill="url(#puppyCoat)" stroke="#8A4F26" strokeWidth="3" />
    <ellipse cx="110" cy="182" rx="29" ry="26" fill="#FFF9EE" />

    {/* Sky Blue Bandana */}
    <path d="M78 146 Q110 158 142 146 L110 176 Z" fill="#6EC6FF" stroke="#2D7CB8" strokeWidth="2.5" strokeLinejoin="round" />
    <circle cx="110" cy="160" r="3.5" fill="#FFF" />
    <circle cx="99" cy="154" r="2.5" fill="#FFE66D" />
    <circle cx="121" cy="154" r="2.5" fill="#FFE66D" />

    {/* Feet & Paws */}
    <ellipse cx="78" cy="212" rx="18" ry="14" fill="url(#puppyCoat)" stroke="#8A4F26" strokeWidth="3" />
    <ellipse cx="142" cy="212" rx="18" ry="14" fill="url(#puppyCoat)" stroke="#8A4F26" strokeWidth="3" />
    <ellipse cx="64" cy="168" rx="13" ry="19" transform="rotate(20 64 168)" fill="url(#puppyCoat)" stroke="#8A4F26" strokeWidth="3" />
    <ellipse cx="156" cy="168" rx="13" ry="19" transform="rotate(-20 156 168)" fill="url(#puppyCoat)" stroke="#8A4F26" strokeWidth="3" />

    {/* Floppy Ears */}
    <ellipse cx="56" cy="108" rx="19" ry="36" transform="rotate(14 56 108)" fill="url(#puppyEar)" stroke="#683717" strokeWidth="3" />
    <ellipse cx="164" cy="108" rx="19" ry="36" transform="rotate(-14 164 108)" fill="url(#puppyEar)" stroke="#683717" strokeWidth="3" />

    {/* Head */}
    <ellipse cx="110" cy="100" rx="52" ry="46" fill="url(#puppyCoat)" stroke="#8A4F26" strokeWidth="3" />

    {/* Cute Eye Patch */}
    <ellipse cx="86" cy="94" rx="17" ry="15" fill="#C4814D" opacity="0.48" />

    {/* Blinking Eyes */}
    <g className="animate-blink">
      <circle cx="88" cy="95" r="7.5" fill="#2B1A12" />
      <circle cx="85.8" cy="92.5" r="2.6" fill="#FFF" />
      <circle cx="132" cy="95" r="7.5" fill="#2B1A12" />
      <circle cx="129.8" cy="92.5" r="2.6" fill="#FFF" />
    </g>

    {/* Snout, Nose, Happy Tongue */}
    <ellipse cx="110" cy="113" rx="22" ry="16" fill="#FFF9EE" />
    <ellipse cx="110" cy="106" rx="9" ry="6.5" fill="#472818" />
    <ellipse cx="107" cy="104" rx="2.5" ry="1.4" fill="#FFF" opacity="0.65" />
    <path d="M98 117 Q104 124 110 117 Q116 124 122 117" stroke="#472818" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    <path d="M104 121 Q110 135 116 121 Z" fill="#FF7597" stroke="#C94469" strokeWidth="1.8" />

    {/* Rosy Cheeks */}
    <ellipse cx="72" cy="109" rx="8.5" ry="5" fill="#FF8AA8" opacity="0.55" />
    <ellipse cx="148" cy="109" rx="8.5" ry="5" fill="#FF8AA8" opacity="0.55" />
  </svg>
);

/**
 * Handcrafted friendly pastel Baby Dinosaur with coral spikes, tummy stripes, and tiny star.
 */
export const BabyDinoSvg: React.FC<CharacterProps> = ({ className = 'w-32 h-32', excited = false }) => (
  <svg
    viewBox="0 0 220 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Cute baby dinosaur"
  >
    <defs>
      <radialGradient id="dinoSkin" cx="40%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#AEF5D5" />
        <stop offset="65%" stopColor="#69D9AE" />
        <stop offset="100%" stopColor="#43B58E" />
      </radialGradient>
    </defs>

    <ellipse cx="110" cy="224" rx="64" ry="10" fill="#2A6D57" fillOpacity="0.14" />

    {/* Cute Rounded Tail */}
    <path
      d="M148 186 Q192 186 196 154 Q182 162 152 166 Z"
      fill="url(#dinoSkin)"
      stroke="#2D7E63"
      strokeWidth="3"
      strokeLinejoin="round"
    />

    {/* Coral Pastel Back Spikes */}
    <path d="M84 54 Q94 34 106 52" fill="#FF9482" stroke="#C85947" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M110 50 Q124 30 134 54" fill="#FFB830" stroke="#C87E15" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M140 66 Q156 54 156 76" fill="#FF9482" stroke="#C85947" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M168 164 Q182 150 184 166" fill="#FFB830" stroke="#C87E15" strokeWidth="2" strokeLinejoin="round" />

    {/* Chubby Dino Body */}
    <ellipse cx="110" cy="176" rx="52" ry="46" fill="url(#dinoSkin)" stroke="#2D7E63" strokeWidth="3" />
    <ellipse cx="106" cy="182" rx="30" ry="30" fill="#FFF7C8" />
    <path d="M84 174 Q106 180 128 174" stroke="#F4D372" strokeWidth="3" strokeLinecap="round" />
    <path d="M86 188 Q106 194 126 188" stroke="#F4D372" strokeWidth="3" strokeLinecap="round" />

    {/* Cute Feet & Tiny Arms */}
    <ellipse cx="78" cy="212" rx="20" ry="14" fill="url(#dinoSkin)" stroke="#2D7E63" strokeWidth="3" />
    <ellipse cx="140" cy="212" rx="20" ry="14" fill="url(#dinoSkin)" stroke="#2D7E63" strokeWidth="3" />
    <ellipse
      cx="66"
      cy="168"
      rx="13"
      ry="18"
      transform={excited ? 'rotate(48 66 168)' : 'rotate(22 66 168)'}
      fill="url(#dinoSkin)"
      stroke="#2D7E63"
      strokeWidth="3"
    />
    <ellipse
      cx="148"
      cy="168"
      rx="13"
      ry="18"
      transform={excited ? 'rotate(-48 148 168)' : 'rotate(-22 148 168)'}
      fill="url(#dinoSkin)"
      stroke="#2D7E63"
      strokeWidth="3"
    />

    {/* Big Friendly Head */}
    <ellipse cx="108" cy="100" rx="54" ry="46" fill="url(#dinoSkin)" stroke="#2D7E63" strokeWidth="3" />

    {/* Cute Spots */}
    <circle cx="146" cy="84" r="6" fill="#43B58E" opacity="0.5" />
    <circle cx="152" cy="98" r="4" fill="#43B58E" opacity="0.5" />

    {/* Blinking Eyes */}
    <g className="animate-blink">
      <circle cx="86" cy="94" r="7.5" fill="#1D3B32" />
      <circle cx="83.8" cy="91.5" r="2.6" fill="#FFF" />
      <circle cx="128" cy="94" r="7.5" fill="#1D3B32" />
      <circle cx="125.8" cy="91.5" r="2.6" fill="#FFF" />
    </g>

    {/* Happy Roar Smile */}
    <path
      d={excited ? 'M88 112 Q108 130 128 112' : 'M90 114 Q108 126 126 114'}
      stroke="#1D3B32"
      strokeWidth="3"
      strokeLinecap="round"
      fill={excited ? '#FF8EA6' : 'none'}
    />
    {/* Tiny Cute Dino Tooth */}
    <polygon points="99,118 103,124 106,119" fill="#FFF" />

    {/* Rosy Cheeks */}
    <ellipse cx="70" cy="108" rx="9" ry="5.5" fill="#FF94A8" opacity="0.6" />
    <ellipse cx="142" cy="108" rx="9" ry="5.5" fill="#FF94A8" opacity="0.6" />
  </svg>
);
