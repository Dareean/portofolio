"use client";
/* Achievements konsep 1 pilihan user (2 Jan 2027) — Museum Wall +
   Lightbox: dinding krem, sertifikat asli berbingkai hitam beda ukuran
   tergantung miring salon-hang, plakat label museum di bawah tiap
   karya, hover terangkat dan lurus, klik/ketuk membuka lightbox besar
   (prev/next, hitungan, Esc/tombol Tutup). Isi hanya prestasi
   berbukti aset asli; tidak ada karangan, tanpa efek senter. */
import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { PRESTASI_IMG } from "./prestasi-images";
import { useLang } from "@/lib/i18n";

type Item = { img: string; tag: string; tagId: string; title: string; titleId: string; desc: string; descId: string };
const ITEMS: Item[] = [
  { img: "piagam-duta", tag: "3rd Winner, Putra · 2026", tagId: "Pemenang 3 Putra · 2026", title: "Ambassador of Universitas Tadulako", titleId: "Duta Universitas Tadulako", desc: "Selected 11–14 December 2026. The sash still feels new; the certificate is signed by the Rector.", descId: "Terpilih 11–14 Desember 2026. Selempangnya masih terasa baru, piagamnya ditandatangani Rektor." },
  { img: "piagam-brida", tag: "Honorable Mention I · 2026", tagId: "Harapan I · 2026", title: "BRIDA Regional Innovation Competition", titleId: "Lomba Inovasi Daerah BRIDA", desc: "Digital-payment innovation with Claudya and Naufal, signed by the Governor.", descId: "Inovasi digitalisasi pembayaran bersama Claudya dan Naufal, ditandatangani Gubernur." },
  { img: "sertifikat-fuzhou", tag: "Research Training · 2026", tagId: "Research Training · 2026", title: "Fuzhou University, China", titleId: "Fuzhou University, Tiongkok", desc: "Research training and exchange in Fuzhou; the photo is from the closing.", descId: "Pelatihan riset dan pertukaran di Fuzhou; fotonya saat penutupan." },
  { img: "sertifikat-telkom", tag: "Excellent · 2026", tagId: "Sangat Baik · 2026", title: "Internship at PT Telkom Indonesia", titleId: "Magang PT Telkom Indonesia", desc: "Field-work internship, July to November 2026, Excellent result.", descId: "Praktek kerja lapangan Juli–November 2026, hasil Sangat Baik." },
];

export default function PrestasiSection() {
  const { pick } = useLang();
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + ITEMS.length) % ITEMS.length)), []);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, close, step]);
  const k = open === null ? null : ITEMS[open];
  const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];
  const tilts = ["-rotate-[0.6deg]", "rotate-[0.8deg]", "rotate-[0.5deg]", "-rotate-[0.7deg]"];
  return (
    <section id="prestasi" className="bg-[#f4f1ea] px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#2563eb]">{pick("Achievements", "Prestasi")}</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-black md:text-6xl">
          {pick("Proof you can ", "Bukti yang bisa ")}<span className="text-[#2563eb]">{pick("see", "dilihat")}</span>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600">
          {pick("Certificates and moment photos, shown as they are. Tap any piece to see it large.", "Sertifikat dan foto momen, dipajang apa adanya. Ketuk untuk melihat besar.")}
        </p>
      </div>
      <div className="mx-auto mt-14 grid max-w-6xl items-start gap-10 md:grid-cols-12 md:gap-12">
        {ITEMS.map((item, i) => {
          const inner = (
            <>
              <span className={`block bg-[#1c1917] p-2.5 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-0 group-focus-visible:-translate-y-1.5 ${tilts[i]}`}>
                <span className="block bg-white p-3 sm:p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={PRESTASI_IMG[item.img]} alt={pick(item.title, item.titleId)} className="aspect-[1.414] w-full object-contain" loading="lazy" />
                </span>
              </span>
              <span className="mx-auto mt-5 block w-fit max-w-full bg-white px-5 py-3 text-center shadow-[0_2px_10px_rgba(0,0,0,0.08)]">
                <span className="block text-[10px] font-bold uppercase tracking-[0.24em] text-[#2563eb]">{pick(item.tag, item.tagId)}</span>
                <span className="mt-0.5 block font-serif text-lg font-semibold italic text-neutral-900">{pick(item.title, item.titleId)}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-neutral-500">{pick(item.desc, item.descId)}</span>
              </span>
            </>
          );
          const cls = `group block text-left outline-none ${spans[i]}`;
          /* Server + reduced-motion: tombol statis terlihat (tanpa
             mismatch hidrasi, tanpa opacity 0 nyangkut). Sesudah mount
             dan gerak diizinkan: reveal whileInView. */
          return mounted && !reduce ? (
            <motion.button key={item.title} type="button" onClick={() => setOpen(i)} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }} className={cls} aria-label={pick(item.title, item.titleId)}>{inner}</motion.button>
          ) : (
            <button key={item.title} type="button" onClick={() => setOpen(i)} className={cls} aria-label={pick(item.title, item.titleId)}>{inner}</button>
          );
        })}
      </div>
      <AnimatePresence>
        {k && (
          <motion.div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-5 backdrop-blur-sm" style={{ background: "rgba(0,0,0,0.93)" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} role="dialog" aria-modal="true" aria-label={pick(k.title, k.titleId)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img src={PRESTASI_IMG[k.img]} alt={pick(k.title, k.titleId)} className="max-h-[68vh] w-auto max-w-full rounded-lg bg-white object-contain shadow-2xl" initial={{ scale: 0.94, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 8 }} transition={{ type: "spring", stiffness: 260, damping: 26 }} onClick={(e) => e.stopPropagation()} />
            <div className="mt-5 max-w-xl text-center text-white" onClick={(e) => e.stopPropagation()}>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#60a5fa]">{pick(k.tag, k.tagId)}</p>
              <h3 className="mt-1 text-xl font-extrabold md:text-2xl">{pick(k.title, k.titleId)}</h3>
              <p className="mt-1 text-sm text-neutral-400">{pick(k.desc, k.descId)}</p>
            </div>
            <div className="mt-5 flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => step(-1)} aria-label="Previous" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-lg text-white transition hover:bg-white hover:text-black">←</button>
              <span className="text-sm font-semibold text-neutral-400">{(open ?? 0) + 1} / {ITEMS.length}</span>
              <button type="button" onClick={() => step(1)} aria-label="Next" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-lg text-white transition hover:bg-white hover:text-black">→</button>
              <button type="button" onClick={close} aria-label="Close" className="ml-2 flex h-11 items-center rounded-full bg-white px-5 text-sm font-bold text-black transition hover:bg-[#2563eb] hover:text-white">{pick("Close", "Tutup")}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
