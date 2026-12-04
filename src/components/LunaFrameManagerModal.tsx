import React, { useState } from 'react';
import { LunaFrameConfig } from '../config/lunaSprites';
import { Upload, X, Check, Image as ImageIcon, Sparkles, RefreshCw } from 'lucide-react';

interface LunaFrameManagerModalProps {
  currentConfig: LunaFrameConfig;
  onSaveConfig: (newConfig: LunaFrameConfig) => void;
  onClose: () => void;
}

export const LunaFrameManagerModal: React.FC<LunaFrameManagerModalProps> = ({
  currentConfig,
  onSaveConfig,
  onClose,
}) => {
  const [idleFrames, setIdleFrames] = useState<string[]>(currentConfig.idle);
  const [walkFrames, setWalkFrames] = useState<string[]>(currentConfig.walk);
  const [walkSpeed, setWalkSpeed] = useState<number>(currentConfig.walkFrameDurationMs);
  const [renderScale, setRenderScale] = useState<number>(currentConfig.renderScale);
  const [previewWalking, setPreviewWalking] = useState<boolean>(true);
  const [previewFrameIdx, setPreviewFrameIdx] = useState<number>(0);

  // Live preview animator supporting variable frame timings
  React.useEffect(() => {
    const activeList = previewWalking ? walkFrames : idleFrames;
    if (activeList.length <= 1) return;

    let isMounted = true;
    let timeoutId: number;
    let idx = 0;
    const durations =
      previewWalking && currentConfig.walkDurations && currentConfig.walkDurations.length === activeList.length
        ? currentConfig.walkDurations
        : [walkSpeed];

    const tick = () => {
      if (!isMounted) return;
      const d = durations[idx % durations.length] || walkSpeed;
      timeoutId = window.setTimeout(() => {
        if (!isMounted) return;
        idx = (idx + 1) % activeList.length;
        setPreviewFrameIdx(idx);
        tick();
      }, d);
    };

    tick();
    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [previewWalking, walkFrames, idleFrames, walkSpeed, currentConfig.walkDurations]);

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'idle' | 'walk'
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const readers: Promise<string>[] = Array.from(files).map((file) => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          resolve(event.target?.result as string);
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then((newUrls) => {
      if (type === 'idle') {
        setIdleFrames(newUrls);
      } else {
        setWalkFrames(newUrls);
      }
    });
  };

  const handleSave = () => {
    onSaveConfig({
      ...currentConfig,
      idle: idleFrames,
      walk: walkFrames,
      walkFrameDurationMs: walkSpeed,
      idleFrameDurationMs: 600,
      renderScale,
    });
    onClose();
  };

  const activePreviewList = previewWalking ? walkFrames : idleFrames;
  const currentPreviewSrc = activePreviewList[previewFrameIdx % activePreviewList.length] || activePreviewList[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-stone-950 border border-amber-900/60 rounded-2xl p-6 sm:p-8 text-stone-200 shadow-2xl flex flex-col max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-100 rounded-lg hover:bg-stone-900 transition-colors"
          title="Fechar"
        >
          <X size={20} />
        </button>

        <div className="mb-4">
          <span className="text-amber-400 font-cinzel text-xs tracking-widest uppercase">
            Personalização de Sprites
          </span>
          <h2 className="text-xl sm:text-2xl font-bold font-cinzel text-stone-100 tracking-wide mt-1">
            Importar Frames da Luna
          </h2>
          <p className="text-xs sm:text-sm text-stone-400 font-crimson mt-1">
            Envie as imagens da Luna (estática e andando) para atualizar o personagem em tempo real.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-2">
          {/* Uploader Left Column */}
          <div className="space-y-4">
            {/* 1. Idle Frame Upload */}
            <div className="bg-stone-900/70 p-3.5 rounded-xl border border-stone-800">
              <label className="block text-xs font-cinzel font-semibold text-amber-200 mb-1">
                1. Frame(s) Estática (Idle):
              </label>
              <p className="text-[11px] text-stone-400 font-crimson mb-2">
                {idleFrames.length} frame(s) carregado(s)
              </p>
              <label className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-stone-800 hover:bg-stone-750 text-stone-200 text-xs font-cinzel border border-stone-700 cursor-pointer transition-colors">
                <Upload size={14} />
                <span>Selecionar Imagens Estáticas</span>
                <input
                  type="file"
                  multiple
                  accept="image/png,image/webp,image/jpeg,image/svg+xml"
                  onChange={(e) => handleFileUpload(e, 'idle')}
                  className="hidden"
                />
              </label>
            </div>

            {/* 2. Walk Frames Upload */}
            <div className="bg-stone-900/70 p-3.5 rounded-xl border border-stone-800">
              <label className="block text-xs font-cinzel font-semibold text-amber-200 mb-1">
                2. Frames Andando (Walk Cycle):
              </label>
              <p className="text-[11px] text-stone-400 font-crimson mb-2">
                {walkFrames.length} frame(s) no ciclo de caminhada
              </p>
              <label className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-stone-800 hover:bg-stone-750 text-stone-200 text-xs font-cinzel border border-stone-700 cursor-pointer transition-colors">
                <Upload size={14} />
                <span>Selecionar Frames de Caminhada</span>
                <input
                  type="file"
                  multiple
                  accept="image/png,image/webp,image/jpeg,image/svg+xml"
                  onChange={(e) => handleFileUpload(e, 'walk')}
                  className="hidden"
                />
              </label>
            </div>

            {/* Animation Speed & Scale sliders */}
            <div className="bg-stone-900/70 p-3.5 rounded-xl border border-stone-800 space-y-3">
              <div>
                <div className="flex justify-between text-xs font-crimson text-stone-300 mb-1">
                  <span>Velocidade por Quadro:</span>
                  <span className="font-mono">{walkSpeed}ms (~{(1000 / walkSpeed).toFixed(0)} FPS)</span>
                </div>
                <input
                  type="range"
                  min="25"
                  max="120"
                  step="5"
                  value={walkSpeed}
                  onChange={(e) => setWalkSpeed(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500 mt-0.5">
                  <span>Rápido (25ms)</span>
                  <span>Padrão (~45ms)</span>
                  <span>Lento (120ms)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-crimson text-stone-300 mb-1">
                  <span>Escala de Renderização:</span>
                  <span className="font-mono">{(renderScale * 100).toFixed(0)}%</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="1.8"
                  step="0.05"
                  value={renderScale}
                  onChange={(e) => setRenderScale(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Live Preview Box */}
          <div className="flex flex-col items-center justify-center bg-stone-900/90 rounded-xl border border-stone-800 p-4 relative">
            <span className="text-[10px] font-cinzel text-stone-400 absolute top-3 left-3 uppercase tracking-wider">
              Pré-visualização
            </span>

            {/* Toggle Preview State */}
            <div className="flex items-center gap-2 mb-4 mt-2">
              <button
                onClick={() => setPreviewWalking(false)}
                className={`px-3 py-1 rounded-md text-xs font-cinzel transition-colors ${
                  !previewWalking ? 'bg-amber-900 text-amber-100' : 'bg-stone-800 text-stone-400'
                }`}
              >
                Parada (Idle)
              </button>
              <button
                onClick={() => setPreviewWalking(true)}
                className={`px-3 py-1 rounded-md text-xs font-cinzel transition-colors ${
                  previewWalking ? 'bg-amber-900 text-amber-100' : 'bg-stone-800 text-stone-400'
                }`}
              >
                Andando (Walk)
              </button>
            </div>

            {/* Stage Box with ground shadow and grounded alignment */}
            <div className="w-48 h-64 bg-stone-950/80 rounded-xl border border-stone-800/80 flex flex-col items-center justify-end p-2 shadow-inner relative overflow-hidden">
              {/* Floor baseline guide */}
              <div className="absolute bottom-6 inset-x-3 border-b border-stone-800/80" />
              
              {/* Ground Shadow */}
              <div
                className="w-24 h-3 bg-black/70 blur-[2px] rounded-full mb-1 transition-transform duration-75"
                style={{
                  transform: previewWalking
                    ? (previewFrameIdx >= 4 && previewFrameIdx <= 8) || (previewFrameIdx >= 23 && previewFrameIdx <= 28)
                      ? 'scale(1.06)'
                      : previewFrameIdx >= 32 && previewFrameIdx <= 37
                      ? 'scale(0.94)'
                      : 'scale(1)'
                    : 'scale(1)',
                }}
              />

              <img
                src={currentPreviewSrc}
                alt="Luna Preview"
                className="max-w-full max-h-[200px] object-contain object-bottom drop-shadow-md z-10 transition-transform duration-75"
                style={{
                  transform: `scale(${renderScale})`,
                  transformOrigin: 'center bottom',
                }}
              />
            </div>

            <div className="text-center mt-2">
              <p className="text-[11px] text-amber-300 font-cinzel">
                {previewWalking
                  ? `Quadro ${previewFrameIdx + 1} de ${walkFrames.length} — ${
                      previewFrameIdx < Math.floor(walkFrames.length / 2)
                        ? 'Passo 1 (Perna Dianteira)'
                        : 'Passo 2 (Perna Traseira)'
                    }`
                  : 'Pose Estática (Idle)'}
              </p>
              <p className="text-[10px] text-stone-400 font-crimson">
                {previewWalking
                  ? previewFrameIdx < 4
                    ? 'Posição: Contato inicial e assentamento'
                    : previewFrameIdx <= 8
                    ? 'Posição: Down (Amortecimento e transferência de peso)'
                    : previewFrameIdx <= 18
                    ? 'Posição: Impulso e avanço do passo 1'
                    : previewFrameIdx <= 28
                    ? 'Posição: Contato e peso do passo 2'
                    : 'Posição: Elevação e ciclo contínuo'
                  : 'Luna observando o ambiente'}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 pt-4 border-t border-stone-800 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-300 font-cinzel text-xs tracking-wider uppercase transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 rounded-xl bg-amber-900 hover:bg-amber-800 text-amber-100 font-cinzel text-xs font-bold tracking-wider uppercase border border-amber-600/80 shadow-lg flex items-center gap-2 transition-all hover:scale-105"
          >
            <Check size={16} />
            <span>Aplicar à Luna</span>
          </button>
        </div>
      </div>
    </div>
  );
};
