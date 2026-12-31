"use client";
/* Kandidat 4 — typography zoom + expanding panel ala @kopp.
   Referensi: reel @kopp kiriman user 26 Des 2026, tujuh transisi
   antar-section. Reel lead magnet, tidak ada komponen publiknya, jadi
   konsep transisinya yang diikuti. Hitam putih. */
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { PROJECTS, ProjectCard } from "./shared";
import { useLang } from "@/lib/i18n";

export default function Kandidat4({ titleOnly = false }: { titleOnly?: boolean }) {
  const reduce = useReducedMotion();
  const { pick } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 85, damping: 26, mass: 0.35 });
  const titleScale = useTransform(progress, [0, 0.45], reduce ? [1, 1] : [1, 14]);
  const titleOpacity = useTransform(progress, [0.32, 0.48], [1, 0]);
  const panelScaleX = useTransform(progress, [0.4, 0.75], reduce ? [1, 1] : [0.12, 1]);
  const panelOpacity = useTransform(progress, [0.38, 0.5], [0, 1]);
  const gridOpacity = useTransform(progress, [0.68, 0.9], [0, 1]);
  const gridY = useTransform(progress, [0.68, 0.9], reduce ? [0, 0] : [40, 0]);
  if (titleOnly) {
    /* Halaman utama: zoom KARYA saja sebagai pembuka, grid-nya
       diganti kandidat Karya 1 (grid editorial biru) di bawahnya. */
    return (
      <section id="work" className="bg-white">
        <div ref={ref} className="relative" style={{ height: reduce ? "auto" : "170vh" }}>
          <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-4 sm:px-6">
            <motion.h2 style={{ scale: titleScale, opacity: titleOpacity }} className="pointer-events-none text-[18vw] font-extrabold tracking-tight text-black md:text-[11rem]">
              {pick("WORK", "KARYA")}
            </motion.h2>
            <motion.div
              style={{ scaleX: panelScaleX, opacity: panelOpacity }}
              className="mt-6 h-[3px] w-full max-w-6xl origin-center bg-[#2563eb]"
            />
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id="work" className="bg-white">
      <div ref={ref} className="relative" style={{ height: "280vh" }}>
        <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-4 sm:px-6">
          <motion.h2 style={{ scale: titleScale, opacity: titleOpacity }} className="pointer-events-none absolute text-[18vw] font-extrabold tracking-tight text-black md:text-[11rem]">
            {pick("WORK", "KARYA")}
          </motion.h2>
          <motion.div style={{ scaleX: panelScaleX, opacity: panelOpacity }} className="w-full max-w-6xl origin-center rounded-3xl bg-black px-4 py-6 sm:px-6 md:px-10 md:py-10">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-neutral-400">{pick("My Work", "Karya Saya")}</p>
            <motion.div style={{ opacity: gridOpacity, y: gridY }} className="mt-4 grid grid-cols-2 gap-3 md:mt-6 md:grid-cols-3 md:gap-4">
              {PROJECTS.map((p) => <ProjectCard key={p.title} {...p} />)}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
