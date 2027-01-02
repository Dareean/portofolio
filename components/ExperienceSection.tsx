"use client";
/* Experience sebelum Work — gabungan Panggung Langit + Panggung
   Indeks, pilihan user 2 Jan 2027 malam ("2 dan 4 sama sama keren",
   lalu "push"). Panel lengket gradasi langit bahasa hero berisi
   indeks semua entri tergrup tiga jalur (organisasi, startup,
   lomba/riset/pengakuan); kepala panel angka + nama jalur berganti
   mengikuti scroll, entri yang sedang dibaca menyala putih, klik
   indeks lompat ke entri. Di HP panel jadi bar langit lengket.
   Tanpa card kotak, gambar seragam 4:3, RINOYA tidak tampil.
   Hero tidak disentuh; sticky hidup karena homepage memakai
   overflow-x:clip. */
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { LANES, ENTRIES, byLane, type Entry, type LaneId } from "@/components/experience-data";

const LANE_BLUE: Record<LaneId, string> = { org: "#1d4ed8", build: "#2563eb", recog: "#3b82f6" };

function useActiveLane() {
  const [active, setActive] = useState<LaneId>("org");
  const refs = useRef<Record<string, HTMLElement | null>>({});
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((en) => { if (en.isIntersecting) setActive(en.target.id.split("-").pop() as LaneId); }),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    Object.values(refs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return { active, refs };
}
function Links({ e }: { e: Entry }) {
  if (!e.links) return null;
  return (
    <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold">
      {e.links.map((l) => (
        <a key={l.href + l.label} href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="text-[#2563eb] underline-offset-4 outline-none hover:underline focus-visible:underline">
          {l.label}{l.href.startsWith("http") ? " ↗" : " →"}
        </a>
      ))}
    </p>
  );
}
const isLogo = (e: Entry) => e.org === "Saudagro Palu";
function Thumb({ e }: { e: Entry }) {
  if (!e.img) return null;
  return (
    <span className={`block aspect-[4/3] w-full max-w-[280px] overflow-hidden rounded-[6px] sm:justify-self-end ${isLogo(e) ? "bg-neutral-50 p-6" : "bg-neutral-100"}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={e.img} alt={e.alt ?? ""} loading="lazy" decoding="async"
        className={`h-full w-full ${isLogo(e) ? "object-contain" : "object-cover"}`} />
    </span>
  );
}
function EntryBody({ e }: { e: Entry }) {
  const { pick } = useLang();
  return (
    <div>
      <p className="text-xs font-extrabold uppercase tracking-[0.16em]" style={{ color: LANE_BLUE[e.lane] }}>{pick(e.when, e.whenId)}</p>
      <h3 className="mt-1.5 text-2xl font-extrabold leading-tight tracking-tight text-neutral-900">{pick(e.role, e.roleId)}</h3>
      <p className="mt-0.5 text-[15px] font-bold text-neutral-400">{e.org}</p>
      <p className="mt-2 max-w-xl text-[15px] font-medium leading-relaxed text-neutral-600">{pick(e.note, e.noteId)}</p>
      <Links e={e} />
    </div>
  );
}

function EntryList({ refs, onEntry }: {
  refs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  onEntry: (e: Entry) => void;
}) {
  const reduce = useReducedMotion();
  const entryRefs = useRef<Record<string, HTMLElement | null>>({});
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((en) => {
        if (en.isIntersecting) {
          const found = ENTRIES.find((x) => `${x.role}|${x.org}` === en.target.id.replace("experience-e-", "").replaceAll("_", " "));
          if (found) onEntry(found);
        }
      }), { rootMargin: "-40% 0px -50% 0px" });
    Object.values(entryRefs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, [onEntry]);
  return (
    <div>
      {LANES.map((l) => (
        <section key={l.id} id={`experience-${l.id}`} ref={(el) => { refs.current[l.id] = el; }} className="scroll-mt-28">
          {byLane(l.id).map((e, i) => (
            <motion.article key={e.role + e.org}
              id={`experience-e-${`${e.role}|${e.org}`.replaceAll(" ", "_")}`}
              ref={(el) => { entryRefs.current[e.role + e.org] = el; }}
              initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.45 }}
              className={`grid scroll-mt-28 gap-5 py-8 ${e.img ? "sm:grid-cols-[1fr_220px] sm:gap-8" : ""} ${i === 0 ? "" : "border-t border-neutral-200"}`}>
              <EntryBody e={e} />
              <Thumb e={e} />
            </motion.article>
          ))}
        </section>
      ))}
    </div>
  );
}
function Head() {
  const { pick } = useLang();
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#2563eb]">{pick("Experience", "Pengalaman")}</p>
      <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-black md:text-6xl">
        {pick("Three lanes, ", "Tiga jalur, ")}<span className="text-[#2563eb]">{pick("one story", "satu cerita")}</span>
      </h2>
      <p className="mt-4 max-w-xl text-[15px] font-medium leading-relaxed text-neutral-600">
        {pick("Organisation, startup, competitions — read the map first, then whichever lane you came for. Certificates live below in Achievements.",
              "Organisasi, startup, lomba — baca petanya dulu, lalu jalur yang kamu cari. Sertifikatnya ada di bawah, di Achievements.")}
      </p>
    </div>
  );
}

function SkyIndex() {
  const { pick } = useLang(); const reduce = useReducedMotion();
  const { active, refs } = useActiveLane();
  const [entry, setEntry] = useState<Entry>(ENTRIES[0]);
  const lane = LANES.find((l) => l.id === active)!;
  const indexRef = useRef<HTMLDivElement | null>(null);
  /* Indeks di dalam panel ikut bergeser supaya entri aktif terlihat. */
  useEffect(() => {
    const box = indexRef.current;
    if (!box) return;
    const el = box.querySelector<HTMLElement>('[data-active-entry="true"]');
    if (!el) return;
    const top = el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2;
    box.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
  }, [entry, reduce]);
  return (
    <div className="mt-12 grid gap-8 md:grid-cols-[340px_1fr] md:gap-12">
      <div className="sticky top-0 z-10 -mx-5 overflow-hidden px-5 py-4 text-white sm:-mx-6 sm:px-6 md:top-6 md:mx-0 md:flex md:h-[calc(100dvh-3rem)] md:flex-col md:rounded-[8px] md:p-7"
        style={{ background: "linear-gradient(180deg,#1e40af 0%,#2563eb 45%,#60a5fa 100%)" }}>
        <span aria-hidden className="pointer-events-none absolute inset-0 opacity-25"
          style={{ backgroundImage: "linear-gradient(to right, rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.35) 1px, transparent 1px)", backgroundSize: "26px 26px" }} />
        <div className="relative flex items-baseline gap-4">
          <AnimatePresence mode="wait">
            <motion.span key={active} initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? undefined : { opacity: 0, scale: 1.06 }} transition={{ duration: 0.3 }}
              className="block text-5xl font-extrabold leading-none tracking-tight text-white md:text-7xl">
              {lane.no}
            </motion.span>
          </AnimatePresence>
          <div className="min-w-0">
            <h3 className="truncate text-xl font-extrabold leading-tight tracking-tight md:whitespace-normal md:text-2xl">{pick(lane.name, lane.nameId)}</h3>
            <p className="truncate text-sm font-bold text-blue-100 md:hidden">{pick(entry.role, entry.roleId)}</p>
            <p className="mt-1 hidden font-serif text-[15px] italic text-blue-100 md:block">{pick(lane.desc, lane.descId)}</p>
          </div>
        </div>
        <div ref={indexRef} className="relative mt-6 hidden min-h-0 flex-1 overflow-y-auto pr-1 md:block [scrollbar-width:thin]">
          <nav aria-label={pick("Experience index", "Indeks pengalaman")}>
            {LANES.map((l) => (
              <div key={l.id} className="mb-5">
                <a href={`#experience-${l.id}`} className="flex min-h-[36px] items-center gap-2.5 rounded-[6px] px-2 outline-none focus-visible:ring-2 focus-visible:ring-white">
                  <span className="block h-3 w-3 shrink-0 rounded-[3px] bg-white" style={{ opacity: active === l.id ? 1 : 0.35, transform: active === l.id ? "scale(1.25) rotate(-6deg)" : undefined }} aria-hidden />
                  <span className={`text-[13px] font-extrabold uppercase tracking-[0.14em] ${active === l.id ? "text-white" : "text-blue-100/60"}`}>{l.no} · {pick(l.name, l.nameId)}</span>
                  <span className="ml-auto text-xs font-bold text-blue-100/50">{byLane(l.id).length}</span>
                </a>
                <ul className="ml-[11px] mt-1 space-y-0.5 border-l-2 border-white/25 pl-3">
                  {byLane(l.id).map((e) => {
                    const on = entry.role === e.role && entry.org === e.org;
                    return (
                      <li key={e.role + e.org}>
                        <a href={`#experience-e-${`${e.role}|${e.org}`.replaceAll(" ", "_")}`}
                          onClick={() => setEntry(e)}
                          data-active-entry={on ? "true" : undefined}
                          aria-current={on ? "true" : undefined}
                          className={`block rounded-[5px] px-2.5 py-1.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-white ${on ? "bg-white font-extrabold text-[#1d4ed8] shadow-[3px_3px_0_rgba(30,64,175,0.45)]" : "font-medium text-blue-50/85 hover:bg-white/15 hover:text-white"}`}>
                          {pick(e.role, e.roleId)}
                          <span className={`block text-xs font-bold ${on ? "text-[#2563eb]/70" : "text-blue-100/50"}`}>{e.org}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="relative mt-4 hidden shrink-0 border-t border-white/25 pt-4 font-serif text-base italic text-white md:block">
          “Bringing stories to life one single pixel at a time.”
        </p>
      </div>
      <EntryList refs={refs} onEntry={setEntry} />
    </div>
  );
}

export default function ExperienceSection() {
  const { pick } = useLang();
  return (
    <section data-experience-langit-indeks className="bg-white px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Head />
        <SkyIndex />
        <div className="mt-16 border-t-2 border-dashed border-neutral-300 pt-6 text-sm font-bold uppercase tracking-[0.22em] text-neutral-400">
          ↓ {pick("Then: My Work", "Lalu: Karya Saya")}
        </div>
      </div>
    </section>
  );
}
