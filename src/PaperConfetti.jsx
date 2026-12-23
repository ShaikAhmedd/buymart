import { useEffect, useRef } from "react";

const COLORS = ["#ff2d2d", "#00d4ff", "#ff5fa2", "#5ee6a8"]; // bright red, cyan, pink, mint green
const SHAPES = ["square", "circle", "rect", "star"];

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function drawStar(ctx, r) {
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const outer = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const inner = outer + Math.PI / 5;
    const ox = Math.cos(outer) * r;
    const oy = Math.sin(outer) * r;
    const ix = Math.cos(inner) * r * 0.5;
    const iy = Math.sin(inner) * r * 0.5;
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();
}

export default function PaperConfetti({ active = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const originX = width * 0.5;
    const originY = Math.max(40, height * 0.08);
    const pieces = Array.from({ length: 140 }, () => {
      const angle = -Math.PI / 2 + rand(-0.85, 0.85); // fountain burst upward
      const speed = rand(7, 15);
      const size = rand(7, 13);
      return {
        x: originX + rand(-24, 24),
        y: originY + rand(-10, 10),
        vx: Math.cos(angle) * speed * rand(0.75, 1.2),
        vy: Math.sin(angle) * speed * rand(0.85, 1.15),
        size,
        w: size * rand(0.9, 1.6),
        h: size * rand(0.55, 1.0),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
        rotation: rand(0, Math.PI * 2),
        vr: rand(-0.2, 0.2),
      };
    });

    const duration = 2500;
    const gravity = 0.22;
    const drag = 0.985;
    const start = performance.now();
    let raf = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      ctx.clearRect(0, 0, width, height);

      let alive = false;
      for (const p of pieces) {
        p.vx *= drag;
        p.vy = p.vy * drag + gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;

        const alpha = 1 - t;
        if (alpha <= 0) continue;
        alive = true;

        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === "square") {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        } else if (p.shape === "rect") {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else {
          drawStar(ctx, p.size * 0.65);
        }

        ctx.restore();
      }

      if (alive && elapsed < duration + 80) {
        raf = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    />
  );
}
