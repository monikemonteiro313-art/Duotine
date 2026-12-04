import React, { useEffect, useRef } from 'react';
import { Dimension } from '../types/game';

interface ParticleLayerProps {
  dimension: Dimension;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  opacity: number;
  color: string;
  pulseSpeed: number;
  pulsePhase: number;
}

export const ParticleLayer: React.FC<ParticleLayerProps> = ({ dimension }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Initialize particles
    const particleCount = dimension === 'DUOTINE' ? 55 : 30;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const isRed = dimension === 'DUOTINE';
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: isRed ? Math.random() * 3.5 + 1.2 : Math.random() * 2 + 0.8,
        vx: (Math.random() - 0.5) * (isRed ? 0.6 : 0.25),
        vy: isRed ? -(Math.random() * 0.8 + 0.3) : (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.6 + 0.2,
        color: isRed
          ? Math.random() > 0.4
            ? 'rgba(239, 68, 68, '
            : 'rgba(185, 28, 28, '
          : 'rgba(245, 245, 240, ',
        pulseSpeed: Math.random() * 0.04 + 0.01,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    let lastTime = performance.now();

    const render = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.pulsePhase += p.pulseSpeed;

        // Wrap around boundaries
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const currentOpacity = p.opacity * (0.6 + 0.4 * Math.sin(p.pulsePhase));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${currentOpacity})`;
        ctx.shadowColor = dimension === 'DUOTINE' ? '#ef4444' : '#fef08a';
        ctx.shadowBlur = dimension === 'DUOTINE' ? 8 : 4;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [dimension]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10"
      style={{
        opacity: dimension === 'DUOTINE' ? 0.95 : 0.6,
      }}
    />
  );
};
