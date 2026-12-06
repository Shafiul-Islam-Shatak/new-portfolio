import { useEffect, useRef } from "react";

// Trailing cursor: an elastic chain of small arrow pointers that follows
// the mouse. Each arrow chases the one in front of it, so the chain
// stretches when you move fast and snaps together when you stop.
// Colors fade from HubSpot orange to violet, and the tail gets smaller
// and more transparent. Off on touch screens and with reduced motion.

const COUNT = 14; // arrows in the trail
const EASE = 0.38; // how quickly each arrow catches up (0-1)

// Arrow pointer shape, tip at (0,0), about 16px tall
const ARROW = new Path2D("M0 0 L0 15.5 L4.2 11.6 L7 17.6 L9.6 16.4 L6.9 10.6 L12.4 10.6 Z");

const lerp = (a, b, t) => a + (b - a) * t;
const ORANGE = [255, 122, 89];
const VIOLET = [139, 92, 246];

export default function Cursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resize();

    const mouse = { x: -100, y: -100, visible: false };
    const points = Array.from({ length: COUNT }, () => ({ x: -100, y: -100 }));
    let frame;
    let idle = 0;

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Each point eases toward the one ahead of it (the first follows the mouse)
      let lead = mouse;
      let moving = false;
      for (const p of points) {
        const dx = lead.x - p.x;
        const dy = lead.y - p.y;
        if (Math.abs(dx) + Math.abs(dy) > 0.3) moving = true;
        p.x += dx * EASE;
        p.y += dy * EASE;
        lead = p;
      }

      if (mouse.visible) {
        // Draw from the tail forward so the newest arrow sits on top.
        // Skip the head: the real cursor is already there.
        for (let i = COUNT - 1; i >= 1; i--) {
          const t = i / (COUNT - 1);
          const [r, g, b] = ORANGE.map((c, k) => Math.round(lerp(c, VIOLET[k], t)));
          const alpha = lerp(0.85, 0.08, t);
          const scale = lerp(1, 0.45, t);
          ctx.save();
          ctx.translate(points[i].x, points[i].y);
          ctx.scale(scale, scale);
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
          ctx.shadowColor = `rgba(${r},${g},${b},${alpha * 0.8})`;
          ctx.shadowBlur = 10;
          ctx.fill(ARROW);
          ctx.restore();
        }
      }

      // Stop the loop once the trail has settled, restart on next move
      idle = moving ? 0 : idle + 1;
      frame = idle > 30 ? null : requestAnimationFrame(draw);
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const move = (e) => {
      if (!mouse.visible) {
        // Start the whole chain at the cursor so it doesn't fly in from a corner
        points.forEach((p) => {
          p.x = e.clientX;
          p.y = e.clientY;
        });
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.visible = true;
      wake();
    };
    const leave = () => {
      mouse.visible = false;
      wake();
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("resize", resize);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("resize", resize);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100]"
    />
  );
}
