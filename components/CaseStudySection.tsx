"use client";
import { useRef, useEffect, useState } from "react";
import {
  motion, useReducedMotion, useScroll, useTransform,
  type MotionValue,
} from "framer-motion";
import { stories, type Story } from "@/components/case-study-data";

/* Case study kandidat 3 Animated Edges pilihan user (2 Jan 2027),
   pola 1 reel @kopp: tepi antar-bab pixelated tumbuh tile demi tile
   saat scroll. Tipografi sama halaman utama: Inter untuk judul, isi,
   label, angka; Georgia italic hanya lede (aksen hero/footer).
   Hero tidak disentuh. */

const SHADES = ["#2563eb", "#3b82f6", "#60a5fa", "#93c5fd", "#bfdbfe"];
const HERO_SERIF = "Georgia, 'Times New Roman', Times, serif";
const body = "font-sans text-base leading-[1.75] text-neutral-700";
const kicker = "text-sm font-bold uppercase tracking-[0.22em] text-[#2563eb]";
const strong = "font-sans text-sm font-bold uppercase tracking-[0.14em] text-neutral-950";

function img(s: Story, i: number) { return s.chapters[i].img ?? s.heroImg; }
function alt(s: Story, i: number) { return s.chapters[i].imgAlt ?? s.heroAlt; }

function Head({ s }: { s: Story }) {
  return (
    <header className="mx-auto max-w-6xl px-5 pt-14 sm:px-6">
      <div className="grid" style={{ gridTemplateColumns: "repeat(48,1fr)" }} aria-hidden>
        {Array.from({ length: 48 }).map((_, i) => (
          <span key={i} className="aspect-square"
            style={{ background: SHADES[(i * 7) % 5], opacity: 0.35 + ((i * 13) % 10) / 15 }} />
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-neutral-950 py-3">
        <p className={kicker}>{s.kicker}</p>
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-500">
          Oleh Dareean · {s.role} · {s.year}
        </p>
      </div>
      <h2 className="mt-3 max-w-4xl font-sans text-4xl font-extrabold leading-[1.02] tracking-tight text-black md:text-6xl">
        {s.title}
      </h2>
      <p style={{ fontFamily: HERO_SERIF }}
        className="mt-5 max-w-3xl text-xl font-normal italic leading-snug text-neutral-800 md:text-2xl">
        {s.lede}
      </p>
      <dl className="mt-8 grid grid-cols-2 border-2 border-neutral-950 shadow-[6px_6px_0_#0a0a0a] sm:grid-cols-4">
        {s.stats.map((st, i) => (
          <div key={st.label} className={`bg-sky-50 px-4 py-3 ${i ? "border-l border-neutral-300" : ""}`}>
            <dd className="font-sans text-3xl font-extrabold tracking-tight text-black">{st.n}</dd>
            <dt className="text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-500">{st.label}</dt>
          </div>
        ))}
      </dl>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <p className={body}>
          <strong className={strong}>Awal masalahnya. </strong>{s.problem}
        </p>
        <p className={body}>
          <strong className={strong}>Bagianku. </strong>{s.myPart.join(". ")}.
        </p>
      </div>
    </header>
  );
}

function Outcome({ s }: { s: Story }) {
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-16 pt-4 sm:px-6">
      <div className="border-2 border-neutral-950 bg-neutral-950 p-6 text-white shadow-[6px_6px_0_#2563eb] sm:p-8">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-sky-300">
          Hasil akhirnya · {s.status}
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {s.outcome.map((o) => (
            <li key={o} className="flex gap-3 font-sans text-base leading-relaxed md:text-lg">
              <span className="mt-2 h-3 w-3 shrink-0 bg-sky-400" aria-hidden />{o}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        {s.links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 border-2 border-neutral-950 bg-white px-4 text-sm font-bold text-neutral-950 shadow-[4px_4px_0_#2563eb] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-4 focus-visible:outline-blue-600">
            Baca buktinya: {l.label} <span aria-hidden>↗</span>
          </a>
        ))}
      </div>
    </footer>
  );
}

function ChapterText({ s, i }: { s: Story; i: number }) {
  const c = s.chapters[i];
  return (
    <div>
      <p className={kicker}>Bab {String(i + 1).padStart(2, "0")} · {c.when}</p>
      <h3 className="mt-3 font-sans text-3xl font-extrabold leading-tight tracking-tight text-black md:text-4xl">
        {c.title}
      </h3>
      <p className={`mt-4 max-w-[58ch] ${body}`}>{c.body}</p>
    </div>
  );
}

function EdgeTile({ p, order, tall }: { p: MotionValue<number>; order: number; tall: number }) {
  const scaleY = useTransform(p, [order, order + 0.25], [0, 1]);
  return (
    <motion.span aria-hidden className="block w-full origin-bottom"
      style={{ scaleY, height: tall, background: SHADES[Math.floor(order * 40) % 5] }} />
  );
}
function PixelEdge({ flip = false }: { flip?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const reduce = mounted && reduceMotion;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 45%"] });
  const N = 36;
  return (
    <div ref={ref} aria-hidden className={`flex items-end ${flip ? "rotate-180" : ""}`}>
      {Array.from({ length: N }).map((_, t) => {
        const tall = 14 + ((t * 29) % 5) * 14;
        const order = (t / N) * 0.7;
        return (
          <span key={t} className="flex-1">
            {reduce
              ? <span className="block w-full" style={{ height: tall, background: SHADES[t % 5] }} />
              : <EdgeTile p={scrollYProgress} order={order} tall={tall} />}
          </span>
        );
      })}
    </div>
  );
}

function EdgesStory({ s }: { s: Story }) {
  return (
    <article className="bg-[#fbfaf7]" data-animated-edges-aligned-type>
      <Head s={s} />
      {s.chapters.map((c, i) => (
        <div key={c.title}>
          <PixelEdge />
          <section className={`py-12 ${i % 2 ? "bg-sky-50" : "bg-white"}`}>
            <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <ChapterText s={s} i={i} />
                <p className={`mt-4 max-w-[58ch] ${body}`}>
                  <strong className={strong}>Kenapa bab ini penting. </strong>
                  {i === 0 ? s.problem : s.outcome[Math.min(i - 1, s.outcome.length - 1)]}
                </p>
              </div>
              <figure className={i % 2 ? "lg:order-1" : ""}>
                <img src={img(s, i)} alt={alt(s, i)}
                  className="h-[300px] w-full border-2 border-neutral-950 object-cover shadow-[8px_8px_0_#0a0a0a] sm:h-[360px]" />
                <figcaption className="mt-2 font-sans text-sm leading-relaxed text-neutral-600">
                  {c.title} — {c.when}. Foto dokumentasi asli.
                </figcaption>
              </figure>
            </div>
          </section>
          <PixelEdge flip />
        </div>
      ))}
      <Outcome s={s} />
    </article>
  );
}

export default function CaseStudySection() {
  return (
    <section id="case-study" aria-label="Case study I-FEST dan BanuaManu">
      {stories.map((s) => <EdgesStory key={s.id} s={s} />)}
    </section>
  );
}
