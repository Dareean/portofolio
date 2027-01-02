"use client";
import { useEffect, useRef } from "react";

/**
 * Grid Snap cursor (konsep 2 pilihan user, 2 Jan 2027) — global di layout.
 * Kursor "mengecat" sel grid 26px seperti tile langit hero, sel memudar;
 * klik/ketuk = stempel blok 3×3 + semburan pixel kotak.
 * Satu canvas fixed pointer-events-none, kursor asli tetap tampil.
 * prefers-reduced-motion: mati total. Sentuh (pointer coarse): hanya stempel ketuk,
 * tidak mengganggu scroll. Di atas input teks/textarea/select/contenteditable: tidak mengecat.
 * rAF hanya jalan saat ada sel/partikel hidup atau kursor baru bergerak (idle = nol kerja).
 */
const SKY = ["#2563eb", "#3b82f6", "#60a5fa", "#93c5fd", "#bfdbfe"];
const CELL = 26;

type Burst = { x: number; y: number; vx: number; vy: number; s: number; born: number; life: number; c: string };
type Cell = { gx: number; gy: number; born: number; life: number; c: string };

export default function GridSnapCursor() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      canvas.dataset.state = "reduced-motion-off";
      return;
    }
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.dataset.state = coarse ? "coarse-tap-only" : "active";

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      dirty = true;
      start();
    };

    const mouse = { x: -9999, y: -9999, seen: false };
    const cells = new Map<string, Cell>();
    let bursts: Burst[] = [];
    let raf = 0;
    let dirty = false;
    let lastT = performance.now();

    const colorFor = (gx: number, gy: number) => SKY[Math.abs(gx * 7 + gy * 13) % SKY.length];

    const spawnBurst = (x: number, y: number, n: number, power: number) => {
      const now = performance.now();
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = power * (0.35 + Math.random() * 0.85);
        bursts.push({
          x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60,
          s: 4 + Math.random() * 6, born: now, life: 550 + Math.random() * 350,
          c: SKY[Math.floor(Math.random() * SKY.length)],
        });
      }
      if (bursts.length > 90) bursts = bursts.slice(-90);
    };

    const isTextTarget = (t: EventTarget | null) => {
      if (!(t instanceof HTMLElement)) return false;
      return t.closest("input, textarea, select, [contenteditable='true']") !== null;
    };

    const onMove = (e: PointerEvent) => {
      if (coarse || e.pointerType !== "mouse") return;
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.seen = true;
      dirty = true;
      if (!isTextTarget(e.target)) {
        const gx = Math.floor(e.clientX / CELL), gy = Math.floor(e.clientY / CELL);
        const key = `${gx},${gy}`;
        if (!cells.has(key)) {
          cells.set(key, { gx, gy, born: performance.now(), life: 900, c: colorFor(gx, gy) });
          if (cells.size > 140) { const first = cells.keys().next().value; if (first) cells.delete(first); }
        }
      }
      start();
    };

    const onDown = (e: PointerEvent) => {
      if (isTextTarget(e.target)) return;
      mouse.x = e.clientX; mouse.y = e.clientY;
      if (!coarse) mouse.seen = true;
      const now = performance.now();
      const gx = Math.floor(e.clientX / CELL), gy = Math.floor(e.clientY / CELL);
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
        cells.set(`${gx + dx},${gy + dy}`, {
          gx: gx + dx, gy: gy + dy, born: now, life: 1400, c: colorFor(gx + dx, gy + dy),
        });
      }
      spawnBurst(e.clientX, e.clientY, coarse ? 5 : 8, 150);
      dirty = true;
      start();
    };

    const onLeave = () => { mouse.seen = false; dirty = true; start(); };

    const drawBox = (x: number, y: number, s: number, c: string, alpha: number, rot = 0) => {
      ctx.save();
      ctx.translate(x, y); ctx.rotate(rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.fillStyle = c;
      const r = Math.min(2, s * 0.22);
      ctx.beginPath(); ctx.roundRect(-s / 2, -s / 2, s, s, r); ctx.fill();
      ctx.restore();
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = false;

      for (const [key, cell] of Array.from(cells.entries())) {
        const age = now - cell.born;
        if (age > cell.life) { cells.delete(key); continue; }
        alive = true;
        const t = age / cell.life;
        const pop = age < 110 ? 0.55 + (age / 110) * 0.45 : 1;
        drawBox(cell.gx * CELL + CELL / 2, cell.gy * CELL + CELL / 2,
          (CELL - 4) * pop * (1 - t * 0.35), cell.c, 0.85 * (1 - t));
      }

      if (mouse.seen && !coarse) {
        const gx = Math.floor(mouse.x / CELL), gy = Math.floor(mouse.y / CELL);
        ctx.save();
        ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2; ctx.globalAlpha = 0.75;
        ctx.strokeRect(gx * CELL + 1.5, gy * CELL + 1.5, CELL - 3, CELL - 3);
        ctx.restore();
      }

      bursts = bursts.filter((b) => now - b.born < b.life);
      for (const b of bursts) {
        alive = true;
        b.vy += 520 * dt;
        b.x += b.vx * dt; b.y += b.vy * dt;
        const t = (now - b.born) / b.life;
        drawBox(b.x, b.y, b.s * (1 - t * 0.5), b.c, 0.95 * (1 - t), t * 2.4);
      }
      canvas.dataset.particles = String(bursts.length + cells.size);

      // Terus animasi hanya bila ada yang hidup; penanda sel statis cukup digambar
      // sekali per gerakan kursor (dirty), sesudah itu rAF berhenti total.
      if (alive) raf = requestAnimationFrame(frame);
      else dirty = false;
    };
    const start = () => { if (!raf && (dirty || cells.size || bursts.length)) { lastT = performance.now(); raf = requestAnimationFrame(frame); } };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    const onVis = () => { if (document.hidden) { bursts = []; cells.clear(); dirty = true; start(); } };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-grid-snap-cursor=""
      className="pointer-events-none fixed inset-0 z-[9999]"
    />
  );
}
