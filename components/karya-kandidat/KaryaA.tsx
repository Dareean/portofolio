"use client";
/* Kandidat Karya 1, pilihan user 31 Des 2026, terpasang di halaman
   utama — aksen biru elektrik terbatas di atas hitam putih.
   Thumbnail besar 16:10, hover gambar membesar + garis aksen,
   kartu muncul bergantian saat scroll. */
import { motion, useReducedMotion } from "framer-motion";
import { KARYA } from "./data";

export default function KaryaA() {
  const reduce = useReducedMotion();
  return (
    <section id="karya" className="bg-white px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#2563eb]">Karya Saya</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-black md:text-6xl">
          Yang sudah <span className="text-[#2563eb]">dibangun</span>
        </h2>
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {KARYA.map((k, i) => (
            <motion.article
              key={k.title}
              initial={reduce ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={k.img}
                  alt={`Tampilan ${k.title}`}
                  style={{ objectPosition: (k as { pos?: string }).pos ?? "center top" }}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <span className="absolute left-4 top-4 rounded-full bg-black/85 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                  {k.tag}
                </span>
              </div>
              <div className="mt-4 h-[3px] w-10 bg-[#2563eb] transition-all duration-500 group-hover:w-full" />
              <h3 className="mt-3 text-xl font-extrabold tracking-tight text-black md:text-2xl">{k.title}</h3>
              <p className="mt-1 max-w-md text-sm leading-relaxed text-neutral-600 md:text-base">{k.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
