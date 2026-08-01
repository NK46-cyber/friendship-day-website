import React, { useEffect, useRef } from 'react';

export default function GalaxyCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Create Starfield
    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.4,
      alpha: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.02 + 0.005,
      direction: Math.random() > 0.5 ? 1 : -1,
      color: ['#ffffff', '#fde68a', '#a5f3fc', '#fecdd3'][Math.floor(Math.random() * 4)]
    }));

    // Mouse Trail Particles
    const mouseTrail = [];
    const handleMouseMove = (e) => {
      for (let i = 0; i < 2; i++) {
        mouseTrail.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          radius: Math.random() * 2 + 1,
          alpha: 1,
          vx: (Math.random() - 0.5) * 1.2,
          vy: (Math.random() - 0.5) * 1.2,
          color: ['#fb7185', '#38bdf8', '#f59e0b', '#c084fc'][Math.floor(Math.random() * 4)]
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);

    let step = 0;

    const render = () => {
      step += 0.01;
      ctx.clearRect(0, 0, width, height);

      // Draw Soft Aurora Waves
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, 'rgba(5, 5, 20, 0.9)');
      gradient.addColorStop(0.5, 'rgba(15, 23, 42, 0.95)');
      gradient.addColorStop(1, 'rgba(3, 7, 18, 1)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Aurora Lights
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(0, height * (0.3 + i * 0.2));
        for (let x = 0; x <= width; x += 30) {
          const y = height * (0.3 + i * 0.2) + Math.sin(x * 0.003 + step + i) * 60 + Math.cos(step * 0.5) * 30;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();

        const auroraGrad = ctx.createLinearGradient(0, height * 0.2, width, height * 0.8);
        if (i === 0) {
          auroraGrad.addColorStop(0, 'rgba(56, 189, 248, 0.08)');
          auroraGrad.addColorStop(1, 'rgba(192, 132, 252, 0.02)');
        } else if (i === 1) {
          auroraGrad.addColorStop(0, 'rgba(251, 113, 133, 0.08)');
          auroraGrad.addColorStop(1, 'rgba(245, 158, 11, 0.02)');
        } else {
          auroraGrad.addColorStop(0, 'rgba(168, 85, 247, 0.06)');
          auroraGrad.addColorStop(1, 'rgba(56, 189, 248, 0.02)');
        }
        ctx.fillStyle = auroraGrad;
        ctx.fill();
      }

      // Draw Twinkling Stars
      stars.forEach((star) => {
        star.alpha += star.speed * star.direction;
        if (star.alpha > 0.95 || star.alpha < 0.15) {
          star.direction *= -1;
        }

        ctx.save();
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = star.color;
        ctx.shadowBlur = star.radius * 4;
        ctx.shadowColor = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Render Mouse Particle Trails
      for (let i = mouseTrail.length - 1; i >= 0; i--) {
        const p = mouseTrail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.025;

        if (p.alpha <= 0) {
          mouseTrail.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} class="fixed inset-0 pointer-events-none z-0" />;
}
