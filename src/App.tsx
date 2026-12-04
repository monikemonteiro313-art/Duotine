/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { TitleScreen } from './components/TitleScreen';
import { GameScene } from './components/GameScene';
import { LunaFrameManagerModal } from './components/LunaFrameManagerModal';
import { soundManager } from './audio/soundManager';
import { DEFAULT_LUNA_SPRITES, LunaFrameConfig, preloadLunaFrames } from './config/lunaSprites';

type GameState = 'TITLE' | 'PLAYING';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [lunaFrames, setLunaFrames] = useState<LunaFrameConfig>(DEFAULT_LUNA_SPRITES);
  const [showFrameModal, setShowFrameModal] = useState<boolean>(false);

  useEffect(() => {
    preloadLunaFrames(lunaFrames);
  }, [lunaFrames]);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundManager.setMuted(nextMuted);
  };

  const handleStartGame = () => {
    setGameState('PLAYING');
    soundManager.startMusic();
  };

  const handleBackToTitle = () => {
    setGameState('TITLE');
    soundManager.stopMusic();
  };

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState === 'TITLE' && !showFrameModal && (e.key === 'Enter' || e.code === 'Space')) {
        handleStartGame();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, showFrameModal]);

  return (
    <main className="w-screen h-screen overflow-hidden bg-[#07070a] text-stone-200 select-none">
      {gameState === 'TITLE' ? (
        <TitleScreen
          onStartGame={handleStartGame}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onOpenFrameManager={() => setShowFrameModal(true)}
        />
      ) : (
        <GameScene
          onBackToTitle={handleBackToTitle}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onOpenFrameManager={() => setShowFrameModal(true)}
          frameConfig={lunaFrames}
          onUpdateFrameConfig={setLunaFrames}
        />
      )}

      {/* Shared Sprite Manager Modal */}
      {showFrameModal && (
        <LunaFrameManagerModal
          currentConfig={lunaFrames}
          onSaveConfig={(newConfig) => {
            setLunaFrames(newConfig);
          }}
          onClose={() => setShowFrameModal(false)}
        />
      )}
    </main>
  );
}
