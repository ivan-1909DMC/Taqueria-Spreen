import { useEffect, useRef } from 'react';

interface ConfettiProps {
  active: boolean;
  onComplete?: () => void;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  color: string;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  gravity: number;
  opacity: number;
}

export default function Confetti({ active, onComplete }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const handleResize = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const colors = [
      '#FF4500', // Deep Orange
      '#FFD700', // Gold
      '#10B981', // Emerald Green
      '#EF4444', // Tomato Red
      '#3B82F6', // Cobalt Blue
      '#EC4899', // Hot Pink
      '#8B5CF6'  // Purple
    ];

    // Initialize particles
    // Spawn from bottom/center & sides to give a beautiful celebratory splash!
    const createParticle = (side: 'left' | 'right' | 'center'): Particle => {
      let x = canvas.width / 2;
      let angle = -Math.PI / 2 + (Math.random() * 0.5 - 0.25); // Spray upwards
      let speed = 12 + Math.random() * 15;

      if (side === 'left') {
        x = 0;
        angle = -Math.PI / 4 + (Math.random() * 0.3 - 0.15); // Spray up-right
        speed = 15 + Math.random() * 15;
      } else if (side === 'right') {
        x = canvas.width;
        angle = -3 * Math.PI / 4 + (Math.random() * 0.3 - 0.15); // Spray up-left
        speed = 15 + Math.random() * 15;
      }

      const y = side === 'center' ? canvas.height : canvas.height * 0.8;

      return {
        x,
        y,
        size: 5 + Math.random() * 12,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedX: Math.cos(angle) * speed,
        speedY: Math.sin(angle) * speed,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() * 8 - 4) * 2,
        gravity: 0.35 + Math.random() * 0.25,
        opacity: 1
      };
    };

    // Burst 150 particles
    for (let i = 0; i < 60; i++) {
      particles.push(createParticle('center'));
    }
    for (let i = 0; i < 45; i++) {
      particles.push(createParticle('left'));
    }
    for (let i = 0; i < 45; i++) {
      particles.push(createParticle('right'));
    }

    let startTime = Date.now();
    const duration = 4500; // 4.5 seconds

    const updatePlay = () => {
      const elapsed = Date.now() - startTime;
      if (elapsed > duration) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (onComplete) onComplete();
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, idx) => {
        p.speedY += p.gravity;
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;
        
        // slowly fade out after 2.5 seconds
        if (elapsed > 2000) {
          p.opacity -= 0.015;
        }

        if (p.opacity > 0) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.opacity);
          
          // Draw rectangle confetti piece
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
          ctx.restore();
        }
      });

      // Filter particles still inside or visible
      particles = particles.filter(p => p.y < canvas.height + 50 && p.opacity > 0);

      animationFrameId = requestAnimationFrame(updatePlay);
    };

    updatePlay();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <canvas
      id="confetti-canvas"
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 w-full h-full"
    />
  );
}
