import { useEffect, useRef } from "react";

export default function FooterParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const mask = document.createElement("canvas");
    const m = mask.getContext("2d", { willReadFrequently: true });

    let W, H, particles = [], animId, last = 0, scale = 1;
    const mouse = { x: -9999, y: -9999 };

    function build() {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      if (!W || !H) return;
      scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width  = Math.round(W * scale);
      canvas.height = Math.round(H * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);

      mask.width  = W;
      mask.height = H;

      const pad = Math.max(16, W * 0.06);
      const maxW = W - pad * 2;
      let size = Math.min(maxW / 3.1, H * 0.42, 220);

      m.clearRect(0, 0, W, H);
      m.textAlign    = "center";
      m.textBaseline = "middle";
      m.fillStyle    = "#fff";

      m.font = `900 ${size}px Arial, sans-serif`;
      const w1 = m.measureText("Buymart").width;
      if (w1 > maxW) size *= maxW / w1;

      m.font = `700 ${size * 0.19}px Arial, sans-serif`;
      const w2 = m.measureText("E L E C T R O N I C S").width;
      if (w2 > maxW * 0.94) size *= (maxW * 0.94) / w2;

      const cy = H * 0.48;
      m.font = `900 ${size}px Arial, sans-serif`;
      m.fillText("Buymart", W / 2, cy - size * 0.16);
      m.font = `700 ${size * 0.19}px Arial, sans-serif`;
      m.fillText("E L E C T R O N I C S", W / 2, cy + size * 0.48);

      const data = m.getImageData(0, 0, W, H).data;
      particles = [];
      const gap = W < 420 ? 2 : W < 700 ? 2.3 : 2.5;

      for (let y = 0; y < H; y += gap) {
        for (let x = 0; x < W; x += gap) {
          const i = (Math.floor(y) * W + Math.floor(x)) * 4;
          if (data[i + 3] > 120) {
            particles.push({
              x:      x + (Math.random() - 0.5),
              y:      y + (Math.random() - 0.5),
              ox:     x,
              oy:     y,
              vx:     0,
              vy:     0,
              phase:  Math.random() * 6.28,
              bright: Math.random(),
              accent: x > W * 0.60 && x < W * 0.69,
            });
          }
        }
      }
    }

    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }
    function clearMouse() { mouse.x = -9999; mouse.y = -9999; }

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", clearMouse);

    function frame(t) {
      if (!W || !H) { animId = requestAnimationFrame(frame); return; }
      const dt = Math.min(2, (t - last) / 16.67 || 1);
      last = t;

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      ctx.fillStyle = isDark ? "#171c24" : "#f0f2f5";
      ctx.fillRect(0, 0, W, H);

      const radius = Math.min(100, Math.max(42, W * 0.085));
      const r2     = radius * radius;
      const base = isDark ? "238,241,245" : "30,30,30";

      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;

        if (d2 < r2 && d2 > 0) {
          const d     = Math.sqrt(d2);
          const force = (1 - d / radius) * 2.7;
          p.vx += (dx / d) * force * dt;
          p.vy += (dy / d) * force * dt;
        }

        p.vx += (p.ox - p.x) * 0.035 * dt;
        p.vy += (p.oy - p.y) * 0.035 * dt;
        p.vx *= Math.pow(0.82, dt);
        p.vy *= Math.pow(0.82, dt);
        p.x  += p.vx * dt;
        p.y  += p.vy * dt;

        const a = 0.34 + p.bright * 0.48 + Math.sin(t * 0.0015 + p.phase) * 0.08;
        ctx.fillStyle = p.accent
          ? `rgba(56,180,220,${a})`
          : `rgba(${base},${a})`;
        ctx.fillRect(p.x, p.y, 1.45, 1.45);
      }

      if (mouse.x > 0 && mouse.x < W && mouse.y > 0 && mouse.y < H) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, radius * 0.55, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(56,180,220,.35)";
        ctx.lineWidth   = 1;
        ctx.stroke();
      }

      animId = requestAnimationFrame(frame);
    }

    const ro = new ResizeObserver(() => build());
    ro.observe(canvas);
    build();
    animId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", clearMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Buymart Electronics interactive particle logo"
      style={{ display: "block", width: "100%", height: "100%", touchAction: "none" }}
    />
  );
}
