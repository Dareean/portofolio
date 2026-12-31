/* Kandidat 1 Prestasi pilihan user 31 Des 2026 — dinding bukti:
   sertifikat dan foto prestasi asli dipajang visual besar di panel
   hitam, aksen biru elektrik terbatas selaras Karya 1.
   Isi hanya prestasi berbukti aset yang ketemu; tidak ada karangan.
   Scroll reveal (31 Des 2026, permintaan user dinding Prestasi unik
   berkesan): komponen ASLI referensi reel, bukan buatan sendiri —
   Motion Primitives AnimatedGroup preset flip/swing (MIT,
   github.com/ibelick/motion-primitives) untuk kartu masuk berputar
   bertahap, React Bits SpotlightCard (MIT + Commons Clause, registry
   reactbits.dev) sebagai kulit kartu. Keadaan akhir tegak terbaca. */
"use client";

import { useRef, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { AnimatedGroup } from "@/components/motion-primitives/animated-group";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { PRESTASI_IMG } from "./prestasi-images";
import { useLang } from "@/lib/i18n";

/* Rakit saja: AnimatedGroup asli beranimasi saat mount, jadi dipasang
   saat section masuk viewport. Sebelum itu placeholder TIDAK TERLIHAT
   (visibility hidden, ruang tetap) — versi sebelumnya menampilkan isi
   statis dulu sehingga reveal-nya tidak terasa berubah. Gerak dibuat
   jelas: flip rotateX -75 + naik 90px, swing rotate -14 + naik 70px,
   stagger 0.22s, spring lambat. Reduced-motion tampil langsung tegak. */
function RevealGroup({ preset, className, children }: { preset: "flip" | "swing"; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const item =
    preset === "flip"
      ? {
          hidden: { opacity: 0, rotateX: -75, y: 90, scale: 0.92, transformOrigin: "50% 100%" },
          visible: { opacity: 1, rotateX: 0, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 90, damping: 14 } },
        }
      : {
          hidden: { opacity: 0, rotate: -14, y: 70, scale: 0.94, transformOrigin: "50% 0%" },
          visible: { opacity: 1, rotate: 0, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 110, damping: 11 } },
        };
  return (
    <div ref={ref} style={{ perspective: 1200 }}>
      {reduce ? (
        <div className={className}>{children}</div>
      ) : !inView ? (
        <div className={className} style={{ visibility: "hidden" }} aria-hidden="true">
          {children}
        </div>
      ) : (
        <AnimatedGroup
          preset={preset}
          className={className}
          variants={{
            container: { hidden: {}, visible: { transition: { staggerChildren: 0.22, delayChildren: 0.1 } } },
            item,
          }}
        >
          {children}
        </AnimatedGroup>
      )}
    </div>
  );
}

const KARTU = [
  {
    img: "piagam-brida",
    tag: "Honorable Mention I · 2026",
    tagId: "Harapan I · 2026",
    title: "BRIDA Central Sulawesi Regional Innovation Competition",
    titleId: "Lomba Inovasi Daerah BRIDA Sulawesi Tengah",
    desc: "A digital-payment innovation built with Claudya Christy Koloay and Muhammad Naufal Amar. The certificate is signed by the Governor of Central Sulawesi.",
    descId: "Inovasi digitalisasi pembayaran, bersama Claudya Christy Koloay dan Muhammad Naufal Amar. Piagamnya ditandatangani Gubernur Sulawesi Tengah.",
  },
  {
    img: "sertifikat-fuzhou",
    foto: "foto-fuzhou",
    tag: "Research Training · 2026",
    tagId: "Research Training · 2026",
    title: "Fuzhou University, China",
    titleId: "Fuzhou University, Tiongkok",
    desc: "Completed a research training and research-exchange program in Fuzhou. The certificate is in Mandarin; the photo is from the closing.",
    descId: "Selesai mengikuti program riset dan pertukaran hasil penelitian di Fuzhou. Sertifikatnya berbahasa Mandarin, fotonya saat penutupan.",
  },
  {
    img: "sertifikat-telkom",
    tag: "Excellent · 2026",
    tagId: "Sangat Baik · 2026",
    title: "Internship at PT Telkom Indonesia",
    titleId: "Magang PT Telkom Indonesia",
    desc: "Field-work internship from July to November 2026, completed with an Excellent result.",
    descId: "Praktek kerja lapangan Juli sampai November 2026, selesai dengan hasil Sangat Baik.",
  },
];

export default function PrestasiSection() {
  const { pick } = useLang();
  return (
    <section id="prestasi" className="bg-black px-5 py-16 text-white sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#60a5fa]">{pick("Achievements", "Prestasi")}</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">
          {pick("Proof you can ", "Bukti yang bisa ")}<span className="text-[#60a5fa]">{pick("see", "dilihat")}</span>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-400">
          {pick(
            "Not a list of claims. These are the certificates and the photos from the moments themselves, shown as they are.",
            "Bukan daftar klaim. Ini piagam, sertifikat, dan foto momennya, dipajang apa adanya."
          )}
        </p>

        {/* Unggulan: Duta UNTAD, foto momen + piagam, masuk flip */}
        <RevealGroup preset="flip" className="group mt-12 grid gap-6 md:grid-cols-12 md:gap-8 [&>*:first-child]:md:col-span-4 [&>*:nth-child(2)]:md:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-neutral-800 md:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PRESTASI_IMG["foto-duta"]}
              alt={pick("Dareean wearing the sash of 3rd Winner, Putra Duta UNTAD 2026", "Dareean memakai selempang Pemenang 3 Putra Duta UNTAD 2026")}
              className="aspect-[4/5] h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] md:aspect-auto"
              loading="lazy"
            />
          </div>
          <div className="md:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PRESTASI_IMG["piagam-duta"]}
                alt={pick("Certificate of 3rd Winner, Putra Duta Universitas Tadulako 2026", "Piagam Penghargaan Pemenang 3 Putera Duta Universitas Tadulako Tahun 2026")}
                className="aspect-[1.414] w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
            <div className="mt-5 h-[3px] w-10 bg-[#2563eb] transition-all duration-500 group-hover:w-full" />
            <p className="mt-4 text-[11px] font-bold uppercase tracking-widest text-[#60a5fa]">
              {pick("3rd Winner, Putra · 2026", "Pemenang 3 Putra · 2026")}
            </p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">
              {pick("Ambassador of Universitas Tadulako", "Duta Universitas Tadulako")}
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-400 md:text-base">
              {pick(
                "Selected through the Universitas Tadulako Campus Ambassador selection, 11–14 December 2026. The sash still feels new; the certificate is signed by the Rector.",
                "Terpilih lewat Pemilihan Duta Kampus Universitas Tadulako 11–14 Desember 2026. Selempangnya masih terasa baru, piagamnya ditandatangani Rektor."
              )}
            </p>
          </div>
        </RevealGroup>

        {/* Dinding bukti: tiga sertifikat lain, masuk swing bertahap,
            kulit SpotlightCard asli React Bits */}
        <RevealGroup preset="swing" className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {KARTU.map((k) => (
            <SpotlightCard key={k.title} theme="dark" spotlightColor="#2563eb" className="h-full rounded-3xl p-4">
            <article className="group">
              <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PRESTASI_IMG[k.img]}
                  alt={pick(`Certificate: ${k.title}`, `Sertifikat ${k.titleId}`)}
                  className="aspect-[1.414] w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute left-4 top-4 rounded-full bg-black/85 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                  {pick(k.tag, k.tagId)}
                </span>
              </div>
              {k.foto ? (
                <div className="mt-4 overflow-hidden rounded-2xl border border-neutral-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PRESTASI_IMG[k.foto]}
                    alt={pick(`Closing photo: ${k.title}`, `Foto penutupan ${k.titleId}`)}
                    className="aspect-[2/1] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
              ) : null}
              <div className="mt-4 h-[3px] w-10 bg-[#2563eb] transition-all duration-500 group-hover:w-full" />
              <h3 className="mt-3 text-xl font-extrabold tracking-tight">{pick(k.title, k.titleId)}</h3>
              <p className="mt-1 text-sm leading-relaxed text-neutral-400">{pick(k.desc, k.descId)}</p>
            </article>
            </SpotlightCard>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
