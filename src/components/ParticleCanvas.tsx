import React, { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  fadeSpeed: number;
  type: 'heart' | 'star' | 'petal' | 'glow';
  rotation: number;
  rotSpeed: number;
  color: string;
}

export const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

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

    // Color palettes for particles
    const lightColors = ['#f472b6', '#fb7185', '#fda4af', '#fbbf24', '#c084fc'];
    const darkColors = ['#ec4899', '#f43f5e', '#e879f9', '#fef08a', '#a855f7'];
    const colors = theme === 'dark' ? darkColors : lightColors;

    const particlesCount = Math.min(Math.floor((width * height) / 18000), 55);
    const particles: Particle[] = [];

    const createParticle = (overrideY?: number): Particle => {
      const typeRand = Math.random();
      let type: 'heart' | 'star' | 'petal' | 'glow' = 'glow';
      if (typeRand < 0.35) type = 'heart';
      else if (typeRand < 0.65) type = 'star';
      else if (typeRand < 0.85) type = 'petal';

      return {
        x: Math.random() * width,
        y: overrideY !== undefined ? overrideY : Math.random() * height,
        size: Math.random() * 12 + 6,
        speedX: (Math.random() - 0.5) * 0.8,
        speedY: type === 'petal' ? Math.random() * 0.8 + 0.3 : (Math.random() - 0.5) * 0.5 - 0.2,
        opacity: Math.random() * 0.6 + 0.2,
        fadeSpeed: Math.random() * 0.005 + 0.002,
        type,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
    };

    for (let i = 0; i < particlesCount; i++) {
      particles.push(createParticle());
    }

    const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
      ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, size, 0, size * 1.2);
      ctx.bezierCurveTo(0, size, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
      ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawStar = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.lineTo(Math.cos(((1 + i * 2) * Math.PI) / 4) * (size * 0.3), Math.sin(((1 + i * 2) * Math.PI) / 4) * (size * 0.3));
        ctx.lineTo(Math.cos(((i * 2) * Math.PI) / 4) * size, Math.sin(((i * 2) * Math.PI) / 4) * size);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawPetal = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, opacity: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.5, size * 0.8, Math.PI / 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawGlow = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, opacity: number) => {
      ctx.save();
      ctx.globalAlpha = opacity * 0.5;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, size * 1.5);
      grad.addColorStop(0, color);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, size * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, index) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;

        if (p.x < -20 || p.x > width + 20 || p.y < -20 || p.y > height + 20) {
          particles[index] = createParticle(-10);
        }

        if (p.type === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.color, p.opacity);
        } else if (p.type === 'star') {
          drawStar(ctx, p.x, p.y, p.size, p.color, p.opacity);
        } else if (p.type === 'petal') {
          drawPetal(ctx, p.x, p.y, p.size, p.color, p.opacity, p.rotation);
        } else {
          drawGlow(ctx, p.x, p.y, p.size, p.color, p.opacity);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
    />
  );
};
