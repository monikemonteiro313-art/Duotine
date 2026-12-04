/**
 * Configuration and Asset Manager for Luna's Sprite Frames
 * Contains Idle poses and the official 10-frame walk cycle with customized frame timings.
 */

export interface LunaFrameConfig {
  idle: string[]; // List of image paths for idle state
  walk: string[]; // 10 frames in sequence 01 to 10
  walkDurations: number[]; // ms duration per frame
  idleAngles: {
    front: string;
    threeQuarter: string;
    side: string;
    threeQuarterBack: string;
    back: string;
  };
  avatarPortrait: string;
  walkFrameDurationMs: number; // fallback default
  idleFrameDurationMs: number;
  renderScale: number;
}

// Complete 38-frame walk cycle sequence extracted from Luna's official animation
export const LUNA_WALK_38_FRAMES: string[] = Array.from({ length: 38 }, (_, i) => 
  `/assets/luna/walk/frame_${String(i + 1).padStart(3, '0')}.png`
);

export const DEFAULT_LUNA_SPRITES: LunaFrameConfig = {
  idle: [
    '/assets/luna/walk/frame_001.png',
  ],
  walk: LUNA_WALK_38_FRAMES,
  // 45ms per frame yields 1710ms for a full double-step cycle (~22.2 FPS)
  walkDurations: Array(38).fill(45),
  idleAngles: {
    front: '/assets/luna/luna_idle_front.png',
    threeQuarter: '/assets/luna/luna_idle_34.png',
    side: '/assets/luna/walk/frame_001.png',
    threeQuarterBack: '/assets/luna/luna_idle_34_back.png',
    back: '/assets/luna/luna_idle_back.png',
  },
  avatarPortrait: '/assets/luna/luna_avatar_portrait.png',
  walkFrameDurationMs: 45,
  idleFrameDurationMs: 800,
  renderScale: 1.0,
};

// Memory texture cache for smooth zero-flicker frame transitions
const imageCache = new Map<string, HTMLImageElement>();

export function preloadLunaFrames(config: LunaFrameConfig) {
  const allUrls = [
    ...config.idle,
    ...config.walk,
    config.avatarPortrait,
    config.idleAngles.front,
    config.idleAngles.threeQuarter,
    config.idleAngles.side,
    config.idleAngles.threeQuarterBack,
    config.idleAngles.back,
  ];

  allUrls.forEach((url) => {
    if (url && !imageCache.has(url)) {
      const img = new Image();
      img.src = url;
      imageCache.set(url, img);
    }
  });
}
