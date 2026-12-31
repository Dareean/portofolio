"use client";
/* Kandidat 2 — React Bits ScrollReveal + ScrollFloat ASLI dari registry
   resmi reactbits.dev (MIT + Commons Clause), diunduh langsung. */
import ScrollReveal from "@/components/react-bits/ScrollReveal";
import ScrollFloat from "@/components/react-bits/ScrollFloat";
import { PROJECTS, ProjectCard, Label } from "./shared";

export default function Kandidat2() {
  return (
    <section className="bg-white pb-24">
      <Label n={2} text="React Bits ScrollReveal + ScrollFloat asli" />
      <div className="mx-auto max-w-6xl px-6">
        <ScrollFloat containerClassName="mt-10" textClassName="text-5xl font-extrabold tracking-tight text-black md:text-7xl">
          Karya Saya
        </ScrollFloat>
        <ScrollReveal containerClassName="mt-10 max-w-3xl" textClassName="text-2xl font-bold leading-snug text-black md:text-4xl" baseOpacity={0.08} enableBlur blurStrength={6} baseRotation={2}>
          Saya membangun sistem yang dipakai orang sungguhan, dari festival kampus sampai kandang pintar peternak.
        </ScrollReveal>
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {PROJECTS.map((p) => <ProjectCard key={p.title} {...p} />)}
        </div>
        <ScrollReveal containerClassName="mt-20 max-w-3xl" textClassName="text-xl font-bold leading-snug text-neutral-700 md:text-2xl" baseOpacity={0.08} enableBlur blurStrength={5}>
          Teks ini muncul unblur mengikuti scroll, persis komponen aslinya.
        </ScrollReveal>
      </div>
    </section>
  );
}
