import { useEffect, useRef } from "react";

const DEAD_ZONE = 0.4; // stay locked in the wordmark while centered in view
const LERP_EASE = 0.09; // per 60fps frame (scaled by dt in the RAF loop)

function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function FooterParticles({ targetId = "particle-banner" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const mask = document.createElement("canvas");
    const m = mask.getContext("2d", { willReadFrequently: true });

    let W, H, particles = [], animId, last = 0, scale = 1;
    let progress = 0;
    let scrollDirty = true;
    const mouse = { x: -9999, y: -9999 };

    function computeScrollProgress() {
      const target = (targetId && document.getElementById(targetId))
        || canvas.closest(".particle-banner")
        || canvas;
      if (!target) return 0;
      const rect = target.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // 0 when the section is centered in view, 1 when a full viewport away.
      const distance = Math.abs(rect.top + rect.height / 2 - vh / 2) / vh;
      return Math.min(1, Math.max(0, (distance - DEAD_ZONE) / (1 - DEAD_ZONE)));
    }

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
      // Fixed seed keeps scatter directions stable across rebuilds/resizes.
      const rand = mulberry32(20261223);
      const spread = Math.max(70, Math.min(200, Math.min(W, H) * 0.55));

      for (let y = 0; y < H; y += gap) {
        for (let x = 0; x < W; x += gap) {
          const i = (Math.floor(y) * W + Math.floor(x)) * 4;
          if (data[i + 3] > 120) {
            const angle  = Math.atan2(y - H / 2, x - W / 2) + (rand() - 0.5) * 1.4;
            const dist   = spread * (0.35 + rand() * 0.85);
            particles.push({
              homeX:   x,
              homeY:   y,
              x,
              y,
              scatterX: Math.cos(angle) * dist,
              scatterY: Math.sin(angle) * dist,
              stagger:  0.75 + rand() * 0.5,
              alphaMin: 0.12 + rand() * 0.2,
              hoverX:   0,
              hoverY:   0,
              hoverVX:  0,
              hoverVY:  0,
              phase:    rand() * 6.28,
              bright:   rand(),
              accent:   x > W * 0.60 && x < W * 0.69,
            });
          }
        }
      }

      scrollDirty = true;
    }

    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }
    function clearMouse() { mouse.x = -9999; mouse.y = -9999; }

    // Passive + RAF-throttled: the scroll listener only flags a recompute,
    // which happens inside the existing animation frame.
    function onScroll() { scrollDirty = true; }
    function onResize() { scrollDirty = true; }

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", clearMouse);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    function frame(t) {
      if (!W || !H) { animId = requestAnimationFrame(frame); return; }
      const dt = Math.min(2, (t - last) / 16.67 || 1);
      last = t;

      if (scrollDirty) {
        progress = computeScrollProgress();
        scrollDirty = false;
      }

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      ctx.fillStyle = isDark ? "#171c24" : "#f0f2f5";
      ctx.fillRect(0, 0, W, H);

      const radius = Math.min(100, Math.max(42, W * 0.085));
      const r2     = radius * radius;
      const ease   = 1 - Math.pow(1 - LERP_EASE, dt);
      const damp   = Math.pow(0.82, dt);
      const base   = isDark ? "238,241,245" : "30,30,30";

      for (const p of particles) {
        // 1) Scroll target: home + fixed scatter vector (with slight per-particle stagger).
        const pp = Math.min(1, progress * p.stagger);
        const tx = p.homeX + p.scatterX * pp;
        const ty = p.homeY + p.scatterY * pp;
        p.x += (tx - p.x) * ease;
        p.y += (ty - p.y) * ease;

        // 2) Mouse/hover repulsion as a separate spring offset; never touches homeX/homeY.
        const dx = (p.x + p.hoverX) - mouse.x;
        const dy = (p.y + p.hoverY) - mouse.y;
        const d2 = dx * dx + dy * dy;

        if (d2 < r2 && d2 > 0) {
          const d     = Math.sqrt(d2);
          const force = (1 - d / radius) * 2.7;
          p.hoverVX += (dx / d) * force * dt;
          p.hoverVY += (dy / d) * force * dt;
        }

        p.hoverVX -= p.hoverX * 0.035 * dt;
        p.hoverVY -= p.hoverY * 0.035 * dt;
        p.hoverVX *= damp;
        p.hoverVY *= damp;
        p.hoverX  += p.hoverVX * dt;
        p.hoverY  += p.hoverVY * dt;

        const shimmer = 0.34 + p.bright * 0.48 + Math.sin(t * 0.0015 + p.phase) * 0.08;
        const a = Math.max(p.alphaMin, shimmer * (1 - pp * 0.45));
        ctx.fillStyle = p.accent
          ? `rgba(56,180,220,${a})`
          : `rgba(${base},${a})`;
        ctx.fillRect(p.x + p.hoverX, p.y + p.hoverY, 1.45, 1.45);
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
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [targetId]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Buymart Electronics interactive particle logo"
      style={{ display: "block", width: "100%", height: "100%", touchAction: "none" }}
    />
  );
}
