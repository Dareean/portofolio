"use client";
/* Decision Log + transisi Kandidat 12 Awan Blocky Melayang
   (pilihan user 2 Jan 2027) terpasang di halaman utama.
   Tile awan blocky satu bahasa visual dengan hero menutup hero
   lalu membuka log; scroll balik membalikkan. Screenshot GGST
   memakai potongan tanpa angka belum terverifikasi. */
import { useEffect, useRef, useState } from "react";
import {
  motion, useReducedMotion, useScroll, useSpring, useTransform,
  useMotionValueEvent, cubicBezier, MotionValue,
} from "framer-motion";
import { GGST_CROPPED } from "./ggst-image";

const BLUE = "#2563eb";
const EASE_WIPE = cubicBezier(0.65, 0, 0.35, 1);

const VERSIONS = [
  {
    v: "v1", label: "Showcase first",
    img: GGST_CROPPED,
    note: "First frame: activities and photos up front. Pretty, but a visitor could not tell what the organisation is.",
    decision: "Dropped as the opener. Proof without identity reads as a gallery.",
  },
  {
    v: "v2", label: "Profile first",
    img: GGST_CROPPED,
    note: "Profile, vision, mission and values moved right after the hero. Identity landed, reading got heavy.",
    decision: "Kept the order, cut the weight: shorter lines, more air, one accent.",
  },
  {
    v: "v3", label: "Live now",
    img: GGST_CROPPED,
    note: "Organisation showcase with a slogan divider and a loading screen that morphs into the header.",
    decision: "Shipped. The next version starts from what visitors actually tap.",
  },
];

function DecisionLogContent({ decorative = false }: { decorative?: boolean }) {
  const [active, setActive] = useState(2);
  const cur = VERSIONS[active];
  return (
      <div className="mx-auto w-full max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-[0.22em]" style={{ color: BLUE }}>Decision log</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl">
          Versions, not only the final frame
        </h2>
        <div className="mt-6 flex flex-wrap gap-3" role="tablist" aria-label="Versions">
          {VERSIONS.map((item, i) => (
            <button
              key={item.v}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              tabIndex={decorative ? -1 : 0}
              className={`min-h-[44px] rounded-full border px-5 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                active === i ? "border-white bg-white text-black" : "border-neutral-700 text-neutral-300 hover:border-neutral-400"
              }`}
            >
              {item.v} · {item.label}
            </button>
          ))}
        </div>
        <div className="mt-6 grid items-start gap-5 md:grid-cols-5 md:gap-8">
          <div className="overflow-hidden rounded-2xl border border-neutral-800 md:col-span-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cur.img} alt={`Version ${cur.v} preview`} className="aspect-[16/8] w-full object-cover object-top md:aspect-[16/7]" style={{ filter: active === 0 ? "grayscale(1)" : active === 1 ? "grayscale(0.45)" : "none" }} />
          </div>
          <div className="md:col-span-2">
            <p className="text-base leading-relaxed text-neutral-200 md:text-lg">{cur.note}</p>
            <p className="mt-4 border-l-[3px] pl-4 text-sm leading-relaxed text-neutral-400 md:text-base" style={{ borderColor: BLUE }}>
              {cur.decision}
            </p>
          </div>
        </div>
      </div>
  );
}

type BlockyMode = "return" | "rain" | "cloud" | "dissolve";
const bClamp01 = (v: number) => Math.min(1, Math.max(0, v));
const bSeg = (p: number, a: number, b: number) => bClamp01((p - a) / (b - a));
const bSmooth = (t: number) => t * t * (3 - 2 * t);
const bEaseOut = (t: number) => 1 - Math.pow(1 - t, 4);
function bSeeded(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
function bNoise(x: number, y: number) {
  return 0.5 + 0.28 * Math.sin(x * 5.1 + y * 3.3) + 0.22 * Math.sin(x * 11.7 - y * 7.9 + 1.7);
}
const B_STOPS: [number, number, number][] = [
  [8, 74, 200], [17, 103, 232], [47, 134, 255], [110, 175, 255], [190, 224, 255], [240, 249, 255],
];
function bSky(t: number): [number, number, number] {
  const x = bClamp01(t) * (B_STOPS.length - 1), i = Math.min(B_STOPS.length - 2, Math.floor(x)), f = bSmooth(x - i);
  const a = B_STOPS[i], b = B_STOPS[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}
const B_CLOUDS = [
  [0.10, 0.15, 0.20, 0.15], [0.88, 0.11, 0.18, 0.13], [0.10, 0.85, 0.21, 0.15],
  [0.90, 0.83, 0.19, 0.16], [0.50, 0.02, 0.28, 0.10], [0.48, 0.98, 0.30, 0.10],
];
type BTile = {
  x: number; y: number; size: number; r: number; g: number; b: number;
  coverT: number; openT: number; spin: number; ox: number; oy: number;
};
function makeBlockyTiles(w: number, h: number, mode: BlockyMode): BTile[] {
  const cell = w < 640 ? 30 : 36;
  const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell), out: BTile[] = [];
  for (let rI = 0; rI < rows; rI++) for (let cI = 0; cI < cols; cI++) {
    const i = rI * cols + cI, n = bSeeded(i);
    const x = (cI + 0.5) / cols, y = (rI + 0.5) / rows;
    let cloud = 0, cloudDist = 9;
    for (const [cx, cy, rx, ry] of B_CLOUDS) {
      const d = Math.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2);
      cloudDist = Math.min(cloudDist, d);
      cloud = Math.max(cloud, bSmooth(bSeg(1 - d, 0, 0.85)));
    }
    cloud *= 0.55 + 0.45 * bNoise(x * 6 + 9, y * 6);
    const edge = Math.max(Math.abs(x - 0.5) * 2, Math.abs(y - 0.48) * 2);
    const tone = bClamp01(y * 0.72 + bNoise(x * 2.4, y * 2.4) * 0.34 - edge * 0.16 + (n - 0.5) * 0.05);
    const [sr, sg, sb] = bSky(tone);
    const cw = bClamp01(cloud) ** 1.6;
    const dEdge = Math.min(x, 1 - x, y, 1 - y) * 2;
    const dCenter = bClamp01(Math.sqrt(((x - 0.5) / 0.62) ** 2 + ((y - 0.44) / 0.62) ** 2));
    const colN = bSeeded(cI * 17 + 3);
    let coverT = 0, openT = 0, ox = 0, oy = 0;
    if (mode === "return") {
      coverT = bClamp01(dEdge * 0.72 + n * 0.28);
      openT = bClamp01((1 - dEdge) * 0.72 + n * 0.28);
      ox = (0.5 - x) * 46; oy = (0.46 - y) * 46;
    } else if (mode === "rain") {
      coverT = bClamp01(y * 0.60 + colN * 0.40);
      openT = bClamp01(y * 0.60 + colN * 0.40);
      oy = cell * 2.6;
    } else if (mode === "cloud") {
      coverT = bClamp01(cloudDist * 0.44 + n * 0.18);
      openT = bClamp01(cloudDist * 0.44 + n * 0.18);
      ox = (x < 0.5 ? -1 : 1) * cell * 4.2;
      oy = (y - 0.5) * cell * 1.4;
    } else {
      coverT = bClamp01(dCenter * 0.80 + n * 0.20);
      openT = bClamp01(dCenter * 0.80 + n * 0.20);
      ox = (x - 0.5) * 90; oy = (y - 0.44) * 90;
    }
    out.push({
      x: cI * cell, y: rI * cell, size: cell,
      r: sr + (255 - sr) * cw, g: sg + (255 - sg) * cw, b: sb + (255 - sb) * cw,
      coverT, openT, spin: (n - 0.5) * 1.5, ox, oy,
    });
  }
  return out;
}
function BlockySky({ progress, mode }: { progress: MotionValue<number>; mode: BlockyMode }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pRef = useRef(0);
  useMotionValueEvent(progress, "change", (v) => { pRef.current = v; });
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    let w = 0, h = 0, tiles: BTile[] = [], raf = 0;
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tiles = makeBlockyTiles(w, h, mode);
    };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      const p = pRef.current;
      ctx.clearRect(0, 0, w, h);
      const coverPhase = bSeg(p, 0.40, 0.64);
      const openPhase = bSeg(p, 0.72, 0.90);
      if (coverPhase > 0 && openPhase < 1) {
        for (const tile of tiles) {
          const c = bEaseOut(bSeg(coverPhase, tile.coverT * 0.82, tile.coverT * 0.82 + 0.18));
          if (c <= 0) continue;
          const o = bEaseOut(bSeg(openPhase, tile.openT * 0.82, tile.openT * 0.82 + 0.18));
          const scale = c * (1 - o);
          if (scale <= 0.01) continue;
          const cx = tile.x + tile.size / 2, cy = tile.y + tile.size / 2;
          const drift = mode === "rain" ? 1 : 1;
          const dx = tile.ox * (1 - c) * drift + tile.ox * o;
          const dy = mode === "rain"
            ? -tile.oy * (1 - c) + tile.oy * o
            : tile.oy * (1 - c) + tile.oy * o;
          const size = tile.size * (0.25 + 0.82 * scale) + 0.75;
          const a = Math.min(1, scale * 2.6);
          ctx.save();
          ctx.translate(cx + dx, cy + dy);
          ctx.rotate(tile.spin * (1 - c) * 0.7 + tile.spin * o * 0.7);
          ctx.fillStyle = `rgba(${tile.r | 0},${tile.g | 0},${tile.b | 0},${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.roundRect(-size / 2, -size / 2, size, size, Math.min(4, size * 0.16));
          ctx.fill();
          ctx.restore();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [mode]);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
export default function DecisionLog() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 22, mass: 0.5, restDelta: 0.0004 });
  const contentOpacity = useTransform(p, [0.60, 0.68], [0, 1]);
  const contentY = useTransform(p, [0.64, 0.84], [26, 0], { ease: EASE_WIPE });
  const [interactive, setInteractive] = useState(false);
  useMotionValueEvent(p, "change", (v) => setInteractive(v > 0.82));
  if (reduce) {
    return (
      <section className="relative z-10 flex min-h-svh items-center bg-[#0a0a0a] px-5 py-16 text-white">
        <DecisionLogContent />
      </section>
    );
  }
  /* Sticky murni tanpa salinan statis: section menempel selama
     transisi awan blocky membuka log, lalu lepas dan scroll
     pergi alami membuka section berikutnya. */
  return (
    <div ref={ref} className="relative z-10 -mt-[190vh] h-[260vh]">
      <section
        style={{ pointerEvents: interactive ? "auto" : "none" }}
        className="sticky top-0 flex h-svh items-center overflow-hidden px-5 text-white"
      >
        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="absolute inset-0 flex items-center bg-[#0a0a0a] px-5 will-change-transform"
        >
          <DecisionLogContent decorative={!interactive} />
        </motion.div>
        <BlockySky progress={p} mode="cloud" />
      </section>
    </div>
  );
}
