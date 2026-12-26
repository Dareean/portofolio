"use client";

import { useEffect, useRef, useState } from "react";
import "./leeward-hero.css";
import { logoImg } from "./images";


type CheckerCell = { el: HTMLElement; t: number; last: number };

function buildChecker(el: HTMLElement, cols: number, rows: number): CheckerCell[] {
  el.style.gridTemplateColumns = `repeat(${cols},1fr)`;
  el.style.gridTemplateRows = `repeat(${rows},1fr)`;
  el.innerHTML = "";
  const cells: CheckerCell[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const i = document.createElement("i");
      const checker = (r + c) % 2;
      // Gelombang diagonal halus dari bawah, paritas papan catur kecil,
      // jitter hash deterministik supaya tidak terasa mekanis.
      const fromBottom = (rows - 1 - r) / Math.max(1, rows - 1);
      const diagonal = (c / Math.max(1, cols - 1) - 0.5) * 0.1;
      const jitter = (((c * 73 + r * 149) % 17) / 17 - 0.5) * 0.05;
      const t = 0.04 + fromBottom * 0.66 + checker * 0.07 + diagonal + jitter;
      el.appendChild(i);
      cells.push({ el: i, t, last: -1 });
    }
  return cells;
}

const smoothstep = (x: number) => {
  const v = Math.min(1, Math.max(0, x));
  return v * v * (3 - 2 * v);
};

function setChecker(cells: CheckerCell[], p: number) {
  for (const cell of cells) {
    // Jendela fade lebar + smoothstep: ubin larut, bukan lompat.
    const o = smoothstep((p - cell.t) / 0.22);
    if (Math.abs(o - cell.last) > 0.004) {
      cell.el.style.opacity = o.toFixed(3);
      cell.last = o;
    }
  }
}

export default function LeewardHero() {
  const [dark, setDark] = useState(false);
  const heroWrapRef = useRef<HTMLDivElement>(null);
  const heroInnerRef = useRef<HTMLDivElement>(null);
  const heroTilesRef = useRef<HTMLDivElement>(null);
  const heroCheckerRef = useRef<HTMLDivElement>(null);


  /* Reveal, marquee, hero dissolve, tahap ter-pin */
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal,.maskWrap").forEach((el) => io.observe(el));

    // Grid rapat: sel sekitar 44px, jauh lebih halus dari 12x8 lama.
    const buildCells = () =>
      heroCheckerRef.current
        ? buildChecker(
            heroCheckerRef.current,
            Math.max(10, Math.round(innerWidth / 44)),
            Math.max(14, Math.round(innerHeight / 44))
          )
        : [];
    let heroCells = buildCells();

    const collage = heroWrapRef.current?.querySelector<HTMLElement>(".heroCollage");

    const applyProgress = (p: number) => {
      const inner = heroInnerRef.current;
      const tiles = heroTilesRef.current;
      if (!inner || !tiles) return;
      const leave = smoothstep(p / 0.38);
      inner.style.transform = `translate3d(0,${(-leave * 96).toFixed(1)}px,0)`;
      inner.style.opacity = String(1 - leave);
      tiles.style.transform = `translate3d(0,${(-leave * 56).toFixed(1)}px,0)`;
      tiles.style.opacity = String(1 - leave);
      if (collage) {
        const zoom = 1.07 - smoothstep(p) * 0.07;
        collage.style.transform = `scale(${zoom.toFixed(4)}) translate3d(0,${(p * 26).toFixed(1)}px,0)`;
      }
      setChecker(heroCells, smoothstep((p - 0.3) / 0.64));
    };

    const targetProgress = () => {
      const wrap = heroWrapRef.current;
      if (!wrap) return 0;
      const total = Math.max(1, wrap.offsetHeight - innerHeight);
      return Math.min(1, Math.max(0, -wrap.getBoundingClientRect().top / total));
    };

    if (reduced) {
      setChecker(heroCells, 0);
      return () => io.disconnect();
    }

    // Progres teredam (lerp berbasis waktu) di atas Lenis yang sudah ada:
    // gerakan mengikuti scroll dengan redaman, tidak lompat mengikuti mentah.
    let current = targetProgress();
    let raf = 0;
    let lastTime = performance.now();
    applyProgress(current);
    const loop = (now: number) => {
      const dt = Math.min(64, now - lastTime);
      lastTime = now;
      const target = targetProgress();
      const k = 1 - Math.exp(-dt / 110);
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.0004) current = target;
      applyProgress(current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        heroCells = buildCells();
        current = targetProgress();
        applyProgress(current);
      }, 160);
    };
    addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      removeEventListener("resize", onResize);
    };
  }, []);

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = dark ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      setDark(!dark);
    };
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (!doc.startViewTransition || reduced) {
      apply();
      return;
    }
    root.style.setProperty("--tx", e.clientX + "px");
    root.style.setProperty("--ty", e.clientY + "px");
    doc.startViewTransition(apply);
  };

  return (
    <div className="lw">

      <nav className="nav">
        <span className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brandLogo" src={logoImg} alt="" />
          Dareean<i>.</i>
        </span>
        <a className="link" href="#about">Tentang</a>
        <a className="link" href="#work">Karya</a>
        <a className="link" href="#writing">Tulisan</a>
        <a className="link" href="#kontak">Kontak</a>
        <button type="button" onClick={toggleTheme}>
          {dark ? "Terang" : "Gelap"}
        </button>
      </nav>

      <div className="heroWrap" ref={heroWrapRef}>
        <header className="hero">
          <div className="heroCollage" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/medicflow-showcase2.png" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/sorot-dummy_showcase.png" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/dreampos_showcase.jpeg" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/batik_web.jpeg" alt="" />
          </div>
          <div className="shade" />
          <div className="checker" ref={heroCheckerRef} aria-hidden="true" />
          <div className="inner" ref={heroInnerRef}>
            <div className="meta">
              <span>Full-stack developer &amp; builder</span>
              <span>Full-stack web &amp; dashboard data</span>
            </div>
            <h1>
              Dareean
              <span className="thin">
                Mardin<span className="dot">.</span>
              </span>
            </h1>
            <p className="sub">
              From pixel to people. Saya membangun sistem full-stack, alat geospasial dan IoT,
              serta memimpin komunitas teknologi — dari platform klinis sampai festival kampus.
            </p>
            <div className="cta">
              <a className="btn egg" href="#work">Lihat karya</a>
              <a className="btn ghost" href="#kontak">Hubungi saya</a>
            </div>
          </div>
          <div className="tiles" ref={heroTilesRef} aria-label="Bukti singkat">
            <div className="tile paper"><span className="num">12+</span><span className="lab">proyek dibangun</span></div>
            <div className="tile clear" />
            <div className="tile warm"><span className="num">3</span><span className="lab">pilar: sistem, geospasial, komunitas</span></div>
            <div className="tile glass"><span className="num">Web</span><span className="lab">Next.js · Laravel · TypeScript</span></div>
            <div className="tile clear" />
            <div className="tile ink"><span className="num">IoT</span><span className="lab">sensor &amp; telemetri</span></div>
            <div className="tile clear" />
            <div className="tile egg"><span className="num">Blog</span><span className="lab">tulisan &amp; cerita proses</span></div>
            <div className="tile glass"><span className="num">Tim</span><span className="lab">mentor &amp; pemimpin komunitas</span></div>
            <div className="tile clear" />
          </div>
        </header>
      </div>

    </div>
  );
}
