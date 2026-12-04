import React from 'react';
import { soundManager } from '../audio/soundManager';
import { RotateCcw, Heart, Sparkles } from 'lucide-react';

interface VictoryModalProps {
  onRestart: () => void;
  onExplore: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({ onRestart, onExplore }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg p-4 animate-in fade-in duration-500">
      <div className="relative w-full max-w-xl bg-stone-950 border-2 border-amber-600/60 rounded-3xl p-6 sm:p-10 shadow-[0_0_60px_rgba(245,158,11,0.25)] flex flex-col items-center text-center">
        {/* Cat Silhouette Artwork */}
        <div className="relative w-32 h-32 mb-4">
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[0_0_20px_#facc15]">
            <circle cx="60" cy="60" r="50" fill="#18181b" stroke="#ca8a04" strokeWidth="2" />
            {/* Moon crescent */}
            <path d="M 45 25 A 35 35 0 0 0 85 85 A 40 40 0 1 1 45 25 Z" fill="#fef08a" opacity="0.3" />
            {/* Cat body & ears */}
            <path d="M 40 85 C 40 60, 50 50, 60 50 C 70 50, 80 60, 80 85 Z" fill="#09090b" />
            <polygon points="46,52 52,30 60,50" fill="#09090b" />
            <polygon points="74,52 68,30 60,50" fill="#09090b" />
            {/* Glowing eyes */}
            <ellipse cx="53" cy="56" rx="4" ry="2.5" fill="#facc15" />
            <ellipse cx="67" cy="56" rx="4" ry="2.5" fill="#facc15" />
            {/* Curled tail */}
            <path d="M 78 82 C 92 82, 94 66, 88 62" stroke="#09090b" strokeWidth="4" strokeLinecap="round" fill="none" />
          </svg>
          <div className="absolute -top-1 -right-1 p-1.5 bg-red-900/80 rounded-full border border-red-500 text-red-200">
            <Heart size={16} className="fill-current text-red-400" />
          </div>
        </div>

        {/* Victory Title */}
        <span className="text-amber-400 font-cinzel text-xs tracking-widest uppercase">
          Capítulo 1 Concluído · Liberdade
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold font-cinzel text-stone-100 tracking-wide mt-1">
          Reencontro sob a Lua
        </h2>

        {/* Narrative Prose */}
        <div className="my-4 text-stone-300 font-crimson text-base sm:text-lg leading-relaxed max-w-md space-y-3">
          <p>
            O pesado portão de ferro se abriu com um longo eco metálico. Luna deu um passo além dos muros da mansão sombria, sentindo a brisa fresca da noite e o calor do amuleto se acalmando.
          </p>
          <p className="italic text-amber-200/90">
            "Miau... Minha doce Luna! Eu sabia que seu amuleto nos guiaria. Agora podemos desvendar a verdade sobre sua família... e escapar desta escuridão juntos."
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-4 flex flex-col sm:flex-row items-center gap-3 w-full max-w-sm">
          <button
            onClick={() => {
              soundManager.playLockClick(true);
              onRestart();
            }}
            className="w-full py-3 px-4 rounded-xl bg-amber-900/80 hover:bg-amber-800 text-amber-100 font-cinzel text-xs font-bold tracking-wider uppercase border border-amber-600/70 shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <RotateCcw size={16} />
            <span>Jogar Novamente</span>
          </button>

          <button
            onClick={onExplore}
            className="w-full py-3 px-4 rounded-xl bg-stone-900 hover:bg-stone-850 text-stone-300 font-cinzel text-xs tracking-wider uppercase border border-stone-700 transition-colors cursor-pointer"
          >
            <span>Continuar Explorando</span>
          </button>
        </div>
      </div>
    </div>
  );
};
