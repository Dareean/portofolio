"use client";
/* Work pilihan user 2 Jan 2027: varian 4 Lengan L Pixel.
   Cover thumbnail seragam. Klik dua kali (keputusan user 2 Jan 2027):
   hover/fokus efek nyala -> klik pertama efek terkunci nyala terus
   -> klik kedua membuka link project. Sentuh sama: tap pertama
   mengunci + petunjuk tampil, tap kedua membuka. Esc / klik di luar
   melepas kunci. Tanpa efek senter/spotlight. */
import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { KARYA } from "@/components/karya-kandidat/data";
import { WORK_COVERS } from "@/components/work-covers";
import { useLang } from "@/lib/i18n";

const BLUES = ["#1d4ed8", "#2563eb", "#3b82f6", "#60a5fa", "#93c5fd"];
const CSS = `
@keyframes wk-burst{0%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(.3) rotate(90deg)}}
.wk-card .wk-piece{opacity:0;transition:all .42s cubic-bezier(.2,1.35,.35,1)}
.wk-card:hover .wk-piece,.wk-card:focus-within .wk-piece,.wk-card.wk-armed .wk-piece{opacity:1;transform:translate(0,0) scale(1)!important}
.wk-card .wk-hint{opacity:0;transform:translateY(6px);transition:opacity .3s ease,transform .3s ease}
.wk-card:hover .wk-hint,.wk-card:focus-within .wk-hint,.wk-card.wk-armed .wk-hint{opacity:1;transform:translateY(0)}
.wk-card.wk-armed .wk-hint{background:#2563eb}
.wk-card img.wk-cover{filter:grayscale(.55) brightness(.97);transition:filter .4s ease,transform .5s ease}
.wk-card:hover img.wk-cover,.wk-card:focus-within img.wk-cover,.wk-card.wk-armed img.wk-cover{filter:grayscale(0);transform:scale(1.03)}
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
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const reduce = mounted && reduceMotion;
  const [bursts, setBursts] = useState<Record<number, number>>({});
  const [armed, setArmed] = useState<number | null>(null);
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest("[data-wk-card]")) setArmed(null);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setArmed(null); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, []);
  const projectClick = (e: React.MouseEvent, i: number) => {
    setBursts((b) => ({ ...b, [i]: Date.now() }));
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // niat buka tab baru: langsung
    if (armed !== i) { e.preventDefault(); setArmed(i); }
  };
  return (
    <section id="karya" className="bg-white px-5 py-16 sm:px-6 md:py-24">
      <style>{CSS}</style>
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#2563eb]">{pick("My Work", "Karya Saya")}</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-black md:text-6xl">
          {pick("Things I have ", "Yang sudah ")}<span className="text-[#2563eb]">{pick("built", "dibangun")}</span>
        </h2>
        <p className="mt-4 max-w-xl text-[15px] font-medium leading-relaxed text-neutral-600">
          {pick("Hover to light a card. Click once to lock the effect, click again to open the project.", "Hover untuk menyalakan kartu. Klik sekali untuk mengunci efeknya, klik lagi untuk membuka project-nya.")}
        </p>
        <div className="mt-12 grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
          {KARYA.map((k, i) => {
            const title = pick(k.title, k.titleId ?? k.title);
            const external = k.href.startsWith("http");
            return (
              <motion.article
                key={k.title}
                initial={reduce ? false : { opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                data-wk-card
                data-armed={armed === i || undefined}
                className={`wk-card group relative block text-left transition-transform duration-300 hover:-translate-y-1 focus-within:-translate-y-1 ${armed === i ? "wk-armed -translate-y-1" : ""}`}
              >
                <a
                  href={k.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  onClick={(e) => projectClick(e, i)}
                  className="relative block rounded-2xl outline-none focus-visible:ring-4 focus-visible:ring-[#2563eb]/50"
                  aria-label={armed === i
                    ? `${title} — ${pick(k.hrefLabel, k.hrefLabelId)}. ${pick("Effect locked, click again to open.", "Efek terkunci, klik sekali lagi untuk membuka.")}`
                    : `${title} — ${pick(k.hrefLabel, k.hrefLabelId)}. ${pick("Click once to lock the effect, click again to open.", "Klik sekali untuk mengunci efek, klik lagi untuk membuka.")}`}
                >
                  <span className="relative block overflow-hidden rounded-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={WORK_COVERS[i]} alt={pick(`Preview of ${title}`, `Tampilan ${title}`)} width={640} height={480} className="wk-cover aspect-[4/3] w-full object-cover" loading="lazy" decoding="async" />
                  </span>
                  <Overlay />
                  <span className="wk-hint pointer-events-none absolute bottom-3 left-3 z-20 rounded-md bg-black/85 px-2.5 py-1.5 text-xs font-bold text-white" aria-hidden>
                    {armed === i ? pick("Click again to open ↗", "Klik sekali lagi untuk membuka ↗") : pick("Click to lock the effect", "Klik untuk mengunci efek")}
                  </span>
                  <Burst seed={bursts[i] ?? 0} />
                </a>
                <h3 className="mt-5 text-lg font-extrabold text-neutral-900">
                  <a href={k.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} onClick={(e) => projectClick(e, i)} className="outline-none hover:text-[#2563eb] focus-visible:text-[#2563eb] focus-visible:underline">
                    {String(i + 1).padStart(2, "0")} · {title}
                  </a>
                </h3>
                <p className="mt-1 text-sm font-medium leading-relaxed text-neutral-600">{pick(k.desc, k.descId)}</p>
                <dl className="mt-3 space-y-1 text-[13px] leading-relaxed text-neutral-500">
                  <div className="flex gap-2"><dt className="font-bold text-neutral-700">{pick("Year", "Tahun")}</dt><dd>{k.year} · {pick(k.status, k.statusId)}</dd></div>
                  <div className="flex gap-2"><dt className="font-bold text-neutral-700">{pick("Role", "Peran")}</dt><dd>{pick(k.role, k.roleId)}</dd></div>
                  <div className="flex gap-2"><dt className="font-bold text-neutral-700">Stack</dt><dd>{k.stack}</dd></div>
                </dl>
                <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold">
                  <a href={k.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} onClick={(e) => projectClick(e, i)} className="text-[#2563eb] underline-offset-4 outline-none hover:underline focus-visible:underline">
                    {pick(k.hrefLabel, k.hrefLabelId)}{external ? " ↗" : " ↓"}
                  </a>
                  {k.caseHref ? (
                    <a href={k.caseHref} className="text-neutral-700 underline-offset-4 outline-none hover:text-[#2563eb] hover:underline focus-visible:underline">
                      {pick("Case study →", "Case study →")}
                    </a>
                  ) : null}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
