"use client";
/* Kandidat 1 — panel melengkung silinder ala Eka.
   Referensi: TikTok portfolio V3 @ekawahyumaulidan kiriman user 27 Des 2026.
   Situs orang, bukan komponen publik berlisensi, jadi konsep geraknya yang
   diikuti persis urutannya, bukan kode/asetnya. Hitam putih. */
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { PROJECTS, Label } from "./shared";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
function curvature(p: number) {
  if (p < 0.35) return lerp(0.35, 1, seg(p, 0, 0.35));
  if (p < 0.8) return lerp(1, 0, seg(p, 0.35, 0.8));
  return 0;
}
function Face({ progress, reduce }: { progress: MotionValue<number>; reduce: boolean | null }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-neutral-300 bg-white">
      <div className="flex items-center gap-2 border-b border-neutral-200 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-black" /><span className="h-3 w-3 rounded-full bg-neutral-400" /><span className="h-3 w-3 rounded-full bg-neutral-300" />
        <span className="ml-2 text-xs font-semibold text-neutral-500">dmardin.id — Karya Saya</span>
      </div>
      <div className="grid flex-1 grid-cols-2 content-center gap-3 p-4 md:grid-cols-3 md:gap-4 md:p-6">
        {PROJECTS.map((p, i) => (
          <Card key={p.title} title={p.title} index={i} progress={progress} reduce={reduce} />
        ))}
      </div>
    </div>
  );
}
function Card({ title, index, progress, reduce }: { title: string; index: number; progress: MotionValue<number>; reduce: boolean | null }) {
  const a = 0.45 + index * 0.055;
  const opacity = useTransform(progress, (p) => (reduce ? 1 : seg(p, a, a + 0.16)));
  const y = useTransform(progress, (p) => (reduce ? 0 : lerp(26, 0, seg(p, a, a + 0.16))));
  return (
    <motion.div style={{ opacity, y }} className="rounded-xl bg-neutral-100 p-4">
      <p className="text-sm font-extrabold text-black md:text-base">{title}</p>
      <p className="mt-1 text-xs text-neutral-500">Karya pilihan</p>
    </motion.div>
  );
}
function Slice({ index, count, progress, mobile, sliceW, reduce }: { index: number; count: number; progress: MotionValue<number>; mobile: boolean; sliceW: number; reduce: boolean | null }) {
  const offset = index - (count - 1) / 2;
  const transform = useTransform(progress, (p) => {
    if (reduce) return "none";
    const c = curvature(p);
    if (c < 0.002) return "none";
    const stepRad = ((mobile ? 3.6 : 4.6) * Math.PI) / 180;
    const radius = sliceW / (stepRad * c);
    const a = offset * stepRad * c;
    const dx = Math.sin(a) * radius - offset * sliceW;
    const dz = (Math.cos(a) - 1) * radius;
    return `translateX(${dx}px) translateZ(${dz}px) rotateY(${(a * 180) / Math.PI}deg)`;
  });
  const shade = useTransform(progress, (p) => (reduce ? 0 : (Math.abs(offset) / ((count - 1) / 2)) * 0.26 * curvature(p)));
  return (
    <motion.div className="absolute inset-y-0 overflow-hidden" style={{ transform, left: `${(index / count) * 100}%`, width: `${100 / count}%` }}>
      <div className="absolute inset-y-0" style={{ left: `${-index * 100}%`, width: `${count * 100}%` }}>
        <Face progress={progress} reduce={reduce} />
      </div>
      <motion.span className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: shade }} aria-hidden />
    </motion.div>
  );
}
export default function Kandidat1() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [mobile, setMobile] = useState(false);
  const [vw, setVw] = useState(1280);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    const update = () => { setMobile(mq.matches); setVw(window.innerWidth); };
    update(); mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 85, damping: 26, mass: 0.35 });
  const panelY = useTransform(progress, (p) => (reduce ? 0 : p < 0.3 ? lerp(150, 0, seg(p, 0, 0.3)) : lerp(0, -46, seg(p, 0.85, 1))));
  const panelScale = useTransform(progress, (p) => (reduce ? 1 : p < 0.3 ? lerp(0.8, 0.94, seg(p, 0, 0.3)) : p < 0.62 ? lerp(0.94, 1, seg(p, 0.3, 0.62)) : lerp(1, 1.07, seg(p, 0.85, 1))));
  const panelRotateX = useTransform(progress, (p) => (reduce ? 0 : p < 0.3 ? lerp(17, 5, seg(p, 0, 0.3)) : lerp(5, 0, seg(p, 0.3, 0.62))));
  const headOpacity = useTransform(progress, (p) => (reduce ? 0.14 : p < 0.35 ? lerp(0.9, 0.35, seg(p, 0, 0.35)) : lerp(0.35, 0.1, seg(p, 0.35, 0.85))));
  const headScale = useTransform(progress, (p) => (reduce ? 1 : lerp(0.72, 2.3, seg(p, 0, 0.85))));
  const slices = mobile ? 9 : 13;
  return (
    <section className="bg-white">
      <Label n={1} text="Panel melengkung silinder ala Eka" />
      <div ref={ref as never} className="relative" style={{ height: "260vh" }}>
        <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
          <motion.h2 style={{ opacity: headOpacity, scale: headScale }} className="pointer-events-none absolute text-[16vw] font-extrabold tracking-tight text-black md:text-[10rem]">PORTFOLIO</motion.h2>
          <motion.div style={{ y: panelY, scale: panelScale, rotateX: panelRotateX, transformPerspective: 1300 }} className="relative h-[62vh] w-[min(940px,94vw)]" aria-hidden>
            {Array.from({ length: slices }, (_, i) => (
              <Slice key={`${slices}-${i}`} index={i} count={slices} progress={progress} mobile={mobile} sliceW={Math.min(940, vw * 0.94) / slices} reduce={reduce} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
