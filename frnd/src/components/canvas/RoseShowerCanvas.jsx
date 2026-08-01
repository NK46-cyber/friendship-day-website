import React, { useEffect, useRef } from 'react';

export default function RoseShowerCanvas({ triggerCount }) {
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

    // Active Rose Petals
    const petals = [];

    const createPetal = (x, y) => ({
      x: x || Math.random() * width,
      y: y || -20,
      size: Math.random() * 14 + 10,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.05,
      vx: (Math.random() - 0.5) * 2,
      vy: Math.random() * 2 + 1.5,
      alpha: 1,
      pinkEdge: `hsl(${Math.random() * 20 + 340}, 90%, 65%)`
    });

    // Spawn 80 petals when triggerCount increases
    if (triggerCount > 0) {
      for (let i = 0; i < 90; i++) {
        petals.push(createPetal(Math.random() * width, Math.random() * -200));
      }
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.x += Math.sin(p.rotation) * 0.8 + p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        if (p.y > height + 40) {
          petals.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        // Draw White Rose Petal with Pink Outer Glow Edge
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-p.size, -p.size * 1.2, -p.size * 1.4, p.size * 0.8, 0, p.size * 1.5);
        ctx.bezierCurveTo(p.size * 1.4, p.size * 0.8, p.size, -p.size * 1.2, 0, 0);

        // Petal Gradient: Creamy White Center -> Pink Edges
        const grad = ctx.createRadialGradient(0, p.size * 0.2, 1, 0, p.size * 0.2, p.size * 1.2);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.6, '#fff1f2');
        grad.addColorStop(1, p.pinkEdge);

        ctx.fillStyle = grad;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.pinkEdge;
        ctx.fill();

        // Subtle Petal Vein Detail
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.25)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, p.size * 1.2);
        ctx.stroke();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [triggerCount]);

  return <canvas ref={canvasRef} class="fixed inset-0 pointer-events-none z-50" />;
}
