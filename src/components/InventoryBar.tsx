import React from 'react';
import { InventoryItem } from '../types/game';
import { Sparkles, Eye, X, ChevronUp, ChevronDown } from 'lucide-react';

interface InventoryBarProps {
  items: InventoryItem[];
  selectedItem: InventoryItem | null;
  onSelectItem: (item: InventoryItem | null) => void;
  onInspectItem: (item: InventoryItem) => void;
  isOpen: boolean;
  onToggleOpen: () => void;
}

export const InventoryBar: React.FC<InventoryBarProps> = ({
  items,
  selectedItem,
  onSelectItem,
  onInspectItem,
  isOpen,
  onToggleOpen,
}) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-40 pointer-events-none flex flex-col items-center">
      {/* Drawer Toggle Tab */}
      <button
        onClick={onToggleOpen}
        className="pointer-events-auto bg-stone-900/90 hover:bg-stone-800 text-stone-300 border-t border-x border-stone-700/70 px-4 py-1 rounded-t-lg text-xs font-cinzel tracking-wider flex items-center gap-1.5 shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer"
        title="Abrir/Fechar Inventário (Tecla I)"
      >
        <span>Bolsinha da Luna ({items.length})</span>
        {isOpen ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
      </button>

      {/* Main Drawer Container */}
      <div
        className={`pointer-events-auto w-full max-w-4xl bg-stone-950/95 border-t border-stone-800/80 backdrop-blur-md px-6 py-3 transition-all duration-300 ease-in-out shadow-2xl ${
          isOpen ? 'translate-y-0 opacity-100 max-h-40' : 'translate-y-full opacity-0 max-h-0 py-0 overflow-hidden'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Selected Item Status / Tooltip */}
          <div className="text-xs text-stone-400 font-crimson max-w-xs shrink-0 hidden sm:block">
            {selectedItem ? (
              <div className="flex items-center gap-2">
                <span className="text-amber-300 font-cinzel font-semibold">Usando:</span>
                <span className="text-stone-200">{selectedItem.name}</span>
                <button
                  onClick={() => onSelectItem(null)}
                  className="p-1 hover:text-red-400 text-stone-500 rounded transition-colors"
                  title="Desmarcar item"
                >
                  <X size={12} />
                </button>
              </div>
            ) : (
              <span>Clique num item para usar no cenário ou examine com a lupa.</span>
            )}
          </div>

          {/* Items Horizontal Slot List */}
          <div className="flex items-center gap-3 overflow-x-auto py-1 scrollbar-thin">
            {items.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              return (
                <div
                  key={item.id}
                  className={`relative group shrink-0 w-16 h-16 rounded-lg border transition-all duration-200 flex flex-col items-center justify-center cursor-pointer ${
                    isSelected
                      ? 'bg-amber-950/60 border-amber-400 ring-2 ring-amber-400/50 scale-105 shadow-[0_0_15px_rgba(251,191,36,0.3)]'
                      : 'bg-stone-900/80 hover:bg-stone-850 border-stone-700/70 hover:border-stone-500'
                  }`}
                  onClick={() => {
                    if (isSelected) {
                      onSelectItem(null);
                    } else {
                      onSelectItem(item);
                    }
                  }}
                  title={`${item.name} - ${item.shortDesc}`}
                >
                  {/* Item Icon Rendering */}
                  <ItemIcon item={item} />

                  {/* Examine Button Overlay */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onInspectItem(item);
                    }}
                    className="absolute top-1 right-1 p-0.5 rounded bg-stone-950/80 text-stone-400 hover:text-amber-200 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Examinar detalhes do item"
                  >
                    <Eye size={12} />
                  </button>

                  {/* Item name tooltip on hover */}
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-stone-950 text-stone-200 text-[10px] font-crimson px-2 py-0.5 rounded border border-stone-800 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                    {item.name}
                  </span>
                </div>
              );
            })}

            {/* Empty slots for visual adventure game aesthetics */}
            {Array.from({ length: Math.max(0, 6 - items.length) }).map((_, i) => (
              <div
                key={`empty-${i}`}
                className="shrink-0 w-16 h-16 rounded-lg border border-dashed border-stone-800/60 bg-stone-950/30 flex items-center justify-center text-stone-800"
              >
                <span className="text-[10px] font-cinzel">·</span>
              </div>
            ))}
          </div>

          {/* Quick Shortcuts hint */}
          <div className="text-[11px] text-stone-500 font-crimson text-right shrink-0 hidden md:block">
            <p>Clique no item para segurar</p>
            <p>Clique no cenário para usar</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// SVG Icon Renderer for each inventory item
const ItemIcon: React.FC<{ item: InventoryItem }> = ({ item }) => {
  switch (item.icon) {
    case 'amulet':
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M 12 3 C 7 3, 4 7, 4 12 C 4 17, 8 20, 13 20 C 15 20, 17 19, 18 18 C 14 18, 11 15, 11 12 C 11 9, 13 6, 17 6 C 15 4, 13 3, 12 3 Z" className="fill-stone-900 stroke-amber-400" />
          <circle cx="13" cy="12" r="2.5" className="fill-sky-400 stroke-sky-300" />
        </svg>
      );
    case 'pill':
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="7" y="3" width="10" height="18" rx="5" className="fill-red-950/60 stroke-red-500" />
          <line x1="7" y1="12" x2="17" y2="12" className="stroke-red-400" />
          <circle cx="12" cy="7.5" r="1.5" className="fill-red-400" />
        </svg>
      );
    case 'hairpin':
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-stone-400" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M 6 4 C 6 2, 10 2, 10 4 L 10 20 C 10 21, 8 21, 8 20 L 8 6 C 8 5, 6 5, 6 6 L 6 18" strokeLinecap="round" />
        </svg>
      );
    case 'key':
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="8" cy="8" r="4" className="fill-amber-950/40 stroke-amber-400" />
          <path d="M 11 11 L 20 20 M 17 17 L 19 15 M 15 19 L 17 17" strokeLinecap="round" />
        </svg>
      );
    case 'note':
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-stone-300" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M 5 3 L 15 3 L 19 7 L 19 21 L 5 21 Z" className="fill-stone-850 stroke-stone-300" />
          <path d="M 15 3 L 15 7 L 19 7" />
          <line x1="8" y1="11" x2="16" y2="11" stroke="#991b1b" strokeWidth="1.2" />
          <line x1="8" y1="14" x2="14" y2="14" stroke="#71717a" strokeWidth="1" />
          <circle cx="9" cy="17" r="1" className="fill-black" />
          <circle cx="12" cy="17" r="1" className="fill-black" />
        </svg>
      );
    default:
      return <Sparkles className="w-7 h-7 text-amber-300" />;
  }
};
