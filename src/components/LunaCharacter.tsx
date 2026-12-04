import React, { useState, useEffect, useRef } from 'react';
import { PlayerPosition } from '../types/game';
import { LunaFrameConfig } from '../config/lunaSprites';

interface LunaCharacterProps {
  position: PlayerPosition;
  isSpectral: boolean;
  frameConfig: LunaFrameConfig;
}

export const LunaCharacter: React.FC<LunaCharacterProps> = ({
  position,
  isSpectral,
  frameConfig,
}) => {
  const [frameIndex, setFrameIndex] = useState(0);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const accumulatedTimeRef = useRef<number>(0);
  const currentIdxRef = useRef<number>(0);

  // Smooth, high-precision requestAnimationFrame animation loop with delta-time
  useEffect(() => {
    if (!position.isWalking) {
      setFrameIndex(0);
      currentIdxRef.current = 0;
      accumulatedTimeRef.current = 0;
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      return;
    }

    const defaultDuration = frameConfig.walkFrameDurationMs || 45;
    const durations =
      frameConfig.walkDurations && frameConfig.walkDurations.length > 0
        ? frameConfig.walkDurations
        : [defaultDuration];

    const totalFrames = frameConfig.walk.length;
    lastTimeRef.current = performance.now();
    accumulatedTimeRef.current = 0;

    const animateLoop = (now: number) => {
      const delta = now - lastTimeRef.current;
      lastTimeRef.current = now;

      // Guard against huge deltas (e.g. background tab switch)
      const clampedDelta = Math.min(delta, 100);
      accumulatedTimeRef.current += clampedDelta;

      let currentDuration = durations[currentIdxRef.current % durations.length] || defaultDuration;

      while (accumulatedTimeRef.current >= currentDuration && currentDuration > 0) {
        accumulatedTimeRef.current -= currentDuration;
        currentIdxRef.current = (currentIdxRef.current + 1) % totalFrames;
        setFrameIndex(currentIdxRef.current);
        currentDuration = durations[currentIdxRef.current % durations.length] || defaultDuration;
      }

      animFrameRef.current = requestAnimationFrame(animateLoop);
    };

    animFrameRef.current = requestAnimationFrame(animateLoop);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
    };
  }, [position.isWalking, frameConfig.walk, frameConfig.walkDurations, frameConfig.walkFrameDurationMs]);

  // When walking, use active cycle frame; when idle, use profile side idle or first frame
  const idleFrame = frameConfig.idle[0] || frameConfig.idleAngles?.side || frameConfig.walk[0];
  const activeFrameSrc = position.isWalking
    ? frameConfig.walk[frameIndex % frameConfig.walk.length] || frameConfig.walk[0]
    : idleFrame;

  const isFlipped = position.facing === 'left';

  // Ground contact shadow scale dynamics:
  // In the 38-frame cycle, down/impact compression occurs at frames 4-8 and 23-28 (expanded shadow)
  // High passing peak occurs around frames 32-37 (contracted shadow)
  const isDownStep =
    (frameIndex >= 4 && frameIndex <= 8) || (frameIndex >= 23 && frameIndex <= 28);
  const isHighStep = frameIndex >= 32 && frameIndex <= 37;
  const shadowScale = position.isWalking
    ? isDownStep
      ? 1.06
      : isHighStep
      ? 0.94
      : 1.0
    : 1.0;

  return (
    <div
      className="absolute pointer-events-none z-20 select-none"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transition: 'none',
        transform: `translate(-50%, -96%) scale(${0.96 * (frameConfig.renderScale || 1)})`,
        transformOrigin: 'bottom center',
      }}
    >
      {/* Soft Ground Contact Shadow (reacts dynamically to step impact) */}
      <div
        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-28 h-5 bg-black/65 blur-[3px] rounded-full pointer-events-none -z-10 transition-transform duration-100 ease-out"
        style={{
          transform: `scale(${shadowScale})`,
        }}
      />

      {/* Character Sprite Container (horizontally flipped on left facing) */}
      <div
        className="relative flex flex-col items-center justify-end"
        style={{
          transform: isFlipped ? 'scaleX(-1)' : 'scaleX(1)',
          transformOrigin: 'center bottom',
          transition: 'transform 75ms ease-out',
          filter: isSpectral
            ? 'drop-shadow(0 0 16px rgba(220, 38, 38, 0.8)) contrast(115%)'
            : 'drop-shadow(0 12px 10px rgba(0, 0, 0, 0.6))',
        }}
      >
        <img
          src={activeFrameSrc}
          alt="Luna"
          className="h-[240px] w-auto max-w-none object-contain object-bottom pointer-events-none select-none"
          draggable={false}
        />
      </div>
    </div>
  );
};

