import React from 'react';
import { Dimension } from '../types/game';
import { Sparkles, Moon } from 'lucide-react';

interface MysticAmuletProps {
  dimension: Dimension;
  onToggle: () => void;
  disabled?: boolean;
}

export const MysticAmulet: React.FC<MysticAmuletProps> = ({ dimension, onToggle, disabled }) => {
  const isSpectral = dimension === 'DUOTINE';

  return (
    <div className="absolute top-4 right-4 z-40 flex flex-col items-end pointer-events-auto select-none">
      <button
        onClick={onToggle}
        disabled={disabled}
        title="Ativar Amuleto da Lua (Atalho: Tecla D ou Barra de Espaço)"
        className={`group relative p-2.5 rounded-2xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer ${
          isSpectral
            ? 'bg-red-950/85 border-2 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.7)] scale-105'
            : 'bg-stone-950/90 hover:bg-stone-900 border border-amber-900/50 shadow-lg hover:border-amber-500/70 hover:scale-105'
        }`}
      >
        {/* Mystic Aura Glow */}
        <div
          className={`absolute inset-0 rounded-2xl blur-md transition-opacity pointer-events-none ${
            isSpectral ? 'bg-red-600/30 animate-pulse opacity-100' : 'bg-amber-500/10 opacity-0 group-hover:opacity-100'
          }`}
        />

        <div className="flex items-center gap-3 px-2 py-1">
          {/* Detailed SVG Crescent Moon Amulet */}
          <div className="relative w-12 h-14 transition-transform group-hover:rotate-6">
            <svg
              viewBox="0 0 80 90"
              className="w-full h-full drop-shadow-md"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Silver/Obsidian Chain */}
              <path
                d="M 28 4 L 40 18 L 52 4"
                stroke={isSpectral ? '#f87171' : '#cbd5e1'}
                strokeWidth="2"
                strokeDasharray="2 2"
              />
              <circle cx="40" cy="18" r="3" fill="#64748b" stroke="#334155" strokeWidth="1" />

              {/* Crescent Moon Metal Ring */}
              <path
                d="M 40 22 C 24 22, 14 36, 14 54 C 14 72, 28 84, 46 84 C 54 84, 62 80, 68 74 C 52 74, 40 64, 40 50 C 40 36, 48 26, 62 24 C 54 22, 46 22, 40 22 Z"
                fill={isSpectral ? '#7f1d1d' : '#334155'}
                stroke={isSpectral ? '#ef4444' : '#f59e0b'}
                strokeWidth="2.5"
              />

              {/* Inner Glowing Crystal Core */}
              <circle
                cx="48"
                cy="50"
                r="10"
                fill={isSpectral ? '#ef4444' : '#38bdf8'}
                filter="drop-shadow(0 0 6px currentColor)"
              />
              <circle cx="45" cy="47" r="3.5" fill="#ffffff" opacity="0.8" />

              {/* Engraved Occult Star Symbol */}
              <path
                d="M 48 42 L 50 48 L 56 48 L 51 52 L 53 58 L 48 54 L 43 58 L 45 52 L 40 48 L 46 48 Z"
                fill={isSpectral ? '#fef2f2' : '#0369a1'}
                opacity="0.9"
              />
            </svg>
          </div>

          <div className="flex flex-col text-left">
            <span
              className={`font-cinzel text-xs font-bold tracking-wider uppercase transition-colors ${
                isSpectral ? 'text-red-300' : 'text-amber-200 group-hover:text-amber-100'
              }`}
            >
              {isSpectral ? 'Véu das Sombras' : 'Amuleto da Luna'}
            </span>
            <span className="text-[10px] text-stone-400 font-crimson">
              {isSpectral ? 'Romper o Véu [D]' : 'Alternar Realidade [D]'}
            </span>
          </div>
        </div>
      </button>

      {/* Dimensional Status Indicator */}
      <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-stone-400 font-crimson px-1.5">
        <span
          className={`w-2 h-2 rounded-full transition-colors ${
            isSpectral ? 'bg-red-500 shadow-[0_0_8px_#ef4444]' : 'bg-amber-400 shadow-[0_0_6px_#f59e0b]'
          }`}
        />
        <span>
          Plano: <strong className={isSpectral ? 'text-red-400 font-semibold' : 'text-amber-300 font-semibold'}>{isSpectral ? 'Dimensão Espectral' : 'Mundo Físico'}</strong>
        </span>
      </div>
    </div>
  );
};
