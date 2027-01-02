"use client";
/* Hero Andreas terpasang di halaman utama (2 Jan 2027, kandidat 12
   Awan Blocky Melayang pilihan user). Timeline TERSINKRON satu
   progress scroll: headline pertama keluar 0.10-0.30, slogan
   diketik 0.30-0.70, tile langit mulai berkumpul 0.34 saat
   baris kedua diketik, menuju posisi tile pixel
   slogan dan tiba tepat saat giliran ketik tile (progress
   SLOT_AT), paragraf menyusul kata per kata 0.70-0.82, lalu
   transisi awan blocky langsung membuka Work. Text stabil, tanpa
   skew velocity. */
import { useEffect, useRef, useState } from "react";
import {
  motion, useReducedMotion, useScroll, useSpring, useTransform,
  useMotionValueEvent, cubicBezier, MotionValue,
} from "framer-motion";

const SERIF = "Georgia, 'Times New Roman', Times, serif";
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const easeInOut = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);
const smooth = (t: number) => t * t * (3 - 2 * t);

function seeded(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
/* value-noise lembut dari sinus bertumpuk: tekstur tidak kasar */
function noise(x: number, y: number) {
  return 0.5 + 0.28 * Math.sin(x * 5.1 + y * 3.3) + 0.22 * Math.sin(x * 11.7 - y * 7.9 + 1.7);
}
const STOPS: [number, number, number][] = [
  [8, 74, 200], [17, 103, 232], [47, 134, 255], [110, 175, 255], [190, 224, 255], [240, 249, 255],
];
function skyColor(t: number): [number, number, number] {
  const x = clamp01(t) * (STOPS.length - 1), i = Math.min(STOPS.length - 2, Math.floor(x)), f = smooth(x - i);
  const a = STOPS[i], b = STOPS[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}

type Tile = {
  x: number; y: number; size: number; r: number; g: number; b: number;
  alpha: number; enter: number; start: number; arc: number; spin: number; phase: number;
};
function makeTiles(w: number, h: number): Tile[] {
  const cell = w < 640 ? 30 : 36;
  const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell), out: Tile[] = [];
  const clouds = [
    [0.10, 0.15, 0.20, 0.15], [0.88, 0.11, 0.18, 0.13], [0.10, 0.85, 0.21, 0.15],
    [0.90, 0.83, 0.19, 0.16], [0.50, 0.02, 0.28, 0.10], [0.48, 0.98, 0.30, 0.10],
  ];
  for (let rI = 0; rI < rows; rI++) for (let cI = 0; cI < cols; cI++) {
    const i = rI * cols + cI, n = seeded(i);
    const x = (cI + 0.5) / cols, y = (rI + 0.5) / rows;
    const edge = Math.max(Math.abs(x - 0.5) * 2, Math.abs(y - 0.48) * 2);
    /* clearing tengah dengan tepi lunak (smoothstep, bukan potong keras) */
    const clearD = Math.sqrt(((x - 0.5) / 0.40) ** 2 + ((y - 0.46) / 0.34) ** 2);
    let alpha = smooth(seg(edge, 0.34, 0.78)) * smooth(seg(clearD, 0.86, 1.22));
    alpha *= 0.82 + 0.18 * noise(x * 3, y * 3);
    if (alpha < 0.03) continue;
    /* awan: alpha putih jatuh halus dari pusat blob */
    let cloud = 0;
    for (const [cx, cy, rx, ry] of clouds) {
      const d = Math.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2);
      cloud = Math.max(cloud, smooth(seg(1 - d, 0, 0.85)));
    }
    cloud *= 0.55 + 0.45 * noise(x * 6 + 9, y * 6);
    const tone = clamp01(y * 0.72 + noise(x * 2.4, y * 2.4) * 0.34 - edge * 0.16 + (n - 0.5) * 0.05);
    const [sr, sg, sb] = skyColor(tone);
    const cw = clamp01(cloud) ** 1.6;
    out.push({
      x: cI * cell, y: rI * cell, size: cell,
      r: sr + (255 - sr) * cw, g: sg + (255 - sg) * cw, b: sb + (255 - sb) * cw,
      alpha,
      enter: 0.05 + (1 - edge) * 0.55 + n * 0.3,
      start: 0.20 + (1 - edge) * 0.08 + n * 0.06,
      arc: (n - 0.5) * 130,
      spin: (n - 0.5) * 1.9,
      phase: n * Math.PI * 2,
    });
  }
  return out;
}

/* --- Scroll typing: huruf headline kedua muncul satu per satu
   mengikuti progress scroll, bukan fade utuh. Rentang ketik
   TYPE_START..TYPE_END dari progress hero; scroll balik menghapus
   huruf dengan urutan terbalik, caret menempel di ujung ketikan. --- */
const TYPE_START = 0.16;
const TYPE_END = 0.56;
const LINE1 = "Bringing stories";
const LINE2_PRE = "to life one single";
const LINE2_POST = " pixel at a time";
/* tile biru di tengah headline ikut jadi satu unit ketikan */
const TYPE_TOTAL = LINE1.length + LINE2_PRE.length + 1 + LINE2_POST.length;
const SLOT_INDEX = LINE1.length + LINE2_PRE.length;
const typeAt = (index: number) => TYPE_START + (index / TYPE_TOTAL) * (TYPE_END - TYPE_START);
/* progress saat tile pixel slogan diketik = saat tile langit tiba */
const SLOT_AT = typeAt(SLOT_INDEX);

function SkyCanvas({ progress, slotRef }: {
  progress: MotionValue<number>;
  slotRef: React.RefObject<HTMLSpanElement | null>;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pRef = useRef(0);
  useMotionValueEvent(progress, "change", (v) => { pRef.current = v; });
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    let w = 0, h = 0, tiles: Tile[] = [], raf = 0;
    const t0 = performance.now();
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tiles = makeTiles(w, h);
    };
    resize();
    window.addEventListener("resize", resize);
    const draw = (now: number) => {
      const t = (now - t0) / 1000, p = pRef.current;
      ctx.clearRect(0, 0, w, h);
      /* wash langit sangat pucat di belakang tile */
      const grad = ctx.createRadialGradient(w / 2, h * 0.46, h * 0.1, w / 2, h * 0.5, h * 0.95);
      grad.addColorStop(0, "rgba(255,255,255,0)");
      grad.addColorStop(1, "rgba(120,180,255,0.20)");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
      /* target berkumpul = posisi tile pixel slogan yang sebenarnya,
         diukur tiap frame, bukan tebakan tengah layar */
      const slotRect = slotRef.current?.getBoundingClientRect();
      const tx = slotRect ? slotRect.left + slotRect.width / 2 : w / 2;
      const ty = slotRect ? slotRect.top + slotRect.height / 2 : h * 0.44;
      for (const tile of tiles) {
        const enter = easeOut(seg(t, tile.enter, tile.enter + 0.85));
        if (enter <= 0) continue;
        /* semua tile tiba bersamaan di SLOT_AT, tepat saat tile
           pixel slogan diketik — bukan selesai sebelum/sesudahnya */
        const g = easeInOut(seg(p, tile.start, SLOT_AT));
        const cx = tile.x + tile.size / 2, cy = tile.y + tile.size / 2;
        /* jalur melengkung (quadratic bezier) menuju tile tujuan */
        const mx = (cx + tx) / 2 + tile.arc * (1 - g), my = (cy + ty) / 2 - 60 - Math.abs(tile.arc) * 0.35;
        const ix = (1 - g) * (1 - g) * cx + 2 * (1 - g) * g * mx + g * g * tx;
        const iy = (1 - g) * (1 - g) * cy + 2 * (1 - g) * g * my + g * g * ty;
        const drift = (1 - g) * 2.2;
        const dx = Math.sin(t * 0.7 + tile.phase) * drift;
        const dy = Math.cos(t * 0.55 + tile.phase * 1.3) * drift;
        const scale = enter * (1 - g * 0.94);
        const size = tile.size * scale;
        const a = tile.alpha * enter * (1 - smooth(seg(g, 0.62, 1)));
        if (a < 0.01 || size < 0.6) continue;
        ctx.save();
        ctx.translate(ix + dx, iy + dy);
        ctx.rotate(tile.spin * g * g);
        ctx.fillStyle = `rgba(${tile.r | 0},${tile.g | 0},${tile.b | 0},${a.toFixed(3)})`;
        const s = size + 0.75; /* overlap tipis: tidak ada celah kasar */
        ctx.beginPath();
        ctx.roundRect(-s / 2, -s / 2, s, s, Math.min(4, s * 0.16));
        ctx.fill();
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} aria-hidden className="absolute inset-0 z-0 h-full w-full" />;
}

function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          initial={{ opacity: 0, y: 44, rotate: i % 2 ? 3 : -3, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" }}
          transition={{ delay: delay + i * 0.11, type: "spring", stiffness: 55, damping: 15, mass: 0.9 }}
          className="inline-block will-change-transform"
        >
          {w}{i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </>
  );
}

const EASE_IN = cubicBezier(0.55, 0, 0.85, 0.4);
const EASE_OUT = cubicBezier(0.16, 1, 0.3, 1);
const EASE_BACK = cubicBezier(0.34, 1.45, 0.4, 1);

function TypedChar({ progress, index, char, caret }: {
  progress: MotionValue<number>; index: number; char: string; caret: boolean;
}) {
  const start = typeAt(index);
  const opacity = useTransform(progress, [start, start + 0.022], [0, 1]);
  const y = useTransform(progress, [start, start + 0.03], ["0.32em", "0em"], { ease: EASE_OUT });
  const scale = useTransform(progress, [start, start + 0.03], [0.72, 1], { ease: EASE_BACK });
  const blur = useTransform(progress, [start, start + 0.03], [5, 0]);
  const filter = useTransform(blur, (v) => `blur(${v.toFixed(2)}px)`);
  return (
    <motion.span style={{ opacity, y, scale, filter }} className="relative inline-block will-change-transform">
      {char === " " ? " " : char}
      {caret && (
        <span aria-hidden className="absolute -right-[0.11em] top-[0.14em] z-10 h-[0.72em] w-[0.07em] animate-pulse rounded-full bg-[#2563eb] shadow-[0_0_12px_rgba(37,99,235,0.65)]" />
      )}
    </motion.span>
  );
}

/* kata dibungkus nowrap supaya huruf tidak memecah kata di HP */
function TypedText({ progress, text, offset, frontier }: {
  progress: MotionValue<number>; text: string; offset: number; frontier: number;
}) {
  let cursor = offset;
  return (
    <>
      {text.split(/( )/).filter(Boolean).map((part, pi) => {
        const start = cursor;
        cursor += part.length;
        if (part === " ") {
          return <TypedChar key={pi} progress={progress} index={start} char=" " caret={frontier === start + 1} />;
        }
        return (
          <span key={pi} className="inline-block whitespace-nowrap">
            {part.split("").map((ch, ci) => (
              <TypedChar key={ci} progress={progress} index={start + ci} char={ch} caret={frontier === start + ci + 1} />
            ))}
          </span>
        );
      })}
    </>
  );
}

/* paragraf menyusul kata per kata setelah ketikan headline selesai */
function ScrollWord({ progress, index, total, word }: {
  progress: MotionValue<number>; index: number; total: number; word: string;
}) {
  const start = 0.56 + (index / total) * 0.08;
  const opacity = useTransform(progress, [start, start + 0.035], [0, 1]);
  const y = useTransform(progress, [start, start + 0.04], [14, 0], { ease: EASE_OUT });
  return (
    <motion.span style={{ opacity, y }} className="inline-block will-change-transform">
      {word}{index < total - 1 ? " " : ""}
    </motion.span>
  );
}
function ScrollWords({ progress, text }: { progress: MotionValue<number>; text: string }) {
  const words = text.split(" ");
  return <>{words.map((w, i) => <ScrollWord key={i} progress={progress} index={i} total={words.length} word={w} />)}</>;
}

function StaticHero() {
  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-white px-5 text-center">
      <div aria-hidden className="absolute inset-0 border-[18px] border-[#2f86ff] md:border-[28px]" />
      <p className="relative text-sm font-bold uppercase tracking-[0.22em] text-neutral-500">Dareean · Portfolio</p>
      <h1 style={{ fontFamily: SERIF }} className="relative mt-4 max-w-5xl text-5xl font-normal italic leading-[0.98] tracking-tight md:text-8xl">
        Bringing stories to life one single pixel at a time
      </h1>
      <p className="relative mt-6 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">
        Informatics Engineering student at UNTAD, learning in classrooms, festival halls,
        schools, and chicken coops.
      </p>
    </section>
  );
}

function AnimatedHero() {
  const ref = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  /* inertia: progress nyata dilewatkan spring -> scrub terasa berlag halus */
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.55, restDelta: 0.0004 });
  /* text stabil: TANPA skew velocity (user 2 Jan 2027 — goyang kanan kiri) */

  const firstOpacity = useTransform(p, [0, 0.18], [1, 0], { ease: EASE_IN });
  const firstY = useTransform(p, [0, 0.18], [0, -84], { ease: EASE_IN });
  const firstScale = useTransform(p, [0, 0.18], [1, 0.93], { ease: EASE_IN });
  const firstBlur = useTransform(p, [0.04, 0.16], [0, 6]);
  const firstFilter = useTransform(firstBlur, (v) => `blur(${v.toFixed(2)}px)`);

  /* frontier ketikan: berapa huruf sudah terketik pada progress ini.
     State hanya berubah saat huruf berganti, bukan tiap frame. */
  const [frontier, setFrontier] = useState(0);
  useMotionValueEvent(p, "change", (v) => {
    const n = Math.round(clamp01((v - TYPE_START) / (TYPE_END - TYPE_START)) * TYPE_TOTAL);
    setFrontier((prev) => (prev === n ? prev : n));
  });
  const secondY = useTransform(p, [0.12, 0.30], [44, 0], { ease: EASE_OUT });
  /* tile mendarat tepat saat giliran ketiknya tiba (unit ke-SLOT_INDEX) */
  const slotAt = SLOT_AT;
  const slotScale = useTransform(p, [slotAt - 0.012, slotAt + 0.045], [0.15, 1], { ease: EASE_BACK });
  const slotRotate = useTransform(p, [slotAt, slotAt + 0.055], [-38, 0], { ease: EASE_OUT });
  const slotOpacity = useTransform(p, [slotAt - 0.012, slotAt + 0.008], [0, 1]);
  const slotGlow = useTransform(p, [slotAt + 0.04, slotAt + 0.12, 0.9], [0, 26, 10]);
  const slotShadow = useTransform(slotGlow, (v) => `0 0 ${v.toFixed(1)}px rgba(47,134,255,0.55)`);

  const hintOpacity = useTransform(p, [0, 0.06], [1, 0]);
  /* sambungan ke Work: transisi awan blocky menutup
     hero; hero sendiri hanya mengecil sangat tipis di belakang blok,
     tidak ada panel/card naik dan tidak ada redup paksa. */
  const stageScale = useTransform(p, [0.66, 0.80], [1, 0.97], { ease: EASE_IN });
  /* hero tetap hidup di belakang tile blocky sampai tertutup penuh;
     section berikutnya (z-10) yang menutupinya, bukan fade paksa */
  const stageOpacity = useTransform(p, [0.96, 1], [1, 1]);

  return (
    <div ref={ref} className="relative h-[260vh] bg-white">
      <motion.section
        style={{ scale: stageScale, opacity: stageOpacity }}
        className="pointer-events-none fixed inset-0 z-0 flex h-dvh flex-col items-center justify-center overflow-hidden bg-white px-5 text-center will-change-transform"
      >
        <SkyCanvas progress={p} slotRef={slotRef} />
        <motion.div style={{ opacity: firstOpacity, y: firstY, scale: firstScale, filter: firstFilter }} className="relative z-10 will-change-transform">
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, type: "spring", stiffness: 60, damping: 16 }}
            className="text-xs font-bold uppercase tracking-[0.28em] text-neutral-500 md:text-sm"
          >
            Dareean · Portfolio
          </motion.p>
          <h1 style={{ fontFamily: SERIF }} className="mx-auto mt-5 max-w-6xl text-[15vw] font-normal italic leading-[0.92] tracking-[-0.035em] text-[#0a0a0a] sm:text-7xl md:text-8xl">
            <Words text="Designer who builds" delay={0.7} /><br />
            <Words text="with people" delay={1.05} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(5px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 1.45, type: "spring", stiffness: 55, damping: 16 }}
            className="mx-auto mt-7 max-w-xl bg-white/70 px-3 py-1 text-base leading-relaxed text-neutral-700 backdrop-blur-[2px] md:text-lg"
          >
            I&apos;m Dareean, an Informatics Engineering student at UNTAD. Sometimes a dashboard,
            sometimes a campus festival, sometimes learning from farmers first.
          </motion.p>
        </motion.div>

        <motion.div style={{ y: secondY }} className="absolute inset-x-5 top-[23%] z-10 will-change-transform md:top-[25%]">
          <h2
            style={{ fontFamily: SERIF }}
            aria-label="Bringing stories to life one single pixel at a time"
            className="mx-auto max-w-6xl text-[10.5vw] font-normal italic leading-[0.98] tracking-[-0.035em] sm:text-5xl md:text-7xl"
          >
            <span aria-hidden>
              <TypedText progress={p} text={LINE1} offset={0} frontier={frontier} />
              <br />
              <TypedText progress={p} text={LINE2_PRE} offset={LINE1.length} frontier={frontier} />
              <br />
              <motion.span
                ref={slotRef}
                style={{ scale: slotScale, rotate: slotRotate, opacity: slotOpacity, boxShadow: slotShadow, background: "linear-gradient(145deg,#63aaff,#1167e8 60%,#0b4fd8)" }}
                className="relative mx-1 inline-block h-[0.58em] w-[0.58em] rounded-[0.08em] align-[-0.02em] will-change-transform"
              >
                {frontier === SLOT_INDEX + 1 && (
                  <span className="absolute -right-[0.16em] top-[0.06em] h-[0.72em] w-[0.055em] animate-pulse rounded-full bg-[#2563eb]" />
                )}
              </motion.span>
              <TypedText progress={p} text={LINE2_POST} offset={SLOT_INDEX + 1} frontier={frontier} />
            </span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">
            <ScrollWords progress={p} text="The work below is where the stories landed: tools people actually use." />
          </p>
        </motion.div>

        <motion.p style={{ opacity: hintOpacity }} className="absolute bottom-7 z-10 text-[11px] font-bold uppercase tracking-[0.34em] text-neutral-500">
          Scroll
        </motion.p>
      </motion.section>
    </div>
  );
}

export default function AndreasHero() {
  const reduce = useReducedMotion();
  /* Server tidak tahu prefers-reduced-motion; render animasi dulu
     persis seperti server, baru tukar ke statis sesudah mount.
     Menghilangkan error hidrasi React #418/#423 di mode
     reduced-motion tanpa mengubah tampilan hero. */
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  return mounted && reduce ? <StaticHero /> : <AnimatedHero />;
}
