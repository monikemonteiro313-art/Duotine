export type GameState = 'TITLE' | 'PLAYING' | 'INSPECTING_ITEM' | 'PUZZLE_LOCK' | 'VICTORY' | 'ABOUT_MODAL';

export type Dimension = 'NORMAL' | 'DUOTINE';

export type RoomId = 'BEDROOM' | 'CORRIDOR';

export interface InventoryItem {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  icon: string; // SVG path or descriptor
  inspectable?: boolean;
  canCombineWith?: string;
  combinedResultId?: string;
}

export type CursorType = 'look' | 'interact' | 'door' | 'talk';

export interface Hotspot {
  id: string;
  roomId: RoomId;
  dimension: Dimension | 'BOTH';
  x: number; // percentage (0-100)
  y: number; // percentage (0-100)
  width: number; // percentage
  height: number; // percentage
  name: string;
  cursor: CursorType;
  requiredItemId?: string;
  requiresItemMessage?: string;
  isUnlocked?: boolean;
  isCollected?: boolean;
  highlightShape?: 'rect' | 'circle';
  standX?: number; // Ground destination x for character standing
  standY?: number; // Ground destination y for character standing
  facingTarget?: 'left' | 'right';
  lookText: {
    normal: string;
    duotine: string;
  };
}

export interface Dialogue {
  id: string;
  speaker: 'Luna' | 'Sr. Meia-Noite' | 'Espírito Sussurrante' | 'Espírito Guardião' | 'Sombra do Passado' | 'Guardião';
  speakerTitle?: string;
  text: string;
  avatar: 'luna' | 'cat' | 'ghost' | 'shadow' | 'doctor';
  duotineStyle?: boolean;
}

export interface PlayerPosition {
  x: number; // 0 to 100 percentage
  y: number; // 0 to 100 percentage
  facing: 'left' | 'right';
  isWalking: boolean;
  walkDurationMs?: number;
}
