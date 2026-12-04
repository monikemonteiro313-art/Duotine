import React, { useState } from 'react';
import { soundManager } from '../audio/soundManager';
import { ChevronUp, ChevronDown, Unlock, X } from 'lucide-react';

interface PuzzleLockProps {
  onSuccess: () => void;
  onClose: () => void;
}

const DIAL_OPTIONS = [
  ['✦', 'ψ', '🜂', '🜄'], // Target: 'ψ' (index 1)
  ['☼', '☾', '✶', '☄'], // Target: '☾' (index 1)
  ['⚕', '☥', '✟', '☬'], // Target: '☥' (index 1)
  ['⚙', '🗝', '⚚', '⚖'], // Target: '⚚' (index 2)
];

const TARGET_INDICES = [1, 1, 1, 2];

export const PuzzleLock: React.FC<PuzzleLockProps> = ({ onSuccess, onClose }) => {
  const [selectedIndices, setSelectedIndices] = useState<number[]>([0, 0, 0, 0]);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string>('Alinhe os 4 símbolos revelados na dimensão espectral.');

  const handleRotate = (dialIdx: number, direction: 'up' | 'down') => {
    if (isUnlocked) return;
    soundManager.playLockClick(false);

    setSelectedIndices((prev) => {
      const next = [...prev];
      const max = DIAL_OPTIONS[dialIdx].length;
      if (direction === 'up') {
        next[dialIdx] = (next[dialIdx] + 1) % max;
      } else {
        next[dialIdx] = (next[dialIdx] - 1 + max) % max;
      }
      return next;
    });
  };

  const handleTestLock = () => {
    const isCorrect = selectedIndices.every((val, idx) => val === TARGET_INDICES[idx]);

    if (isCorrect) {
      soundManager.playLockClick(true);
      setIsUnlocked(true);
      setFeedbackMsg('Os engastes de latão se alinham... A tranca do portão deslizou!');
      setTimeout(() => {
        onSuccess();
      }, 1600);
    } else {
      soundManager.playLockClick(false);
      setFeedbackMsg('A engrenagem range e trava... Esta combinação não corresponde aos símbolos da carne.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-stone-950 border-2 border-amber-900/60 rounded-2xl p-6 sm:p-8 shadow-[0_0_50px_rgba(180,83,9,0.25)] flex flex-col items-center text-center">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-100 rounded-lg hover:bg-stone-900 transition-colors"
          title="Fechar mecanismo"
        >
          <X size={20} />
        </button>

        {/* Title */}
        <div className="mb-6">
          <span className="text-amber-500/80 font-cinzel text-xs tracking-widest uppercase">
            Mecanismo Oswald de 1888
          </span>
          <h2 className="text-2xl font-bold font-cinzel text-stone-100 tracking-wide mt-1">
            O Cadeado dos Símbolos
          </h2>
          <p className="text-sm text-stone-400 font-crimson mt-1 max-w-sm">
            {feedbackMsg}
          </p>
        </div>

        {/* 4 Rotary Brass Dials */}
        <div className="grid grid-cols-4 gap-3 sm:gap-4 my-4 w-full max-w-sm">
          {selectedIndices.map((currentIndex, dialIdx) => {
            const currentSymbol = DIAL_OPTIONS[dialIdx][currentIndex];

            return (
              <div
                key={dialIdx}
                className="flex flex-col items-center bg-stone-900/90 rounded-xl p-2 border border-stone-800 shadow-inner"
              >
                {/* Up Button */}
                <button
                  onClick={() => handleRotate(dialIdx, 'up')}
                  disabled={isUnlocked}
                  className="p-1 text-stone-400 hover:text-amber-300 active:scale-95 transition-all hover:bg-stone-800 rounded disabled:opacity-40"
                  title="Girar para cima"
                >
                  <ChevronUp size={20} />
                </button>

                {/* Dial Cylinder Display */}
                <div className="w-14 h-16 sm:w-16 sm:h-20 my-1 bg-gradient-to-b from-stone-950 via-stone-850 to-stone-950 rounded-lg border-2 border-amber-900/40 flex items-center justify-center shadow-lg relative overflow-hidden group">
                  <span className="font-cinzel text-2xl sm:text-3xl font-bold text-amber-200 select-none group-hover:scale-110 transition-transform">
                    {currentSymbol}
                  </span>
                  {/* Subtle brass dial lines */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-amber-600/30" />
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-amber-600/30" />
                </div>

                {/* Down Button */}
                <button
                  onClick={() => handleRotate(dialIdx, 'down')}
                  disabled={isUnlocked}
                  className="p-1 text-stone-400 hover:text-amber-300 active:scale-95 transition-all hover:bg-stone-800 rounded disabled:opacity-40"
                  title="Girar para baixo"
                >
                  <ChevronDown size={20} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Clue Reminder */}
        <div className="my-2 p-2.5 rounded-lg bg-stone-900/60 border border-stone-800/80 text-xs text-stone-400 font-crimson max-w-xs">
          Dica: Na dimensão espectral, as 4 runas luminosas na fenda revelam a ordem sagrada: <span className="text-emerald-400 font-semibold">ψ</span>, <span className="text-emerald-400 font-semibold">☾</span>, <span className="text-emerald-400 font-semibold">☥</span>, <span className="text-emerald-400 font-semibold">⚚</span>.
        </div>

        {/* Unlock Action Button */}
        <button
          onClick={handleTestLock}
          disabled={isUnlocked}
          className={`mt-4 px-6 py-2.5 rounded-xl font-cinzel text-sm font-bold tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
            isUnlocked
              ? 'bg-emerald-900 text-emerald-100 border border-emerald-500 shadow-[0_0_20px_#10b981]'
              : 'bg-amber-900/80 hover:bg-amber-800 text-amber-100 border border-amber-700/60 hover:scale-105 active:scale-95'
          }`}
        >
          <Unlock size={16} />
          <span>{isUnlocked ? 'Portão Destravado!' : 'Girar Chave Mestra'}</span>
        </button>
      </div>
    </div>
  );
};
