import React, { useState, useEffect, useRef } from 'react';
import {
  Dimension,
  RoomId,
  Hotspot,
  InventoryItem,
  Dialogue,
  PlayerPosition,
} from '../types/game';
import { INITIAL_HOTSPOTS, COLLECTIBLE_ITEMS, INTRO_DIALOGUES, INITIAL_ITEMS } from '../data/gameData';
import { LunaCharacter } from './LunaCharacter';
import { MysticAmulet } from './MysticAmulet';
import { InventoryBar } from './InventoryBar';
import { DialogueBox } from './DialogueBox';
import { ParticleLayer } from './ParticleLayer';
import { PuzzleLock } from './PuzzleLock';
import { InspectItemModal } from './InspectItemModal';
import { VictoryModal } from './VictoryModal';
import { LunaFrameManagerModal } from './LunaFrameManagerModal';
import { soundManager } from '../audio/soundManager';
import { DEFAULT_LUNA_SPRITES, LunaFrameConfig, preloadLunaFrames } from '../config/lunaSprites';
import { Volume2, VolumeX, Eye, KeyRound, MessageCircle, DoorOpen, Image as ImageIcon } from 'lucide-react';
import orphanageDormNormal from '../assets/images/orphanage_dorm_normal_1795350306751.jpg';
import orphanageDormDuotine from '../assets/images/orphanage_dorm_duotine_1795350307930.jpg';
import corridorNormal from '../assets/images/fran_corridor_normal_1793920819417.jpg';
import corridorDuotine from '../assets/images/fran_corridor_duotine_1793920818985.jpg';

const SCENE_BACKGROUNDS = [
  orphanageDormNormal,
  orphanageDormDuotine,
  corridorNormal,
  corridorDuotine,
];

interface GameSceneProps {
  onBackToTitle: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenFrameManager?: () => void;
  frameConfig?: LunaFrameConfig;
  onUpdateFrameConfig?: (config: LunaFrameConfig) => void;
}

export const GameScene: React.FC<GameSceneProps> = ({
  onBackToTitle,
  isMuted,
  onToggleMute,
  frameConfig,
  onUpdateFrameConfig,
}) => {
  // Navigation & Reality
  const [currentRoom, setCurrentRoom] = useState<RoomId>('BEDROOM');
  const [dimension, setDimension] = useState<Dimension>('NORMAL');
  const [isWarping, setIsWarping] = useState<boolean>(false);

  // Luna Sprite Frames Configuration & In-memory Preloading
  const [localLunaFrames, setLocalLunaFrames] = useState<LunaFrameConfig>(frameConfig || DEFAULT_LUNA_SPRITES);
  const lunaFrames = frameConfig || localLunaFrames;
  const [showFrameManager, setShowFrameManager] = useState<boolean>(false);

  useEffect(() => {
    preloadLunaFrames(lunaFrames);
  }, [lunaFrames]);

  useEffect(() => {
    SCENE_BACKGROUNDS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Player position & movement
  const [playerPos, setPlayerPos] = useState<PlayerPosition>({
    x: 35,
    y: 85,
    facing: 'right',
    isWalking: false,
    walkDurationMs: 1000,
  });

  // Hotspots & Inventory
  const [hotspots, setHotspots] = useState<Hotspot[]>(INITIAL_HOTSPOTS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_ITEMS);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isInventoryOpen, setIsInventoryOpen] = useState<boolean>(true);

  // Modals & Narrative
  const [currentDialogue, setCurrentDialogue] = useState<Dialogue | null>(null);
  const [dialogueQueue, setDialogueQueue] = useState<Dialogue[]>(INTRO_DIALOGUES);
  const [inspectingItem, setInspectingItem] = useState<InventoryItem | null>(null);
  const [showPuzzleLock, setShowPuzzleLock] = useState<boolean>(false);
  const [showVictory, setShowVictory] = useState<boolean>(false);

  // Progress tracking
  const [isDrawerUnlocked, setIsDrawerUnlocked] = useState<boolean>(false);
  const [isRoomDoorUnlocked, setIsRoomDoorUnlocked] = useState<boolean>(false);
  const [isGateUnlocked, setIsGateUnlocked] = useState<boolean>(false);

  // Hovered hotspot for visual tooltip
  const [hoveredHotspot, setHoveredHotspot] = useState<Hotspot | null>(null);

  // Position is the rendered position, never the previous destination.
  const playerPosRef = useRef(playerPos);
  playerPosRef.current = playerPos;
  const moveFrameRef = useRef<number | null>(null);
  const moveIdRef = useRef(0);

  const cancelMovement = () => {
    moveIdRef.current += 1;
    if (moveFrameRef.current !== null) cancelAnimationFrame(moveFrameRef.current);
    moveFrameRef.current = null;
  };

  useEffect(() => {
    cancelMovement();
    return cancelMovement;
  }, [currentRoom]);

  const moveTo = (x: number, y: number, arrivalFacing?: PlayerPosition['facing'], onArrival?: () => void) => {
    cancelMovement();
    const id = moveIdRef.current;
    const start = playerPosRef.current;
    const distance = Math.hypot(x - start.x, (y - start.y) * 1.5);
    const facing = Math.abs(x - start.x) > 0.01 ? (x > start.x ? 'right' : 'left') : start.facing;
    const duration = Math.max(380, distance * 42);
    const commit = (next: PlayerPosition) => {
      playerPosRef.current = next;
      setPlayerPos(next);
    };
    if (distance < 0.05) {
      commit({ ...start, x, y, facing: arrivalFacing ?? start.facing, isWalking: false });
      onArrival?.();
      return;
    }
    soundManager.playFootstep();
    commit({ ...start, facing, isWalking: true, walkDurationMs: duration });
    const started = performance.now();
    const tick = (now: number) => {
      if (id !== moveIdRef.current) return;
      const progress = Math.min(1, Math.max(0, (now - started) / duration));
      commit({ ...start, x: start.x + (x - start.x) * progress, y: start.y + (y - start.y) * progress,
        facing: progress === 1 ? (arrivalFacing ?? facing) : facing,
        isWalking: progress < 1, walkDurationMs: duration });
      if (progress < 1) moveFrameRef.current = requestAnimationFrame(tick);
      else { moveFrameRef.current = null; onArrival?.(); }
    };
    moveFrameRef.current = requestAnimationFrame(tick);
  };

  // Process intro dialogues on mount
  useEffect(() => {
    if (dialogueQueue.length > 0 && !currentDialogue) {
      setCurrentDialogue(dialogueQueue[0]);
      setDialogueQueue((prev) => prev.slice(1));
    }
  }, [dialogueQueue, currentDialogue]);

  // Keyboard controls listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // If modal or lock is open, only escape or puzzle keys apply
      if (e.key === 'd' || e.key === 'D' || (e.code === 'Space' && !currentDialogue && !showPuzzleLock && !showFrameManager)) {
        e.preventDefault();
        handleToggleDimension();
      } else if (e.key === 'i' || e.key === 'I') {
        setIsInventoryOpen((prev) => !prev);
      } else if (e.key === 'm' || e.key === 'M') {
        onToggleMute();
      } else if (e.key === 'Enter' || e.code === 'Space') {
        if (currentDialogue) {
          handleNextDialogue();
        }
      } else if (e.key === 'Escape') {
        if (inspectingItem) setInspectingItem(null);
        if (showPuzzleLock) setShowPuzzleLock(false);
        if (showFrameManager) setShowFrameManager(false);
        if (selectedItem) setSelectedItem(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dimension, currentDialogue, inspectingItem, showPuzzleLock, showFrameManager, selectedItem]);

  // Dimension Switch Mechanism (Amuleto da Lua Crescente)
  const handleToggleDimension = () => {
    soundManager.playAmuletActivate();
    setIsWarping(true);

    const nextDim: Dimension = dimension === 'NORMAL' ? 'DUOTINE' : 'NORMAL';

    setTimeout(() => {
      setDimension(nextDim);
      soundManager.setDimension(nextDim);
      setIsWarping(false);
    }, 280);
  };

  // Dialogue Progress
  const handleNextDialogue = () => {
    if (dialogueQueue.length > 0) {
      setCurrentDialogue(dialogueQueue[0]);
      setDialogueQueue((prev) => prev.slice(1));
    } else {
      setCurrentDialogue(null);
    }
  };

  const showLunaSpeech = (text: string, speaker: Dialogue['speaker'] = 'Luna', avatar: Dialogue['avatar'] = 'luna') => {
    setCurrentDialogue({
      id: `speech_${Date.now()}`,
      speaker,
      avatar,
      text,
      duotineStyle: dimension === 'DUOTINE',
    });
  };

  // Movement & Scene Click (Click to walk along floor plane)
  const handleSceneClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent moving if clicking inside dialogues or HUD
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('.no-scene-click')) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    // Constrain walking strictly to the realistic walkable floor level
    const clampedY = Math.max(83, Math.min(87, clickY));
    const maxWalkX = currentRoom === 'BEDROOM' ? 71 : 86;
    const clampedX = Math.max(14, Math.min(maxWalkX, clickX));

    moveTo(clampedX, clampedY);
  };

  // A new destination cancels the previous movement and pending interaction.
  const handleHotspotClick = (hotspot: Hotspot, e: React.MouseEvent) => {
    e.stopPropagation();
    const targetX = hotspot.standX ?? Math.max(16, Math.min(84, hotspot.x + hotspot.width / 2));
    const targetY = hotspot.standY ?? 85;
    moveTo(targetX, targetY, hotspot.facingTarget, () => {
      if (selectedItem) handleItemInteraction(hotspot);
      else handleDirectHotspotInteraction(hotspot);
    });
  };

  const handleItemInteraction = (hotspot: Hotspot) => {
    if (!selectedItem) return;

    // Use Hairpin on Bedside Drawer in Bedroom
    if (hotspot.id === 'bedside_drawer' && selectedItem.id === 'hairpin') {
      soundManager.playLockClick(true);
      setIsDrawerUnlocked(true);
      setSelectedItem(null);

      // Collect golden key and midnight note
      setInventory((prev) => [
        ...prev,
        COLLECTIBLE_ITEMS['golden_key'],
        COLLECTIBLE_ITEMS['midnight_note'],
      ]);

      showLunaSpeech(
        'Consegui! O grampo da Luna destravou a fechadura da cômoda! Encontrei a Chave do Dormitório e o bilhete com marcas de patinhas do Sr. Meia-Noite!',
        'Luna',
        'luna'
      );
      return;
    }

    // Use Golden Key on Room Door
    if (hotspot.id === 'room_door' && selectedItem.id === 'golden_key') {
      soundManager.playLockClick(true);
      setIsRoomDoorUnlocked(true);
      setSelectedItem(null);
      showLunaSpeech(
        'A chave de latão girou com um clique pesado! A porta do dormitório está destrancada. Agora Luna pode explorar o corredor!',
        'Luna',
        'luna'
      );
      return;
    }

    // Default mismatch item use
    soundManager.playLockClick(false);
    showLunaSpeech(`Isso não parece surtir efeito em "${hotspot.name}"... Preciso de outra relíquia.`);
  };

  const handleDirectHotspotInteraction = (hotspot: Hotspot) => {
    // 1. Sewn doll in Duotine bedroom: collect hairpin
    if (hotspot.id === 'sewn_doll' && !hotspot.isCollected) {
      soundManager.playItemPickup();
      setInventory((prev) => [...prev, COLLECTIBLE_ITEMS['hairpin']]);
      setHotspots((prev) =>
        prev.map((h) => (h.id === 'sewn_doll' ? { ...h, isCollected: true } : h))
      );
      showLunaSpeech(
        'Encontrei meu grampo de aço fino preso na boneca espectral! Posso usá-lo como gazua para abrir fechaduras frágeis.',
        'Luna',
        'luna'
      );
      return;
    }

    // 2. Room Door in Bedroom
    if (hotspot.id === 'room_door') {
      if (isRoomDoorUnlocked) {
        soundManager.playLockClick(true);
        // Switch to corridor!
        setCurrentRoom('CORRIDOR');
        setPlayerPos({ x: 18, y: 85, facing: 'right', isWalking: false, walkDurationMs: 800 });
        showLunaSpeech('Luna entrou no corredor sombrio do orfanato. O eco dos passos e o sussurro do vento cortam o silêncio...', 'Luna', 'luna');
      } else {
        soundManager.playLockClick(false);
        showLunaSpeech(
          'A porta está trancada por uma pesada fechadura de latão. Luna precisa encontrar a chave do dormitório.',
          'Luna',
          'luna'
        );
      }
      return;
    }

    // 3. Door back to room in Corridor
    if (hotspot.id === 'door_back_to_room') {
      soundManager.playLockClick(true);
      setCurrentRoom('BEDROOM');
      setPlayerPos({ x: 69, y: 85, facing: 'left', isWalking: false, walkDurationMs: 800 });
      return;
    }

    // 4. Ghost in Duotine Corridor
    if (hotspot.id === 'corridor_ghost') {
      soundManager.playRealityWarpSound();
      showLunaSpeech(
        'Luna... O portão para o jardim estelar requer o alinhamento dos 4 selos ancestrais: Psique, Lua, Ankh e Caduceu. Olhe a fenda de luz na parede...',
        'Espírito Guardião',
        'ghost'
      );
      return;
    }

    // 5. Security Gate leading to Garden
    if (hotspot.id === 'security_gate') {
      if (isGateUnlocked) {
        soundManager.playCatMeow();
        setShowVictory(true);
      } else {
        // Open symbol combination lock minigame
        setShowPuzzleLock(true);
      }
      return;
    }

    // 6. Bedside Drawer if already unlocked
    if (hotspot.id === 'bedside_drawer' && isDrawerUnlocked) {
      showLunaSpeech(
        'A gaveta já foi aberta. Não há mais nada útil aqui dentro.',
        'Luna',
        'luna'
      );
      return;
    }

    // Default inspection text for current dimension
    const desc = dimension === 'DUOTINE' ? hotspot.lookText.duotine : hotspot.lookText.normal;
    if (desc) {
      showLunaSpeech(desc, 'Luna', 'luna');
    }
  };

  const handlePuzzleSuccess = () => {
    setIsGateUnlocked(true);
    setShowPuzzleLock(false);
    soundManager.playCatMeow();
    showLunaSpeech(
      'Os cilindros rúnicos se alinharam e o portão se abriu! Ouço o miado carinhoso do Senhor Meia-Noite no jardim!',
      'Luna',
      'luna'
    );
    setTimeout(() => {
      setShowVictory(true);
    }, 1200);
  };

  // Get active background image based on room and dimension
  const getSceneBackground = () => {
    if (currentRoom === 'BEDROOM') {
      return dimension === 'DUOTINE' ? orphanageDormDuotine : orphanageDormNormal;
    }
    return dimension === 'DUOTINE' ? corridorDuotine : corridorNormal;
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black select-none font-crimson">
      {/* Dimensional Warp Screen Overlay Effect */}
      <div
        className={`fixed inset-0 z-40 pointer-events-none transition-all duration-300 ${
          isWarping ? 'bg-amber-400/30 backdrop-invert scale-105' : 'bg-transparent'
        }`}
      />

      {/* Main Interactive Viewport Container */}
      <div
        onClick={handleSceneClick}
        className={`relative w-full h-full cursor-crosshair transition-transform duration-500 overflow-hidden ${
          dimension === 'DUOTINE' ? 'duotine-pulse' : ''
        }`}
      >
        {/* Background Room Illustration */}
        <img
          src={getSceneBackground()}
          alt={currentRoom === 'BEDROOM' ? 'Dormitório do Orfanato' : 'Corredor das Sombras'}
          referrerPolicy="no-referrer"
          draggable={false}
          className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none ${
            currentRoom === 'BEDROOM' && dimension === 'DUOTINE' ? 'scale-[1.02]' : ''
          }`}
        />

        {/* Ambient Vignette & Nightmare Film Grain */}
        <div
          className={`absolute inset-0 pointer-events-none ${
            dimension === 'DUOTINE' ? 'duotine-red-vignette' : 'vignette-overlay'
          }`}
        />

        {/* Live Canvas Particle Layer */}
        <ParticleLayer dimension={dimension} />

        {/* Top Header Bar with Room Title, Frame Customizer & Audio Toggle */}
        <div className="absolute top-4 left-4 z-40 flex items-center gap-3 pointer-events-auto">
          <button
            onClick={onBackToTitle}
            className="px-3 py-1.5 rounded-lg bg-stone-950/85 hover:bg-stone-900 border border-stone-800 text-stone-300 text-xs font-cinzel tracking-wider uppercase transition-colors"
          >
            Menu Principal
          </button>

          <div className="px-3 py-1.5 rounded-lg bg-stone-950/80 border border-stone-800 text-xs text-stone-300 font-cinzel flex items-center gap-2">
            <span className="text-amber-400 font-semibold">Local:</span>
            <span>{currentRoom === 'BEDROOM' ? 'Dormitório do Orfanato' : 'Corredor das Sombras'}</span>
          </div>

          <button
            onClick={() => setShowFrameManager(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-950/80 hover:bg-stone-900 border border-amber-900/60 text-amber-300 text-xs font-cinzel transition-colors"
            title="Importar ou Configurar os Frames da Luna"
          >
            <ImageIcon size={14} />
            <span>Frames Luna</span>
          </button>

          <button
            onClick={onToggleMute}
            className="p-1.5 rounded-lg bg-stone-950/80 hover:bg-stone-900 border border-stone-800 text-stone-300 transition-colors"
            title="Alternar Áudio"
          >
            {isMuted ? <VolumeX size={16} className="text-red-400" /> : <Volume2 size={16} className="text-amber-400" />}
          </button>
        </div>

        {/* Mystic Crescent Moon Amulet in Top Right */}
        <MysticAmulet
          dimension={dimension}
          onToggle={handleToggleDimension}
          disabled={isWarping}
        />

        {/* Interactive Hotspots Over Scene */}
        {hotspots
          .filter(
            (h) =>
              h.roomId === currentRoom &&
              (h.dimension === 'BOTH' || h.dimension === dimension) &&
              !h.isCollected
          )
          .map((hotspot) => {
            return (
              <div
                key={hotspot.id}
                onClick={(e) => handleHotspotClick(hotspot, e)}
                onMouseEnter={() => setHoveredHotspot(hotspot)}
                onMouseLeave={() => setHoveredHotspot(null)}
                className="absolute z-20 transition-all cursor-pointer group"
                style={{
                  left: `${hotspot.x}%`,
                  top: `${hotspot.y}%`,
                  width: `${hotspot.width}%`,
                  height: `${hotspot.height}%`,
                }}
              >
                {/* Subtle hotspot glow affordance on hover */}
                <div
                  className={`w-full h-full rounded-lg transition-all duration-300 opacity-0 group-hover:opacity-100 ${
                    dimension === 'DUOTINE'
                      ? 'bg-red-500/20 border-2 border-red-500/80 shadow-[0_0_20px_rgba(239,68,68,0.5)]'
                      : 'bg-amber-400/15 border-2 border-amber-300/60 shadow-[0_0_15px_rgba(251,191,36,0.3)]'
                  }`}
                />

                {/* Hotspot Action Icon Indicator on Hover */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all pointer-events-none p-1.5 rounded-full bg-stone-950/90 border border-stone-700 text-stone-200 shadow-md">
                  <HotspotActionIcon cursor={hotspot.cursor} />
                </div>
              </div>
            );
          })}

        {/* Hovered Object Action Tooltip */}
        {hoveredHotspot && (
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none px-4 py-1.5 rounded-lg bg-stone-950/90 border border-stone-700/80 text-amber-200 text-xs font-cinzel tracking-wider shadow-lg flex items-center gap-2">
            <HotspotActionIcon cursor={hoveredHotspot.cursor} />
            <span>
              {selectedItem
                ? `Usar ${selectedItem.name} em ${hoveredHotspot.name}`
                : hoveredHotspot.name}
            </span>
          </div>
        )}

        {/* Luna Character Sprite */}
        <LunaCharacter
          position={playerPos}
          isSpectral={dimension === 'DUOTINE'}
          frameConfig={lunaFrames}
        />

        {/* Story Dialogue Box */}
        <DialogueBox
          dialogue={currentDialogue}
          onNext={handleNextDialogue}
          isDuotine={dimension === 'DUOTINE'}
        />

        {/* Inventory Drawer Bar */}
        <InventoryBar
          items={inventory}
          selectedItem={selectedItem}
          onSelectItem={setSelectedItem}
          onInspectItem={setInspectingItem}
          isOpen={isInventoryOpen}
          onToggleOpen={() => setIsInventoryOpen((prev) => !prev)}
        />
      </div>

      {/* Item Inspection Close-up Modal */}
      {inspectingItem && (
        <InspectItemModal
          item={inspectingItem}
          onClose={() => setInspectingItem(null)}
          isDuotine={dimension === 'DUOTINE'}
        />
      )}

      {/* Garden Security Symbol Combination Lock Minigame */}
      {showPuzzleLock && (
        <PuzzleLock
          onSuccess={handlePuzzleSuccess}
          onClose={() => setShowPuzzleLock(false)}
        />
      )}

      {/* Luna Sprite Frame Manager Modal */}
      {showFrameManager && (
        <LunaFrameManagerModal
          currentConfig={lunaFrames}
          onSaveConfig={(newConfig) => {
            setLocalLunaFrames(newConfig);
            if (onUpdateFrameConfig) onUpdateFrameConfig(newConfig);
          }}
          onClose={() => setShowFrameManager(false)}
        />
      )}

      {/* Victory Reunion Modal */}
      {showVictory && (
        <VictoryModal
          onRestart={() => {
            setShowVictory(false);
            setCurrentRoom('BEDROOM');
            setDimension('NORMAL');
            soundManager.setDimension('NORMAL');
            setInventory(INITIAL_ITEMS);
            setPlayerPos({ x: 35, y: 85, facing: 'right', isWalking: false, walkDurationMs: 1000 });
            setIsDrawerUnlocked(false);
            setIsRoomDoorUnlocked(false);
            setIsGateUnlocked(false);
            setHotspots(INITIAL_HOTSPOTS);
          }}
          onExplore={() => {
            setShowVictory(false);
          }}
        />
      )}
    </div>
  );
};

const HotspotActionIcon: React.FC<{ cursor: Hotspot['cursor'] }> = ({ cursor }) => {
  switch (cursor) {
    case 'look':
      return <Eye size={14} className="text-amber-300" />;
    case 'interact':
      return <KeyRound size={14} className="text-amber-300" />;
    case 'door':
      return <DoorOpen size={14} className="text-amber-300" />;
    case 'talk':
      return <MessageCircle size={14} className="text-cyan-300" />;
    default:
      return <Eye size={14} />;
  }
};
