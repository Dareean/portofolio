"use client";

import { useEffect, useRef, useState } from "react";
import "./leeward-hero.css";
import { logoImg } from "./images";


function buildChecker(el: HTMLElement, cols: number, rows: number) {
  el.style.gridTemplateColumns = `repeat(${cols},1fr)`;
  el.style.gridTemplateRows = `repeat(${rows},1fr)`;
  el.innerHTML = "";
  const cells: HTMLElement[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const i = document.createElement("i");
      const checker = (r + c) % 2;
      const fromBottom = (rows - 1 - r) / Math.max(1, rows - 1);
      i.dataset.t = String(0.08 + fromBottom * 0.62 + checker * 0.14 + ((c * 7 + r * 13) % 5) * 0.018);
      el.appendChild(i);
      cells.push(i);
    }
  return cells;
}

function setChecker(cells: HTMLElement[], p: number) {
  cells.forEach((i) => {
    const t = parseFloat(i.dataset.t || "0");
    i.style.opacity = String(Math.min(1, Math.max(0, (p - t) / 0.14)));
  });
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

    const heroCells = heroCheckerRef.current
      ? buildChecker(heroCheckerRef.current, innerWidth < 760 ? 6 : 12, innerWidth < 760 ? 10 : 8)
      : [];

    const heroScroll = () => {
      const wrap = heroWrapRef.current;
      const inner = heroInnerRef.current;
      const tiles = heroTilesRef.current;
      if (!wrap || !inner || !tiles) return;
      if (reduced) {
        setChecker(heroCells, 0);
        return;
      }
      const total = wrap.offsetHeight - innerHeight;
      const p = Math.min(1, Math.max(0, -wrap.getBoundingClientRect().top / total));
      const leave = Math.min(1, p / 0.42);
      inner.style.transform = `translateY(${-leave * 110}px)`;
      inner.style.opacity = String(1 - leave);
      tiles.style.transform = `translateY(${-leave * 70}px)`;
      tiles.style.opacity = String(1 - leave);
      setChecker(heroCells, Math.min(1, Math.max(0, (p - 0.45) / 0.5)));
    };


    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        heroScroll();
        ticking = false;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    heroScroll();
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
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
          Dareean Mardin<i>.</i>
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
