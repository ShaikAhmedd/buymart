import { useEffect, useRef, forwardRef, useImperativeHandle } from "react";

const HeroDots = forwardRef(function HeroDots(_, ref) {
  const canvasRef = useRef(null);
  const mouseRef  = useRef({ x: -10000, y: -10000 });

  useImperativeHandle(ref, () => ({
    setMouse(x, y)  { mouseRef.current = { x, y }; },
    clearMouse()    { mouseRef.current = { x: -10000, y: -10000 }; },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });

    const SPACING        = 16;
    const ROWS           = 40;
    const RADIUS         = 130;
    const FORCE          = 55;
    const RESPONSE       = 14;
    const WAVE_SPEED     = 1.4;
    const RADIUS_SQ      = RADIUS * RADIUS;

    let width, height, dots = [], animId, lastTime = 0;

    function resize() {
      width  = canvas.offsetWidth;
      height = canvas.offsetHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width  = Math.round(width  * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      for (let row = 0; row < ROWS; row++) {
        const depth = row / (ROWS - 1);
        const scale = 0.5 + depth * 0.9;
        const cols  = Math.ceil(width / (SPACING * scale)) + 4;

        for (let col = 0; col < cols; col++) {
          dots.push({
            x:         width / 2 + (col - cols / 2) * SPACING * scale,
            baseY:     height * 0.22 + depth * height * 0.55,
            phase:     col * 0.15 + row * 0.19,
            amplitude: 38 * scale,
            size:      0.7 + depth * 1.2,
            dx: 0,
            dy: 0,
          });
        }
      }
    }

    function draw(time) {
      const dt   = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
      lastTime   = time;
      const ease = 1 - Math.exp(-RESPONSE * dt);
      const t    = time * 0.001 * WAVE_SPEED;
      const mx   = mouseRef.current.x;
      const my   = mouseRef.current.y;

      ctx.fillStyle = "#080a12";
      ctx.fillRect(0, 0, width, height);

      ctx.beginPath();

      for (const dot of dots) {
        const x = dot.x;
        const y = dot.baseY + Math.sin(dot.phase - t) * dot.amplitude;

        const ddx = x - mx;
        const ddy = y - my;
        const distSq = ddx * ddx + ddy * ddy;

        let targetX = 0, targetY = 0, influence = 0;

        if (distSq < RADIUS_SQ && distSq > 0) {
          const dist = Math.sqrt(distSq);
          influence  = 1 - dist / RADIUS;
          const push = FORCE * influence * influence;
          targetX    = (ddx / dist) * push;
          targetY    = (ddy / dist) * push;
        }

        dot.dx += (targetX - dot.dx) * ease;
        dot.dy += (targetY - dot.dy) * ease;

        const px   = x + dot.dx;
        const py   = y + dot.dy;
        const size = dot.size + influence * 0.8;

        ctx.moveTo(px + size, py);
        ctx.arc(px, py, size, 0, Math.PI * 2);
      }

      ctx.fillStyle = "#a8baff";
      ctx.fill();

      animId = requestAnimationFrame(draw);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
      aria-hidden="true"
    />
  );
});

export default HeroDots;
