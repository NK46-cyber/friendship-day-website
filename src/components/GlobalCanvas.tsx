"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  layer: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  life: number;
  maxLife: number;
}

export default function GlobalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse tracking for cursor glow and parallax
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      isHovering: false,
    };

    const stars: Star[] = [];
    const particles: Particle[] = [];

    // Initialize 250 stars with layers for depth
    for (let i = 0; i < 250; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.8 + 0.4,
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        layer: Math.random() * 3 + 1,
      });
    }

    // Initialize ambient floating particles (fireflies/pollen)
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4 - 0.1,
        size: Math.random() * 2.5 + 1,
        alpha: Math.random() * 0.6 + 0.2,
        color: i % 2 === 0 ? "rgba(157, 78, 221, " : "rgba(76, 201, 240, ",
        life: Math.random() * 300,
        maxLife: 300 + Math.random() * 200,
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.isHovering = true;

      // Spawn cursor trail particles
      if (Math.random() < 0.3) {
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8 - 0.3,
          size: Math.random() * 2 + 1,
          alpha: 0.9,
          color: Math.random() > 0.5 ? "rgba(255, 183, 3, " : "rgba(255, 133, 161, ",
          life: 0,
          maxLife: 40 + Math.random() * 30,
        });
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    let auroraTime = 0;

    const render = () => {
      // Smooth mouse damping
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // 1. Draw subtle mouse glow spot
      if (mouse.isHovering) {
        const glowGradient = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          350
        );
        glowGradient.addColorStop(0, "rgba(157, 78, 221, 0.08)");
        glowGradient.addColorStop(0.5, "rgba(76, 201, 240, 0.04)");
        glowGradient.addColorStop(1, "rgba(3, 3, 8, 0)");
        ctx.fillStyle = glowGradient;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Draw Aurora Borealis wave effect
      auroraTime += 0.004;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const auroraGradient = ctx.createLinearGradient(
        0,
        0,
        width,
        height * 0.7
      );
      const shift1 = Math.sin(auroraTime) * 0.1;
      const shift2 = Math.cos(auroraTime * 0.8) * 0.1;

      auroraGradient.addColorStop(0, "rgba(10, 14, 35, 0)");
      auroraGradient.addColorStop(Math.min(1, Math.max(0, 0.3 + shift1)), "rgba(88, 28, 135, 0.08)");
      auroraGradient.addColorStop(Math.min(1, Math.max(0, 0.5 + shift2)), "rgba(20, 184, 166, 0.07)");
      auroraGradient.addColorStop(1, "rgba(3, 3, 8, 0)");

      ctx.fillStyle = auroraGradient;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // 3. Draw Stars with Parallax
      const offsetX = (mouse.x - width / 2) * 0.015;
      const offsetY = (mouse.y - height / 2) * 0.015;

      stars.forEach((star) => {
        star.alpha += Math.sin(Date.now() * star.twinkleSpeed) * 0.01;
        if (star.alpha > 0.9) star.alpha = 0.9;
        if (star.alpha < 0.2) star.alpha = 0.2;

        const px = star.x + offsetX * star.layer;
        const py = star.y + offsetY * star.layer;

        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Extra outer glow for larger stars
        if (star.size > 1.4) {
          ctx.fillStyle = `rgba(216, 180, 254, ${star.alpha * 0.3})`;
          ctx.beginPath();
          ctx.arc(px, py, star.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 4. Update and Draw Floating Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        // Fade in & out curve
        const progress = p.life / p.maxLife;
        let currentAlpha = p.alpha;
        if (progress < 0.2) {
          currentAlpha = p.alpha * (progress / 0.2);
        } else if (progress > 0.7) {
          currentAlpha = p.alpha * (1 - (progress - 0.7) / 0.3);
        }

        ctx.fillStyle = `${p.color}${Math.max(0, currentAlpha)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Wrap or remove
        if (p.life >= p.maxLife) {
          if (i >= 40) {
            particles.splice(i, 1);
          } else {
            p.x = Math.random() * width;
            p.y = height + 10;
            p.life = 0;
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas id="global-canvas" ref={canvasRef} />;
}
