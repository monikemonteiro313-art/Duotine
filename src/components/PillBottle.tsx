import React from 'react';
import { Dimension } from '../types/game';

interface PillBottleProps {
  dimension: Dimension;
  onToggle: () => void;
  disabled?: boolean;
}

export const PillBottle: React.FC<PillBottleProps> = ({ dimension, onToggle, disabled }) => {
  const isDuotine = dimension === 'DUOTINE';

  return (
    <div className="absolute top-4 right-4 z-40 flex flex-col items-end pointer-events-auto select-none">
      <button
        onClick={onToggle}
        disabled={disabled}
        title="Tomar pílula de Duotine (Atalho: Tecla D ou Barra de Espaço)"
        className={`group relative p-2 rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 cursor-pointer ${
          isDuotine
            ? 'bg-red-950/80 border-2 border-red-500/80 shadow-[0_0_25px_rgba(239,68,68,0.6)] scale-105'
            : 'bg-stone-900/85 hover:bg-stone-800/90 border border-stone-700/60 shadow-lg hover:border-red-900/50 hover:scale-105'
        }`}
      >
        {/* Glow halo when active */}
        {isDuotine && (
          <div className="absolute inset-0 rounded-xl bg-red-600/20 blur-md animate-pulse pointer-events-none" />
        )}

        <div className="flex items-center gap-2 px-2 py-1">
          {/* Detailed SVG Pill Bottle */}
          <div className="relative w-10 h-16 transition-transform group-hover:rotate-3">
            <svg
              viewBox="0 0 60 100"
              className="w-full h-full drop-shadow-md"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Bottle Cap (Black Ribbed) */}
              <rect x="18" y="4" width="24" height="12" rx="2" fill="#18181b" stroke="#3f3f46" strokeWidth="1.5" />
              <line x1="24" y1="5" x2="24" y2="15" stroke="#52525b" strokeWidth="1" />
              <line x1="30" y1="5" x2="30" y2="15" stroke="#52525b" strokeWidth="1" />
              <line x1="36" y1="5" x2="36" y2="15" stroke="#52525b" strokeWidth="1" />

              {/* Bottle Neck */}
              <rect x="20" y="16" width="20" height="8" fill="#450a0a" stroke="#7f1d1d" strokeWidth="1" />

              {/* Glass Bottle Body */}
              <rect
                x="8"
                y="24"
                width="44"
                height="70"
                rx="8"
                fill={isDuotine ? 'rgba(153, 27, 27, 0.85)' : 'rgba(88, 28, 28, 0.75)'}
                stroke={isDuotine ? '#ef4444' : '#991b1b'}
                strokeWidth="2"
              />

              {/* Glass Reflection Highlight */}
              <path
                d="M 12 32 L 12 86 C 12 88, 15 88, 15 86 L 15 32 Z"
                fill="rgba(255, 255, 255, 0.3)"
              />

              {/* Floating Red Duotine Pills inside */}
              <ellipse cx="24" cy="74" rx="7" ry="4" fill="#dc2626" stroke="#450a0a" strokeWidth="1" transform="rotate(-15 24 74)" />
              <ellipse cx="36" cy="78" rx="7" ry="4" fill="#b91c1c" stroke="#450a0a" strokeWidth="1" transform="rotate(20 36 78)" />
              <ellipse cx="28" cy="62" rx="7" ry="4" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1" transform="rotate(40 28 62)" />
              <ellipse cx="38" cy="64" rx="7" ry="4" fill="#991b1b" stroke="#450a0a" strokeWidth="1" transform="rotate(-30 38 64)" />

              {/* Vintage Label */}
              <rect x="14" y="36" width="32" height="20" rx="2" fill="#fef3c7" stroke="#b45309" strokeWidth="1" />
              <text
                x="30"
                y="46"
                fontSize="6"
                fontWeight="bold"
                fill="#7f1d1d"
                textAnchor="middle"
                fontFamily="Cinzel, serif"
              >
                DUOTINE
              </text>
              <line x1="17" y1="48" x2="43" y2="48" stroke="#dc2626" strokeWidth="0.8" />
              <text
                x="30"
                y="53"
                fontSize="4"
                fill="#451a03"
                textAnchor="middle"
              >
                ASYLUM 1888
              </text>
            </svg>
          </div>

          <div className="flex flex-col text-left">
            <span
              className={`font-cinzel text-xs font-bold tracking-wider uppercase transition-colors ${
                isDuotine ? 'text-red-400' : 'text-stone-300 group-hover:text-amber-200'
              }`}
            >
              {isDuotine ? 'Ultra-Realidade' : 'Duotine (Pílula)'}
            </span>
            <span className="text-[10px] text-stone-400 font-crimson">
              {isDuotine ? 'Clique p/ Realidade' : 'Pressione [D] ou [Espaço]'}
            </span>
          </div>
        </div>
      </button>

      {/* Dimensional Status Indicator */}
      <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-stone-400 font-crimson px-1.5">
        <span
          className={`w-2 h-2 rounded-full transition-colors ${
            isDuotine ? 'bg-red-500 shadow-[0_0_8px_#ef4444]' : 'bg-stone-500'
          }`}
        />
        <span>
          Dimensão: <strong className={isDuotine ? 'text-red-400 font-semibold' : 'text-stone-300'}>{isDuotine ? 'Submundo Sombrio' : 'Mundo Real'}</strong>
        </span>
      </div>
    </div>
  );
};
