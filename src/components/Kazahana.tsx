import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/motion";

type Flake = { x: number; y: number; vx: number; vy: number; size: number; spin: number; turn: number; phase: number };
type Ledge = { left: number; top: number; width: number; snow: Float32Array };

const CELL = 6;
const MAX_SNOW = 6;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/**
 * Kazahana: a few flakes drift sideways through the clear air of a section and settle as a thin
 * line of snow on every element marked data-ledge next to the canvas. Rests while off screen.
 */
export function Kazahana({ flakes: count = 14, className = "top-0 left-0 size-full" }: { flakes?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement!;
    if (!ctx || prefersReducedMotion()) return;

    let w = 0;
    let h = 0;
    let ledges: Ledge[] = [];
    let frame = 0;
    let last = 0;
    let seen = false;

    const total = window.innerWidth < 768 ? Math.ceil(count * 0.55) : count;
    const spawn = (first = false): Flake => ({
      x: rand(0, w * 1.15),
      y: first ? rand(-h * 0.3, h * 0.5) : rand(-60, -10),
      vx: rand(-46, -14),
      vy: rand(20, 42),
      size: rand(1.8, 4),
      spin: rand(0, Math.PI),
      turn: rand(-1.6, 1.6),
      phase: rand(0, Math.PI * 2),
    });
    let flakes: Flake[] = [];

    const measure = () => {
      const box = canvas.getBoundingClientRect();
      w = box.width;
      h = box.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ledges = [...parent.querySelectorAll<HTMLElement>("[data-ledge]")].map((el, i) => {
        const r = el.getBoundingClientRect();
        const cells = Math.max(2, Math.round((r.width - 12) / CELL));
        const old = ledges[i]?.snow;
        return { left: r.left - box.left + 6, top: r.top - box.top, width: r.width - 12, snow: old?.length === cells ? old : new Float32Array(cells) };
      });
      if (!flakes.length) flakes = Array.from({ length: total }, () => spawn(true));
    };

    const settle = (ledge: Ledge, x: number, size: number) => {
      const centre = (x - ledge.left) / CELL;
      for (let i = Math.max(0, Math.floor(centre - 12)); i < Math.min(ledge.snow.length, centre + 12); i++) {
        const near = Math.exp(-((i - centre) ** 2) / 30);
        ledge.snow[i] = Math.min(MAX_SNOW, ledge.snow[i] + near * size * 0.55);
      }
    };

    const drawLedge = ({ left, top, snow }: Ledge) => {
      ctx.beginPath();
      ctx.moveTo(left, top + 1);
      snow.forEach((s, i) => ctx.lineTo(left + i * CELL, top + 0.5 - s * 0.6 * Math.min(1, i / 5, (snow.length - 1 - i) / 5)));
      for (let i = snow.length - 1; i >= 0; i--) ctx.lineTo(left + i * CELL, top + 0.5 + snow[i] * 0.45);
      ctx.closePath();
      ctx.fillStyle = "#fff";
      ctx.fill();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ledges.forEach(drawLedge);
      ctx.fillStyle = "#fff";
      ctx.strokeStyle = "rgb(143 166 182 / .75)";
      ctx.lineWidth = 0.7;
      const gust = 1 + 0.7 * Math.sin(now / 2600);
      flakes.forEach((f, i) => {
        const before = f.y;
        f.x += (f.vx * gust + Math.sin(now / 900 + f.phase) * 16) * dt;
        f.y += (f.vy + Math.cos(now / 1300 + f.phase) * 17) * dt;
        f.spin += f.turn * dt;
        const ledge = ledges.find((l) => before <= l.top && f.y >= l.top && f.x > l.left && f.x < l.left + l.width);
        if (ledge) settle(ledge, f.x, f.size);
        if (ledge || f.y > h + 10 || f.x < -20) {
          flakes[i] = spawn();
          return;
        }
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.spin);
        ctx.beginPath();
        ctx.ellipse(0, 0, f.size, f.size * (0.35 + 0.45 * Math.abs(Math.sin(f.spin * 1.7 + f.phase))), 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });
      frame = requestAnimationFrame(tick);
    };

    const run = () => {
      cancelAnimationFrame(frame);
      if (!seen || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const watch = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) measure();
      run();
    });
    const resize = new ResizeObserver(measure);
    watch.observe(canvas);
    resize.observe(parent);
    document.addEventListener("visibilitychange", run);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, [count]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute z-10 max-w-none ${className}`} />;
}
