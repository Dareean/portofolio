"use client";
/* Kandidat 3 — Motion Primitives AnimatedGroup preset flip ASLI dari
   github.com/ibelick/motion-primitives (MIT), diunduh langsung.
   AnimatedGroup bawaan animasi saat mount, dibungkus whileInView lewat
   variants container supaya jalan saat masuk viewport. */
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { AnimatedGroup } from "@/components/motion-primitives/animated-group";
import { PROJECTS, ProjectCard, Label } from "./shared";

export default function Kandidat3() {
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { once: true, margin: "-15% 0px" });
  return (
    <section className="bg-white pb-24">
      <Label n={3} text="Motion Primitives AnimatedGroup flip asli" />
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mt-10 text-5xl font-extrabold tracking-tight text-black md:text-7xl">Karya Saya</h2>
        <p className="mt-4 max-w-2xl text-neutral-600">Kartu proyek masuk berputar 3D bergantian saat section ini masuk layar.</p>
        <div ref={gridRef} className="mt-16 min-h-[320px]" style={{ perspective: 1200 }}>
          {inView && (
          <AnimatedGroup preset="flip" className="grid gap-4 md:grid-cols-3"
            variants={{ container: { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } } }}>
            {PROJECTS.map((p) => <ProjectCard key={p.title} {...p} />)}
          </AnimatedGroup>
          )}
        </div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-16 text-neutral-500">
          Preset flip asli Motion Primitives, rotateX -90 ke 0 dengan spring.
        </motion.p>
      </div>
    </section>
  );
}
