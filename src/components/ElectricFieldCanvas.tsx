"use client";

import { useEffect, useRef } from "react";
import { observeSectionVisibility, prefersReducedMotion } from "@/lib/scroll";
import "./ElectricFieldCanvas.css";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  pulseOffset: number;
}

export default function ElectricFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (prefersReducedMotion()) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    const pointer = { x: 0.5, y: 0.5, active: false };

    const particles: Particle[] = [];
    const particleCount = 42;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45 + 0.15,
          vy: (Math.random() - 0.5) * 0.28,
          size: Math.random() * 2.2 + 1,
          alpha: Math.random() * 0.5 + 0.25,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
    };

    resize();
    seedParticles();

    const handleResize = () => {
      resize();
      seedParticles();
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / Math.max(1, rect.width);
      pointer.y = (e.clientY - rect.top) / Math.max(1, rect.height);
      pointer.active = true;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const render = (now: number) => {
      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;

      // Subtle electric-green horizontal energy arcs
      ctx.lineWidth = 1;
      for (let band = 0; band < 3; band++) {
        ctx.beginPath();
        const baseY = height * (0.34 + band * 0.18);
        ctx.strokeStyle =
          band === 1 ? "rgba(199, 240, 0, 0.14)" : "rgba(181, 230, 29, 0.08)";

        for (let x = 0; x <= width; x += 28) {
          const wave =
            Math.sin(x * 0.006 + t * (1.2 + band * 0.35) + band) * 16 +
            (pointer.active ? (pointer.y - 0.5) * 24 : 0);
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Charged particles + nearby connections
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x > width + 10) p.x = -10;
        if (p.x < -10) p.x = width + 10;
        if (p.y > height + 10) p.y = -10;
        if (p.y < -10) p.y = height + 10;

        const pulse = 0.65 + 0.35 * Math.sin(t * 2.4 + p.pulseOffset);
        ctx.fillStyle = `rgba(181, 230, 29, ${p.alpha * pulse})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 15000) {
            const lineAlpha = (1 - distSq / 15000) * 0.14;
            ctx.strokeStyle = `rgba(181, 230, 29, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    const stopObserving = observeSectionVisibility(canvas, (visible) => {
      isVisible = visible;
      if (visible) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = window.requestAnimationFrame(render);
      } else {
        window.cancelAnimationFrame(animationFrameId);
      }
    });

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      stopObserving();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="electric-field-canvas"
      aria-hidden="true"
    />
  );
}
