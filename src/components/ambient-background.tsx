"use client";
import { useEffect, useRef } from "react";

/**
 * Premium ambient background — sparse parallax particles + slow gradient orbs.
 * No Three.js, no heavy GPU work. Closer to Linear / Vercel / Arc.
 */
export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;

    type P = { x: number; y: number; r: number; vx: number; vy: number; a: number };
    let particles: P[] = [];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      // Cap DPR at 1.5 on mobile for perf, 2 on desktop
      const cappedDpr = Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 2);
      canvas.width = w * cappedDpr;
      canvas.height = h * cappedDpr;
      ctx.setTransform(cappedDpr, 0, 0, cappedDpr, 0, 0);
      // Re-seed based on screen area — fewer particles on mobile for perf
      const area = w * h;
      const divisor = w < 768 ? 45000 : 28000;
      const count = Math.min(w < 768 ? 30 : 60, Math.floor(area / divisor));
      particles = Array.from({ length: count }).map(() => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.2 + 0.3,
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.08,
        a: Math.random() * 0.5 + 0.2,
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    let mouseX = w / 2;
    let mouseY = h / 2;
    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      // Read foreground color for theme-aware particles
      const fg = getComputedStyle(document.documentElement).getPropertyValue("--foreground").trim() || "#FAFAFA";
      for (const p of particles) {
        // Subtle parallax towards mouse
        const dx = (mouseX - w / 2) * 0.0008 * p.r;
        const dy = (mouseY - h / 2) * 0.0008 * p.r;
        p.x += p.vx + dx;
        p.y += p.vy + dy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = fg;
        ctx.globalAlpha = p.a;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-background">
      {/* Gradient orbs — colors via CSS vars that adapt to theme */}
      <div
        className="orb"
        style={{
          width: 720,
          height: 720,
          background: "radial-gradient(circle, var(--orb-1), transparent 60%)",
          top: "-15%",
          left: "-10%",
          animation: "orbFloat1 28s ease-in-out infinite",
        }}
      />
      <div
        className="orb"
        style={{
          width: 640,
          height: 640,
          background: "radial-gradient(circle, var(--orb-2), transparent 60%)",
          bottom: "-15%",
          right: "-8%",
          animation: "orbFloat2 32s ease-in-out infinite",
        }}
      />
      <div
        className="orb"
        style={{
          width: 480,
          height: 480,
          background: "radial-gradient(circle, var(--orb-3), transparent 60%)",
          top: "40%",
          left: "55%",
          opacity: 0.4,
          animation: "orbFloat3 36s ease-in-out infinite",
        }}
      />

      {/* Canvas particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid opacity-50" />

      {/* Top fade */}
      <div
        className="absolute inset-x-0 top-0 h-32"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8, 8, 12, 0.6), transparent)",
        }}
      />
      {/* Bottom fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background:
            "linear-gradient(to top, rgba(8, 8, 12, 0.6), transparent)",
        }}
      />
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(8, 8, 12, 0.5) 100%)",
        }}
      />

      <style jsx>{`
        @keyframes orbFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(60px, 80px) scale(1.1); }
        }
        @keyframes orbFloat2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-80px, -60px) scale(1.08); }
        }
        @keyframes orbFloat3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, -80px) scale(1.15); }
        }
      `}</style>
    </div>
  );
}
