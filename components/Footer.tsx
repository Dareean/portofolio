"use client";

/* Footer utama pilihan user (2 Jan 2027): kandidat 1D-N Pixel
   Dissolve. Strip langit ketebalan AWAL 48 kolom x 4 baris tetap;
   grid pixel biru 24x8 mengisi lalu larut bergelombang di badan
   footer, partikel kotak blocky beterbangan saat grid larut,
   awan pixel melayang, drift idle tile diperkuat. Prinsip motion
   dari reel @charles.unemployed (particles) + @kopp (pixel
   dissolve), kode sendiri. Logo kubus apa adanya. */
import { useMemo, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/i18n";

interface FooterProps {
  siteData?: {
    email?: string;
    github?: string;
    linkedin?: string;
    instagram?: string;
    footerNote?: string;
  };
}

const BLUES = ["#2563eb", "#3b82f6", "#60a5fa", "#93c5fd", "#bfdbfe", "#dbeafe"];
const PBLUES = ["#2563eb", "#3b82f6", "#60a5fa", "#93c5fd"];
const COLS = 48;
const ROWS = 4;

function tiles(n: number, seed = 7) {
  return Array.from({ length: n }, (_, i) => {
    const v = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
    const f = v - Math.floor(v);
    return { c: BLUES[Math.floor(f * BLUES.length)], o: 0.25 + f * 0.75 };
  });
}

function particles(n: number, seed: number) {
  return Array.from({ length: n }, (_, i) => {
    const v = Math.sin(i * 91.7 + seed * 57.3) * 24634.63;
    const f = v - Math.floor(v);
    const v2 = Math.sin(i * 47.9 + seed * 13.1) * 12543.21;
    const g = v2 - Math.floor(v2);
    return { f, g, size: 4 + Math.floor(f * 4) * 3, c: PBLUES[i % PBLUES.length] };
  });
}

/* Drift idle tile strip: y sampai -11, scale 1.3, opacity
   berayun 0.3x..1 — animasi terasa, ketebalan strip tidak diubah. */
function IdleTile({ color, op, col, row, reduce }: {
  color: string; op: number; col: number; row: number; reduce: boolean;
}) {
  return (
    <motion.span
      className="block aspect-square rounded-[2px]"
      style={{ background: color }}
      animate={reduce ? { opacity: op } : {
        opacity: [op * 0.3, Math.min(1, op * 1.15), op * 0.3],
        y: [0, -6 - (col % 5) * 1.4, 0],
        scale: [1, 1.3, 1],
      }}
      transition={{
        duration: 2.1 + (col % 7) * 0.22,
        repeat: Infinity,
        ease: "easeInOut",
        delay: (col % 12) * 0.11 + row * 0.16,
      }}
    />
  );
}

function Cloud({ reduce }: { reduce: boolean }) {
  const clouds = useMemo(() => tiles(30, 41), []);
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute right-[4%] top-14 hidden grid-cols-6 gap-[3px] md:grid"
      animate={reduce ? {} : { x: [0, -72, 0], y: [0, 18, -6, 0], rotate: [0, -2.5, 1.5, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      {clouds.map((tile, i) => (
        <motion.span
          key={i}
          className="h-3.5 w-3.5 rounded-[3px]"
          style={{ background: tile.c }}
          animate={reduce ? { opacity: tile.o * 0.65 } : {
            opacity: [tile.o * 0.35, tile.o, tile.o * 0.35],
            scale: [1, 1.35, 1],
          }}
          transition={{
            duration: 1.9 + (i % 5) * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: (i % 6) * 0.14,
          }}
        />
      ))}
    </motion.div>
  );
}

export default function Footer({ siteData }: FooterProps) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const reduce = mounted && reduceMotion;
  const { pick } = useLang();
  const year = new Date().getFullYear();

  const email = siteData?.email || "dmardin@gmail.com";
  const github = siteData?.github || "https://github.com/Dareean";
  const linkedin = siteData?.linkedin || "https://www.linkedin.com/in/dareean-ahmad-raffi-mardin-72247a229/";
  const instagram = siteData?.instagram || "https://www.instagram.com/darenrafi/";
  const footerNote = pick(
    "Built slowly from Central Sulawesi. If a piece of work here feels close to a problem you have, we can start with a conversation.",
    siteData?.footerNote || "Dibangun pelan-pelan dari Sulawesi Tengah. Kalau ada karya yang terasa dekat dengan masalahmu, kita bisa mulai dari obrolan."
  );

  const strip = useMemo(() => tiles(ROWS * COLS, 127), []);
  const grid = useMemo(() => tiles(24 * 8, 127), []);
  const ps = useMemo(() => particles(42, 19), []);

  const groups: [string, [string, string][]][] = [
    [pick("Navigation", "Navigasi"), [["/#experience", "Experience"], ["/#work", "Work"], ["/case-study", "Case studies"], ["/#prestasi", "Achievements"], ["#kontak", pick("Contact", "Kontak")]]],
    [pick("Social", "Sosial"), [[github, "GitHub"], [linkedin, "LinkedIn"], [instagram, "Instagram"]]],
  ];

  return (
    <footer id="kontak" className="relative overflow-hidden bg-white">
      {/* Strip langit ketebalan awal 48x4, drift idle diperkuat */}
      <div aria-hidden className="grid w-full" style={{ gridTemplateColumns: `repeat(${COLS},1fr)` }}>
        {strip.map((tile, i) => {
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          return (
            <IdleTile
              key={i}
              color={tile.c}
              op={tile.o * (1 - row / ROWS)}
              col={col}
              row={row}
              reduce={!!reduce}
            />
          );
        })}
      </div>

      {/* Grid pixel dissolve 24x8 mengisi lalu larut bergelombang */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-10 grid opacity-70"
        style={{ gridTemplateColumns: "repeat(24,1fr)" }}
      >
        {grid.map((tile, i) => {
          const col = i % 24;
          const row = Math.floor(i / 24);
          return (
            <motion.span
              key={i}
              className="aspect-square rounded-[2px]"
              style={{ background: tile.c }}
              animate={reduce ? { opacity: tile.o * 0.25 } : {
                opacity: [0, tile.o * 0.85, tile.o * 0.85, 0],
                scale: [0.3, 1, 1, 0.3],
              }}
              transition={{
                duration: 4.2,
                times: [0, 0.35, 0.65, 1],
                repeat: Infinity,
                ease: "easeInOut",
                delay: (col / 24) * 1.5 + row * 0.12,
              }}
            />
          );
        })}
      </div>

      {/* Particles kotak blocky beterbangan saat grid larut */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {ps.map((pt, i) => (
          <motion.span
            key={i}
            className="absolute rounded-[2px]"
            style={{
              left: `${pt.f * 100}%`,
              top: `${18 + pt.g * 55}%`,
              width: pt.size,
              height: pt.size,
              background: pt.c,
            }}
            animate={reduce ? { opacity: 0.35 } : {
              y: [0, -70 - pt.g * 90],
              x: [0, (pt.f - 0.5) * 130],
              rotate: [0, pt.g > 0.5 ? 220 : -220],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2.8 + pt.g * 1.8,
              repeat: Infinity,
              ease: "easeOut",
              delay: pt.f * 3.4,
            }}
          />
        ))}
      </div>

      <Cloud reduce={!!reduce} />

      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-12 sm:px-6">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <span className="flex h-11 w-11 items-center justify-center">
                <img src="/assets/logo_lambang_dareean.png" alt="Dareean" className="h-9 w-9 object-contain" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-black">Dareean</span>
            </div>
            <p className="mt-4 font-serif text-xl italic leading-snug text-neutral-800">
              Bringing stories to life one single pixel at a time.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">{footerNote}</p>
            <a
              href={`mailto:${email}`}
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-black px-5 text-sm font-bold text-white transition-colors hover:bg-[#2563eb]"
            >
              {pick("Send email", "Kirim email")}
              <span aria-hidden className="h-2.5 w-2.5 rounded-[2px] bg-[#60a5fa]" />
            </a>
          </div>

          <div className="flex gap-12 sm:gap-16">
            {groups.map(([group, links]) => (
              <div key={group}>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#2563eb]">{group}</h4>
                <ul className="mt-4 space-y-3">
                  {links.map(([href, label]) => (
                    <li key={label}>
                      <a
                        href={href}
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group inline-flex min-h-[28px] items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-black"
                      >
                        <span aria-hidden className="h-2 w-2 rounded-[2px] bg-[#2563eb] opacity-0 transition-opacity group-hover:opacity-100" />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-neutral-500">
            © {year} Dareean. {pick("All rights reserved.", "Hak cipta dilindungi.")}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-600 transition-colors hover:text-black"
          >
            ↑ {pick("Back to top", "Kembali ke atas")}
          </button>
        </div>
      </div>
    </footer>
  );
}
