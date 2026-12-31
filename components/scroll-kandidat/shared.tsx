"use client";
export const PROJECTS = [
  { title: "I-FEST 2026", desc: "Festival informatika HMTI UNTAD, web publik dan dashboard peserta." },
  { title: "BanuaManu", desc: "Kandang pintar untuk peternak ayam, pantau suhu dan lampu dari web." },
  { title: "Saudagro Palu", desc: "Platform kemitraan petani dan pembeli hasil tani di Sulawesi Tengah." },
  { title: "Green Generation Sulteng", desc: "Etalase organisasi lingkungan, kegiatan dan pengurus." },
  { title: "Portfolio", desc: "Situs pribadi hitam putih, karya dan tulisan." },
  { title: "LARAS", desc: "Belajar bahasa Kaili dengan audio penutur asli." },
];
export function ProjectCard({ title, desc }: { title: string; desc: string }) {
  return (
    <article className="rounded-2xl border border-neutral-200 bg-white p-4 text-left shadow-sm md:p-6">
      <h3 className="text-base font-extrabold tracking-tight text-black md:text-lg">{title}</h3>
      <p className="mt-1 line-clamp-3 text-[13px] leading-relaxed text-neutral-600 md:mt-2 md:line-clamp-none md:text-sm">{desc}</p>
    </article>
  );
}
export function Label({ n, text }: { n: number; text: string }) {
  return (
    <p className="mx-auto max-w-6xl px-6 pt-10 text-sm font-bold uppercase tracking-[0.22em] text-neutral-500">
      Kandidat {n} — {text}
    </p>
  );
}
