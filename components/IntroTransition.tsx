"use client";

// Loading P1 "Kubus Terakit" — pilihan user 31 Des 2026.
// Layar putih, wireframe kubus isometrik menggambar dirinya (satu sisi
// biru #2563eb), tiga titik jatuh ke posisi titik logo, logo kubus tiga
// titik apa adanya muncul di dalam kubus, nama naik bermasker, lalu
// rangka kubus membesar jadi bingkai layar membuka hero putih.
// Sekali per sesi (sessionStorage), reduced-motion langsung hero,
// hanya halaman utama. Event "dareean:intro-exit" dikirim saat rangka
// mulai membesar supaya hero memutar ulang SplitText tepat saat terungkap.

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

const BLUE = "#2563eb";
const INK = "#0a0a0a";
const SESSION_KEY = "dareean-loading-p1-sudah-tampil";
// Timeline kandidat 2,85 dtk dipadatkan ke ~2,2 dtk.
const SPEED = 1.3;
const DURATION = 2.9 / SPEED;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const eoc = (x: number) => 1 - Math.pow(1 - x, 3);
const eio = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eob = (x: number) => {
  const c = 1.70158;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
const lerp = (a: number, b: number, x: number) => a + (b - a) * x;

// Kubus isometrik 240x240: segi enam luar + titik pusat Y.
const PTS: [number, number][] = [
  [120, 8], [217, 64], [217, 176], [120, 232], [23, 176], [23, 64],
];
const EDGES: [number, number, number, number][] = [];
for (let i = 0; i < 6; i++) {
  const a = PTS[i];
  const b = PTS[(i + 1) % 6];
  EDGES.push([a[0], a[1], b[0], b[1]]);
}
EDGES.push([120, 8, 120, 120], [23, 176, 120, 120], [217, 176, 120, 120]);

const DOTS = [
  { left: "50%", top: "26%", color: INK },
  { left: "30%", top: "68%", color: INK },
  { left: "70%", top: "68%", color: BLUE },
] as const;

export default function IntroTransition() {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(true);
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) {
      setShow(false);
      return;
    }
    const finish = () => {
      document.body.style.overflow = "";
      setShow(false);
    };
    try {
      if (sessionStorage.getItem(SESSION_KEY)) {
        finish();
        return;
      }
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // sessionStorage tidak tersedia: tetap tampil sekali mount ini.
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const root = rootRef.current;
    if (!root) {
      finish();
      return;
    }
    document.body.style.overflow = "hidden";
    const edges = Array.from(root.querySelectorAll<SVGLineElement>("[data-edge]"));
    const lengths = edges.map((e) => e.getTotalLength());
    edges.forEach((e, i) => {
      e.style.strokeDasharray = `${lengths[i]}`;
      e.style.strokeDashoffset = `${lengths[i]}`;
    });
    const frame = root.querySelector<HTMLElement>("[data-frame]")!;
    const dots = Array.from(root.querySelectorAll<HTMLElement>("[data-dot]"));
    const logo = root.querySelector<HTMLElement>("[data-logo]")!;
    const nameWrap = root.querySelector<HTMLElement>("[data-namewrap]")!;
    const letters = Array.from(nameWrap.querySelectorAll<HTMLElement>("[data-l]"));
    const over = root.querySelector<HTMLElement>("[data-over]")!;

    let raf = 0;
    let exitSent = false;
    const start = performance.now();
    // Safety: loading tidak boleh menggantung lebih dari 3,5 detik.
    const safety = setTimeout(finish, 3500);

    const render = (raw: number) => {
      const t = raw * SPEED;
      const W = window.innerWidth;
      const H = window.innerHeight;
      edges.forEach((e, i) => {
        const p = eio(seg(t, 0.05 + i * 0.055, 0.75 + i * 0.055));
        e.style.strokeDashoffset = `${lengths[i] * (1 - p)}`;
      });
      const grow = eio(seg(t, 2.0, 2.65));
      const s = lerp(1, (Math.max(W, H) / 240) * 1.6, grow);
      frame.style.transform = `translate(-50%,-50%) scale(${s})`;
      frame.style.opacity = `${1 - seg(t, 2.45, 2.8)}`;
      dots.forEach((d, i) => {
        const p = eob(seg(t, 0.8 + i * 0.12, 1.25 + i * 0.12));
        d.style.transform = `translate(-50%,-50%) translateY(${(1 - p) * -46}px) scale(${Math.max(0, p)})`;
        d.style.opacity = `${clamp(p)}`;
      });
      const lp = eoc(seg(t, 1.15, 1.7));
      logo.style.opacity = `${lp * (1 - seg(t, 1.95, 2.3))}`;
      logo.style.transform = `translate(-50%,-50%) scale(${lerp(0.82, 1, lp)})`;
      nameWrap.style.opacity = `${eoc(seg(t, 1.3, 1.55)) * (1 - seg(t, 1.95, 2.25))}`;
      letters.forEach((el, i) => {
        const p = eoc(seg(t, 1.35 + i * 0.04, 1.35 + i * 0.04 + 0.55));
        el.style.transform = `translateY(${(1 - p) * 118}%) rotate(${(1 - p) * 5}deg)`;
      });
      over.style.opacity = `${1 - seg(t, 2.3, 2.85)}`;
      if (!exitSent && t >= 2.0) {
        exitSent = true;
        window.dispatchEvent(new Event("dareean:intro-exit"));
      }
    };

    const loop = () => {
      const raw = (performance.now() - start) / 1000;
      render(Math.min(raw, DURATION));
      if (raw < DURATION) {
        raf = requestAnimationFrame(loop);
      } else {
        clearTimeout(safety);
        finish();
      }
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!show || !isHome) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-p1-loading
      className="fixed inset-0 z-[9999] overflow-hidden"
      style={{ fontFamily: "var(--font-jakarta), Inter, Arial, sans-serif" }}
    >
      <div data-over className="absolute inset-0 bg-white">
        <div
          data-frame
          className="absolute will-change-transform"
          style={{ left: "50%", top: "46%", width: 240, height: 240, transform: "translate(-50%,-50%)" }}
        >
          <svg viewBox="0 0 240 240" className="absolute inset-0 h-full w-full" style={{ overflow: "visible" }}>
            {EDGES.map((e, i) => {
              const len = Math.hypot(e[2] - e[0], e[3] - e[1]);
              return (
                <line
                  key={i}
                  data-edge
                  x1={e[0]} y1={e[1]} x2={e[2]} y2={e[3]}
                  stroke={i === 0 ? BLUE : INK}
                  strokeWidth={i === 0 ? 2.6 : 2}
                  strokeLinecap="round"
                  strokeDasharray={len}
                  strokeDashoffset={len}
                />
              );
            })}
          </svg>
          {DOTS.map((d, i) => (
            <span
              key={i}
              data-dot
              className="absolute rounded-full"
              style={{ left: d.left, top: d.top, width: 11, height: 11, background: d.color, opacity: 0 }}
            />
          ))}
          <Image
            data-logo
            src="/assets/logo_lambang_dareean.png"
            alt="Logo kubus Dareean"
            width={284}
            height={277}
            priority
            className="absolute object-contain"
            style={{ left: "50%", top: "50%", width: 148, height: 148, opacity: 0, transform: "translate(-50%,-50%)" }}
          />
        </div>
        <div
          data-namewrap
          className="absolute inset-x-0 flex flex-col items-center"
          style={{ top: "calc(46% + 158px)", gap: 12, opacity: 0 }}
        >
          <div className="flex overflow-hidden" style={{ color: INK, paddingLeft: "0.55em" }}>
            {"DAREEAN".split("").map((c, i) => (
              <span
                key={i}
                data-l
                className="inline-block will-change-transform"
                style={{ fontWeight: 800, fontSize: 14, letterSpacing: "0.55em", transform: "translateY(118%)" }}
              >
                {c}
              </span>
            ))}
          </div>
          <span style={{ fontSize: 11, letterSpacing: "0.34em", color: "#737373", fontWeight: 700, paddingLeft: "0.34em" }}>
            PORTFOLIO
          </span>
        </div>
      </div>
    </div>
  );
}
