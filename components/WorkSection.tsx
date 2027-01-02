"use client";
/* Work pilihan user 2 Jan 2027: varian 4 Lengan L Pixel.
   Cover thumbnail seragam, hover/fokus merakit pixel sudut,
   klik/sentuh ledakan pixel. Tanpa efek senter/spotlight. */
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { KARYA } from "@/components/karya-kandidat/data";
import { WORK_COVERS } from "@/components/work-covers";
import { useLang } from "@/lib/i18n";

const BLUES = ["#1d4ed8", "#2563eb", "#3b82f6", "#60a5fa", "#93c5fd"];
const CSS = `
@keyframes wk-burst{0%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(.3) rotate(90deg)}}
.wk-card .wk-piece{opacity:0;transition:all .42s cubic-bezier(.2,1.35,.35,1)}
.wk-card:hover .wk-piece,.wk-card:focus-visible .wk-piece{opacity:1;transform:translate(0,0) scale(1)!important}
.wk-card img.wk-cover{filter:grayscale(.55) brightness(.97);transition:filter .4s ease,transform .5s ease}
.wk-card:hover img.wk-cover,.wk-card:focus-visible img.wk-cover{filter:grayscale(0);transform:scale(1.03)}
@media (prefers-reduced-motion: reduce){.wk-card *{animation:none!important;transition:none!important}}
`;
const CORNERS = [
  { cls: "left-0 top-0", t: "translate(-22px,-22px)", fx: 1, fy: 1 },
  { cls: "right-0 top-0", t: "translate(22px,-22px)", fx: -1, fy: 1 },
  { cls: "right-0 bottom-0", t: "translate(22px,22px)", fx: -1, fy: -1 },
  { cls: "left-0 bottom-0", t: "translate(-22px,22px)", fx: 1, fy: -1 },
];

function Burst({ seed }: { seed: number }) {
  if (!seed) return null;
  const pts = Array.from({ length: 24 }, (_, i) => {
    const s = Math.floor(i / 6), t = (i % 6) / 5;
    return s === 0 ? { x: t * 100, y: 0 } : s === 1 ? { x: 100, y: t * 100 } : s === 2 ? { x: 100 - t * 100, y: 100 } : { x: 0, y: 100 - t * 100 };
  });
  return (
    <span key={seed} className="pointer-events-none absolute inset-0 z-20" aria-hidden>
      {pts.map((p, i) => (
        <span key={i} className="absolute h-3.5 w-3.5 rounded-[2px]" style={{ left: `${p.x}%`, top: `${p.y}%`, background: BLUES[i % 5], ["--dx" as string]: `${(p.x - 50) * 1.15}px`, ["--dy" as string]: `${(p.y - 50) * 1.15}px`, animation: `wk-burst .65s ease-out ${i * 12}ms forwards` }} />
      ))}
    </span>
  );
}

function Overlay() {
  return (
    <span className="pointer-events-none absolute -inset-2 z-10" aria-hidden>
      {CORNERS.map((c, ci) => (
        <span key={ci} className={`wk-piece absolute ${c.cls}`} style={{ transform: c.t, transitionDelay: `${ci * 60}ms` }}>
          <span className="absolute flex gap-[4px]" style={{ flexDirection: c.fx > 0 ? "row" : "row-reverse", [c.fx > 0 ? "left" : "right"]: 0, [c.fy > 0 ? "top" : "bottom"]: 0 } as React.CSSProperties}>
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="h-4 w-4 shrink-0 rounded-[3px]" style={{ background: BLUES[(i + ci) % 5], opacity: 1 - i * 0.13 }} />
            ))}
          </span>
          <span className="absolute flex gap-[4px]" style={{ flexDirection: c.fy > 0 ? "column" : "column-reverse", [c.fx > 0 ? "left" : "right"]: 0, [c.fy > 0 ? "top" : "bottom"]: 0 } as React.CSSProperties}>
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="h-4 w-4 shrink-0 rounded-[3px]" style={{ background: BLUES[(i + ci + 1) % 5], opacity: 1 - i * 0.15 }} />
            ))}
          </span>
        </span>
      ))}
      <span className="wk-piece absolute inset-0 rounded-[20px] border-[5px] border-[#2563eb]/85" style={{ transform: "scale(1.04)", transitionDelay: "90ms" }} />
    </span>
  );
}

export default function WorkSection() {
  const { pick } = useLang();
  const reduce = useReducedMotion();
  const [bursts, setBursts] = useState<Record<number, number>>({});
  return (
    <section id="karya" className="bg-white px-5 py-16 sm:px-6 md:py-24">
      <style>{CSS}</style>
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#2563eb]">{pick("My Work", "Karya Saya")}</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-black md:text-6xl">
          {pick("Things I have ", "Yang sudah ")}<span className="text-[#2563eb]">{pick("built", "dibangun")}</span>
        </h2>
        <div className="mt-12 grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
          {KARYA.map((k, i) => {
            const title = pick(k.title, (k as { titleId?: string }).titleId ?? k.title);
            return (
              <motion.button
                key={k.title}
                type="button"
                onClick={() => setBursts((b) => ({ ...b, [i]: Date.now() }))}
                initial={reduce ? false : { opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="wk-card group relative block text-left outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:-translate-y-1"
                aria-label={title}
              >
                <span className="relative block">
                  <span className="relative block overflow-hidden rounded-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={WORK_COVERS[i]} alt={pick(`Preview of ${title}`, `Tampilan ${title}`)} className="wk-cover aspect-[4/3] w-full object-cover" loading="lazy" />
                  </span>
                  <Overlay />
                  <Burst seed={bursts[i] ?? 0} />
                </span>
                <span className="mt-5 block text-lg font-extrabold text-neutral-900">{String(i + 1).padStart(2, "0")} · {title}</span>
                <span className="mt-1 block text-sm font-medium leading-relaxed text-neutral-600">{pick(k.desc, k.descId)}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
