import React from 'react';
import { Dialogue } from '../types/game';
import { ArrowRight, Volume2 } from 'lucide-react';

interface DialogueBoxProps {
  dialogue: Dialogue | null;
  onNext: () => void;
  isDuotine: boolean;
}

export const DialogueBox: React.FC<DialogueBoxProps> = ({ dialogue, onNext, isDuotine }) => {
  if (!dialogue) return null;

  return (
    <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4 pointer-events-auto">
      <div
        className={`relative rounded-xl border p-4 shadow-2xl backdrop-blur-md transition-all duration-300 ${
          isDuotine
            ? 'bg-red-950/90 border-red-800 text-red-100 shadow-[0_0_30px_rgba(153,27,27,0.5)]'
            : 'bg-stone-950/92 border-stone-800 text-stone-200'
        }`}
      >
        <div className="flex items-start gap-4">
          {/* Character Avatar */}
          <div className="shrink-0 w-16 h-16 rounded-lg overflow-hidden border border-stone-700 bg-stone-900 flex items-center justify-center relative shadow-inner">
            <AvatarIcon avatar={dialogue.avatar} isDuotine={isDuotine} />
          </div>

          {/* Dialogue Text Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span
                className={`font-cinzel text-xs font-bold tracking-wider uppercase ${
                  isDuotine ? 'text-red-400' : 'text-amber-300'
                }`}
              >
                {dialogue.speaker}
              </span>
              <span className="text-[10px] text-stone-500 font-crimson">
                Clique para continuar [Espaço / Enter]
              </span>
            </div>

            <p className="font-crimson text-base sm:text-lg leading-relaxed text-stone-200 selection:bg-red-950">
              "{dialogue.text}"
            </p>
          </div>

          {/* Next Button */}
          <button
            onClick={onNext}
            className={`shrink-0 p-2 rounded-lg border transition-all self-end cursor-pointer ${
              isDuotine
                ? 'bg-red-900/60 hover:bg-red-800 border-red-700 text-red-200 hover:scale-105'
                : 'bg-stone-850 hover:bg-stone-800 border-stone-700 text-stone-300 hover:text-white hover:scale-105'
            }`}
            title="Continuar (Enter / Espaço)"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

const AvatarIcon: React.FC<{ avatar: string; isDuotine: boolean }> = ({ avatar, isDuotine }) => {
  switch (avatar) {
    case 'luna':
      return (
        <img
          src="/assets/luna/luna_avatar_portrait.png"
          alt="Luna"
          className="w-full h-full object-cover rounded-md select-none"
        />
      );
    case 'cat':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-stone-950">
          {/* Mr. Midnight silhouette */}
          <circle cx="50" cy="55" r="32" fill="#09090b" />
          {/* Cat ears */}
          <polygon points="30,30 40,5 50,30" fill="#09090b" />
          <polygon points="70,30 60,5 50,30" fill="#09090b" />
          {/* Glowing yellow almond eyes */}
          <ellipse cx="38" cy="48" rx="7" ry="4" fill="#facc15" transform="rotate(-10 38 48)" />
          <ellipse cx="62" cy="48" rx="7" ry="4" fill="#facc15" transform="rotate(10 62 48)" />
          {/* Slit pupils */}
          <ellipse cx="38" cy="48" rx="1.5" ry="4" fill="#18181b" />
          <ellipse cx="62" cy="48" rx="1.5" ry="4" fill="#18181b" />
          {/* Whiskers */}
          <line x1="20" y1="56" x2="35" y2="58" stroke="#52525b" strokeWidth="1" />
          <line x1="80" y1="56" x2="65" y2="58" stroke="#52525b" strokeWidth="1" />
        </svg>
      );
    case 'ghost':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-cyan-950/40">
          {/* Spectral Phantom */}
          <path
            d="M 50 15 C 30 15, 25 35, 25 60 C 25 80, 35 90, 45 85 C 50 88, 60 85, 75 75 C 75 35, 70 15, 50 15 Z"
            fill="rgba(103, 232, 249, 0.4)"
            filter="drop-shadow(0 0 6px #22d3ee)"
          />
          <circle cx="42" cy="45" r="4" fill="#083344" />
          <circle cx="58" cy="45" r="4" fill="#083344" />
        </svg>
      );
    default:
      return (
        <div className="text-amber-300 font-cinzel text-xl font-bold">
          ?
        </div>
      );
  }
};
