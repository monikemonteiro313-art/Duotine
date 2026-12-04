import React from 'react';
import { PlayerPosition } from '../types/game';

interface FranCharacterProps {
  position: PlayerPosition;
  isDuotine: boolean;
}

export const FranCharacter: React.FC<FranCharacterProps> = ({ position, isDuotine }) => {
  const isFlipped = position.facing === 'left';

  return (
    <div
      className="absolute pointer-events-none transition-all duration-300 ease-out z-20"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: `translate(-50%, -92%) scale(${0.85 + (position.y - 70) * 0.008})`,
      }}
    >
      <div
        className={`relative transition-transform duration-200 ${
          position.isWalking ? 'animate-bounce' : ''
        }`}
        style={{
          transform: isFlipped ? 'scaleX(-1)' : 'scaleX(1)',
          filter: isDuotine
            ? 'drop-shadow(0 0 10px rgba(180, 20, 30, 0.7)) contrast(115%)'
            : 'drop-shadow(0 15px 10px rgba(0, 0, 0, 0.6))',
        }}
      >
        {/* Vector SVG of Fran Bow */}
        <svg
          width="110"
          height="200"
          viewBox="0 0 110 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="select-none"
        >
          {/* Shadow at feet */}
          <ellipse
            cx="55"
            cy="192"
            rx="32"
            ry="7"
            fill="rgba(0,0,0,0.5)"
            filter="blur(3px)"
          />

          {/* Legs & Black Tights */}
          <path
            d="M 46 138 L 45 186 L 43 190 L 51 190 L 52 186 L 51 138 Z"
            fill="#18181b"
          />
          <path
            d="M 64 138 L 65 186 L 67 190 L 59 190 L 58 186 L 59 138 Z"
            fill="#18181b"
          />

          {/* Mary Jane Shoes */}
          <path
            d="M 40 186 C 40 183, 53 183, 53 186 L 52 191 C 52 193, 38 193, 40 186 Z"
            fill="#09090b"
            stroke="#27272a"
            strokeWidth="1"
          />
          <path
            d="M 57 186 C 57 183, 70 183, 70 186 L 69 191 C 69 193, 55 193, 57 186 Z"
            fill="#09090b"
            stroke="#27272a"
            strokeWidth="1"
          />

          {/* Yellow Vintage Dress */}
          <path
            d="M 44 86 L 66 86 L 78 142 L 32 142 Z"
            fill={isDuotine ? '#b45309' : '#eab308'}
            stroke="#451a03"
            strokeWidth="1.8"
          />
          {/* Dress Hem Detail */}
          <path
            d="M 32 142 Q 44 146 55 142 Q 67 146 78 142"
            fill="none"
            stroke="#78350f"
            strokeWidth="2"
          />

          {/* White Peter Pan Collar */}
          <path
            d="M 43 83 C 43 92, 53 92, 53 85 Z"
            fill="#f4f4f5"
            stroke="#27272a"
            strokeWidth="1.2"
          />
          <path
            d="M 67 83 C 67 92, 57 92, 57 85 Z"
            fill="#f4f4f5"
            stroke="#27272a"
            strokeWidth="1.2"
          />

          {/* Arms */}
          <path
            d="M 44 86 Q 34 105 38 122"
            stroke={isDuotine ? '#d6a38e' : '#f5d0c5'}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M 66 86 Q 76 105 72 122"
            stroke={isDuotine ? '#d6a38e' : '#f5d0c5'}
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Pale Neck */}
          <rect
            x="50"
            y="76"
            width="10"
            height="12"
            fill={isDuotine ? '#e2b3a3' : '#fae8e0'}
          />

          {/* Signature Dark Bob Hair (Back Layer) */}
          <path
            d="M 31 38 C 31 16, 79 16, 79 38 L 86 76 C 86 86, 74 88, 72 82 L 72 70 L 38 70 L 38 82 C 36 88, 24 86, 24 76 Z"
            fill="#121217"
            stroke="#09090b"
            strokeWidth="1.5"
          />

          {/* Pale Slender Face */}
          <path
            d="M 36 44 C 36 28, 74 28, 74 44 C 74 65, 68 78, 55 80 C 42 78, 36 65, 36 44 Z"
            fill={isDuotine ? '#ebd4cb' : '#fff1eb'}
            stroke="#78350f"
            strokeWidth="1.2"
          />

          {/* Dark Red Bow / Ribbon in hair */}
          <path
            d="M 68 28 C 74 22, 82 22, 78 30 C 82 34, 76 40, 70 34 Z"
            fill="#991b1b"
            stroke="#450a0a"
            strokeWidth="1"
          />
          <circle cx="71" cy="30" r="3" fill="#dc2626" />

          {/* Signature Large Doll Eyes */}
          {/* Left Eye */}
          <ellipse
            cx="46"
            cy="52"
            rx="6.5"
            ry="7.5"
            fill="#ffffff"
            stroke="#27272a"
            strokeWidth="1.5"
          />
          <circle
            cx="47"
            cy="52"
            r="4.2"
            fill={isDuotine ? '#450a0a' : '#1c1917'}
          />
          {/* Eye shine reflection */}
          <circle cx="45" cy="50" r="1.5" fill="#ffffff" />

          {/* Right Eye */}
          <ellipse
            cx="64"
            cy="52"
            rx="6.5"
            ry="7.5"
            fill="#ffffff"
            stroke="#27272a"
            strokeWidth="1.5"
          />
          <circle
            cx="63"
            cy="52"
            r="4.2"
            fill={isDuotine ? '#450a0a' : '#1c1917'}
          />
          <circle cx="62" cy="50" r="1.5" fill="#ffffff" />

          {/* Melancholy Eyebrows */}
          <path
            d="M 40 43 Q 46 40 51 44"
            stroke="#27272a"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M 59 44 Q 64 40 70 43"
            stroke="#27272a"
            strokeWidth="1.2"
            fill="none"
          />

          {/* Small innocent nose and mouth */}
          <circle cx="55" cy="59" r="1" fill="#c28b7e" />
          <path
            d="M 52 66 Q 55 67 58 66"
            stroke="#9f5647"
            strokeWidth="1.2"
            fill="none"
          />

          {/* Hair Bangs (Front Layer) */}
          <path
            d="M 34 38 C 36 28, 74 28, 76 38 C 76 45, 68 46, 62 42 C 55 45, 46 46, 34 38 Z"
            fill="#17171f"
          />
        </svg>

        {/* Small nameplate indicator */}
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 text-[10px] text-amber-200/60 font-cinzel tracking-wider">
          Fran
        </div>
      </div>
    </div>
  );
};
