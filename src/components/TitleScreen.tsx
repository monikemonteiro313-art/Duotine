import React, { useState } from 'react';
import { soundManager } from '../audio/soundManager';
import { Play, BookOpen, Volume2, VolumeX, Image as ImageIcon } from 'lucide-react';
import orphanageDormNormal from '../assets/images/orphanage_dorm_normal_1795350306751.jpg';

interface TitleScreenProps {
  onStartGame: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenFrameManager?: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onStartGame,
  isMuted,
  onToggleMute,
  onOpenFrameManager,
}) => {
  const [showStoryModal, setShowStoryModal] = useState(false);

  const handleStart = () => {
    soundManager.startMusic();
    soundManager.playLockClick(true);
    onStartGame();
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#07070a] flex flex-col items-center justify-between p-6 sm:p-12 select-none">
      {/* Background with desaturated moody orphanage dormitory and moonlight */}
      <img
        src={orphanageDormNormal}
        alt="Dormitório do Orfanato"
        referrerPolicy="no-referrer"
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover object-center opacity-45 mix-blend-luminosity scale-105 transition-transform duration-1000 pointer-events-none select-none"
      />

      {/* Atmospheric Vignette & Film grain */}
      <div className="absolute inset-0 vignette-overlay" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80 pointer-events-none" />

      {/* Top Bar Status / Audio toggle & Frame Customizer */}
      <div className="relative z-20 w-full max-w-5xl flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-cinzel text-amber-500/80 tracking-widest uppercase">
          <span>Capítulo 1: O Despertar da Luna</span>
          <span>·</span>
          <span>Orfanato das Sombras</span>
        </div>

        <div className="flex items-center gap-3">
          {onOpenFrameManager && (
            <button
              onClick={onOpenFrameManager}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-stone-900/80 hover:bg-stone-800 text-amber-300 text-xs font-cinzel border border-amber-900/50 transition-colors"
              title="Gerenciar Sprites da Luna"
            >
              <ImageIcon size={14} />
              <span>Frames da Luna</span>
            </button>
          )}

          <button
            onClick={onToggleMute}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-stone-900/80 hover:bg-stone-800 text-stone-300 text-xs font-cinzel border border-stone-800 transition-colors"
            title="Alternar Áudio (Tecla M)"
          >
            {isMuted ? <VolumeX size={14} className="text-red-400" /> : <Volume2 size={14} className="text-amber-400" />}
            <span>{isMuted ? 'Mudo' : 'Música e Efeitos'}</span>
          </button>
        </div>
      </div>

      {/* Centerpiece: Bespoke SVG Title Lockup */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-2xl my-auto">
        {/* Mysterious Black Cat Eyes Silhouette */}
        <div className="mb-4 flex items-center justify-center gap-6">
          <div className="w-3.5 h-1.5 bg-amber-400 rounded-full shadow-[0_0_12px_#facc15] animate-pulse" />
          <span className="text-[10px] text-amber-200/60 font-cinzel tracking-widest uppercase">
            Em busca do Senhor Meia-Noite
          </span>
          <div className="w-3.5 h-1.5 bg-amber-400 rounded-full shadow-[0_0_12px_#facc15] animate-pulse" />
        </div>

        {/* Inline SVG Title Graphic */}
        <div className="relative w-full max-w-lg mb-2">
          <svg viewBox="0 0 500 120" className="w-full h-auto drop-shadow-[0_4px_25px_rgba(245,158,11,0.3)]">
            <defs>
              <linearGradient id="lunaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
            </defs>
            <text
              x="250"
              y="65"
              textAnchor="middle"
              fontFamily="Cinzel, serif"
              fontWeight="900"
              fontSize="58"
              letterSpacing="8"
              fill="url(#lunaGrad)"
              stroke="#180303"
              strokeWidth="2"
            >
              LUNA
            </text>
            <text
              x="250"
              y="102"
              textAnchor="middle"
              fontFamily="Cinzel, serif"
              fontWeight="700"
              fontSize="20"
              letterSpacing="9"
              fill="#e2e8f0"
            >
              O VÉU DAS SOMBRAS
            </text>
          </svg>
        </div>

        {/* Eerie Subtitle */}
        <p className="font-crimson text-stone-300 text-lg sm:text-xl italic max-w-lg leading-relaxed">
          "As pessoas comuns enxergam apenas as paredes frias... Mas ao despertar o amuleto da lua, o verdadeiro pesadelo espectral se revela."
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={handleStart}
            className="group relative px-8 py-3.5 rounded-xl bg-amber-950/90 hover:bg-amber-900 border-2 border-amber-600/80 text-amber-100 font-cinzel font-bold text-base tracking-widest uppercase shadow-[0_0_25px_rgba(245,158,11,0.4)] hover:shadow-[0_0_35px_rgba(245,158,11,0.6)] transition-all hover:scale-105 active:scale-95 flex items-center gap-3 cursor-pointer"
          >
            <Play size={18} className="text-amber-400 group-hover:text-amber-200 fill-current" />
            <span>Iniciar Aventura</span>
            <span className="text-[11px] text-amber-300/80 font-normal">[Espaço / Enter]</span>
          </button>

          <button
            onClick={() => setShowStoryModal(true)}
            className="px-6 py-3.5 rounded-xl bg-stone-900/80 hover:bg-stone-850 border border-stone-700 text-stone-300 hover:text-white font-cinzel text-xs tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer"
          >
            <BookOpen size={16} />
            <span>Prólogo & Regras</span>
          </button>
        </div>
      </div>

      {/* Control Hint Line (Strict requirement from Game Craft guidelines) */}
      <div className="relative z-20 text-center text-xs text-stone-400 font-crimson tracking-wide">
        <span>Clique no Cenário: Mover / Inspecionar</span>
        <span className="mx-2">·</span>
        <span>Tecla [D] ou [Espaço]: Ativar Amuleto da Lua</span>
        <span className="mx-2">·</span>
        <span>Tecla [I]: Abrir Bolsa da Luna</span>
        <span className="mx-2">·</span>
        <span>Tecla [M]: Mutar Som</span>
      </div>

      {/* Story & Rules Modal */}
      {showStoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in">
          <div className="relative w-full max-w-lg bg-stone-950 border border-amber-900/60 rounded-2xl p-6 sm:p-8 text-stone-200 shadow-2xl">
            <h3 className="font-cinzel text-xl font-bold text-amber-300 mb-2">
              Prólogo: Luna e o Amuleto Espectral
            </h3>
            <p className="font-crimson text-sm text-stone-300 leading-relaxed mb-4">
              Você é a jovem <strong>Luna</strong>. Confinada neste asilo misterioso, você busca respostas sobre sua linhagem e tenta reencontrar seu companheiro mais leal, o gato preto <strong>Senhor Meia-Noite</strong>.
            </p>
            <p className="font-crimson text-sm text-stone-300 leading-relaxed mb-4">
              Luna carrega consigo o <strong>Amuleto da Lua Crescente</strong>. Ao ativá-lo, o véu da realidade se rompe: gavinhas escuras emergem, olhos ancestrais choram nas paredes e espíritos sussurram segredos há muito esquecidos.
            </p>
            <div className="bg-stone-900/80 p-3 rounded-lg border border-stone-800 mb-6 text-xs font-crimson text-stone-300">
              <strong className="text-amber-400 font-cinzel block mb-1">Como Jogar:</strong>
              <ul className="space-y-1 list-disc list-inside">
                <li>Alterne entre o plano físico e a dimensão espectral com o <strong>Amuleto da Luna [D]</strong>.</li>
                <li>Clique com o botão esquerdo para mover a Luna pelo chão ou interagir com itens.</li>
                <li>Encontre o grampo da Luna na dimensão espectral e desvende o segredo do dormitório.</li>
                <li>Alinhe os 4 símbolos ancestrais no portão de ferro para alcançar a liberdade.</li>
              </ul>
            </div>
            <button
              onClick={() => setShowStoryModal(false)}
              className="w-full py-2.5 rounded-lg bg-amber-950 hover:bg-amber-900 border border-amber-700 text-amber-200 font-cinzel text-xs font-bold tracking-wider uppercase transition-colors"
            >
              Compreendi, Voltar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
