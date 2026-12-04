import React from 'react';
import { InventoryItem } from '../types/game';
import { X } from 'lucide-react';

interface InspectItemModalProps {
  item: InventoryItem | null;
  onClose: () => void;
  isDuotine: boolean;
}

export const InspectItemModal: React.FC<InspectItemModalProps> = ({ item, onClose, isDuotine }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div
        className={`relative w-full max-w-md rounded-2xl p-6 sm:p-8 border shadow-2xl flex flex-col items-center text-center ${
          isDuotine
            ? 'bg-red-950/90 border-red-800 text-red-100 shadow-[0_0_40px_rgba(185,28,28,0.3)]'
            : 'bg-stone-950/95 border-stone-800 text-stone-200'
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-100 rounded-lg hover:bg-stone-900 transition-colors"
          title="Fechar inspeção"
        >
          <X size={20} />
        </button>

        {/* Item Large Illustrated Canvas/SVG */}
        <div className="w-32 h-32 my-2 rounded-2xl bg-stone-900/80 border border-stone-700/60 flex items-center justify-center shadow-inner relative group">
          <LargeItemIllustration icon={item.icon} isDuotine={isDuotine} />
        </div>

        {/* Item Name */}
        <h3
          className={`font-cinzel text-xl font-bold tracking-wider mt-3 ${
            isDuotine ? 'text-red-300' : 'text-amber-200'
          }`}
        >
          {item.name}
        </h3>

        {/* Item Full Description / Lore */}
        <p className="font-crimson text-stone-300 text-base leading-relaxed mt-3 max-w-sm">
          "{item.fullDesc}"
        </p>

        {/* Action Hint */}
        <div className="mt-6 pt-4 border-t border-stone-800/80 w-full flex items-center justify-between text-xs text-stone-400 font-crimson">
          <span>{item.canCombineWith ? 'Pode interagir com fechaduras' : 'Item de história'}</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-200 font-cinzel text-xs transition-colors"
          >
            Guardar na bolsa
          </button>
        </div>
      </div>
    </div>
  );
};

const LargeItemIllustration: React.FC<{ icon: string; isDuotine: boolean }> = ({ icon, isDuotine }) => {
  switch (icon) {
    case 'amulet':
      return (
        <svg viewBox="0 0 100 100" className="w-24 h-24">
          <circle cx="50" cy="50" r="44" fill={isDuotine ? '#450a0a' : '#1e293b'} stroke={isDuotine ? '#ef4444' : '#f59e0b'} strokeWidth="2.5" />
          <path
            d="M 50 18 C 32 18, 20 32, 20 50 C 20 68, 32 82, 50 82 C 60 82, 70 76, 75 68 C 55 68, 42 56, 42 42 C 42 28, 52 20, 68 18 C 62 18, 56 18, 50 18 Z"
            fill={isDuotine ? '#7f1d1d' : '#334155'}
            stroke={isDuotine ? '#f87171' : '#fbbf24'}
            strokeWidth="2"
          />
          <circle cx="58" cy="50" r="10" fill={isDuotine ? '#dc2626' : '#38bdf8'} />
          <circle cx="55" cy="47" r="3" fill="#ffffff" opacity="0.85" />
        </svg>
      );
    case 'pill':
      return (
        <svg viewBox="0 0 100 100" className="w-24 h-24">
          <rect x="25" y="10" width="50" height="80" rx="16" fill={isDuotine ? '#7f1d1d' : '#991b1b'} stroke="#f87171" strokeWidth="2" />
          <line x1="25" y1="50" x2="75" y2="50" stroke="#fecaca" strokeWidth="2" />
          <text x="50" y="40" fontSize="10" fontWeight="bold" fill="#fef2f2" textAnchor="middle" fontFamily="Cinzel">DUO</text>
          <circle cx="50" cy="70" r="10" fill="#dc2626" />
        </svg>
      );
    case 'hairpin':
      return (
        <svg viewBox="0 0 100 100" className="w-24 h-24">
          <path
            d="M 25 15 C 25 5, 45 5, 45 15 L 45 85 C 45 90, 35 90, 35 85 L 35 25 C 35 20, 25 20, 25 25 L 25 75"
            stroke="#d4d4d8"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case 'key':
      return (
        <svg viewBox="0 0 100 100" className="w-24 h-24">
          <circle cx="35" cy="35" r="18" fill="none" stroke="#f59e0b" strokeWidth="5" />
          <circle cx="35" cy="35" r="8" fill="none" stroke="#d97706" strokeWidth="2" />
          <path d="M 48 48 L 85 85 L 85 70 M 75 75 L 75 60" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'note':
      return (
        <svg viewBox="0 0 100 100" className="w-24 h-24">
          <rect x="20" y="15" width="60" height="70" rx="4" fill="#fafaf9" stroke="#d6d3d1" strokeWidth="2" />
          <line x1="30" y1="30" x2="70" y2="30" stroke="#b91c1c" strokeWidth="2" />
          <line x1="30" y1="42" x2="65" y2="42" stroke="#52525b" strokeWidth="1.5" />
          <line x1="30" y1="54" x2="55" y2="54" stroke="#52525b" strokeWidth="1.5" />
          {/* Paw prints */}
          <ellipse cx="60" cy="70" rx="5" ry="4" fill="#18181b" />
          <circle cx="55" cy="62" r="2" fill="#18181b" />
          <circle cx="60" cy="60" r="2" fill="#18181b" />
          <circle cx="65" cy="62" r="2" fill="#18181b" />
        </svg>
      );
    default:
      return null;
  }
};
