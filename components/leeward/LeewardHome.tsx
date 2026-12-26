"use client";

import { useEffect, useRef, useState } from "react";
import "./leeward.css";
import { demoImg, dashboardImg, kandangImg, timImg } from "./images";

const STAGES = [
  ["Amati", "Turun langsung, lihat masalahnya, catat yang terjadi sebelum menulis kode."],
  ["Rancang", "Susun alur paling sederhana untuk pemula, dengan bahasa yang dipahami pemakainya."],
  ["Bangun", "Wujudkan produknya: web, dashboard, dan alat yang terhubung."],
  ["Rawat", "Pantau pemakaian nyata, dengarkan keluhannya, perbaiki yang paling terasa."],
] as const;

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

export default function LeewardHome() {
  const [dark, setDark] = useState(false);
  const [stage, setStage] = useState(0);
  const [stageSwap, setStageSwap] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loaderPlay, setLoaderPlay] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const loaderTilesRef = useRef<HTMLDivElement>(null);
  const loaderBarRef = useRef<HTMLElement>(null);
  const heroWrapRef = useRef<HTMLDivElement>(null);
  const heroInnerRef = useRef<HTMLDivElement>(null);
  const heroTilesRef = useRef<HTMLDivElement>(null);
  const heroCheckerRef = useRef<HTMLDivElement>(null);
  const stageWrapRef = useRef<HTMLElement>(null);
  const stageCheckerRef = useRef<HTMLDivElement>(null);
  const stageProgressRef = useRef<HTMLElement>(null);
  const stageRef = useRef(0);

  /* Loading animation: nama naik masker, garis progres, kotak membuka (~1,45 dtk) */
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setLoading(false);
      return;
    }
    const tilesEl = loaderTilesRef.current;
    const bar = loaderBarRef.current;
    if (!tilesEl || !bar) {
      setLoading(false);
      return;
    }
    const cols = innerWidth < 760 ? 6 : 12;
    const rows = innerWidth < 760 ? 10 : 8;
    tilesEl.style.gridTemplateColumns = `repeat(${cols},1fr)`;
    tilesEl.style.gridTemplateRows = `repeat(${rows},1fr)`;
    const cells: HTMLElement[] = [];
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const i = document.createElement("i");
        i.dataset.t = String(((r + c) % 2) * 0.45 + ((c * 7 + r * 13) % 5) * 0.07 + (r / rows) * 0.2);
        tilesEl.appendChild(i);
        cells.push(i);
      }
    const raf0 = requestAnimationFrame(() => setLoaderPlay(true));
    const start = performance.now();
    const TOTAL = 1450;
    let raf = 0;
    const frame = (now: number) => {
      const p = Math.min(1, (now - start) / TOTAL);
      bar.style.width = Math.min(1, p / 0.62) * 100 + "%";
      if (p > 0.52) setLoaderDone(true);
      const reveal = Math.min(1, Math.max(0, (p - 0.55) / 0.45));
      cells.forEach((i) => {
        const t = parseFloat(i.dataset.t || "0");
        i.style.opacity = String(1 - Math.min(1, Math.max(0, (reveal - t) / 0.22)));
      });
      if (p < 1) raf = requestAnimationFrame(frame);
      else setLoading(false);
    };
    raf = requestAnimationFrame(frame);
    const safety = setTimeout(() => setLoading(false), 2200);
    return () => {
      cancelAnimationFrame(raf0);
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
  }, []);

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
    const stageCells = stageCheckerRef.current
      ? buildChecker(stageCheckerRef.current, innerWidth < 760 ? 6 : 12, innerWidth < 760 ? 10 : 7)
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
      setChecker(heroCells, Math.min(1, Math.max(0, (p - 0.34) / 0.62)));
    };

    const stageScroll = () => {
      const wrap = stageWrapRef.current;
      const progress = stageProgressRef.current;
      if (!wrap || !progress) return;
      const total = wrap.offsetHeight - innerHeight;
      const p = Math.min(1, Math.max(0, -wrap.getBoundingClientRect().top / total));
      progress.style.width = p * 100 + "%";
      const idx = Math.min(3, Math.floor(p * 4));
      const local = p * 4 - idx;
      const edge = reduced ? 0 : Math.max(0, (local - 0.82) / 0.18) * 0.85;
      setChecker(stageCells, idx === 3 ? 0 : edge);
      if (idx !== stageRef.current) {
        stageRef.current = idx;
        setStageSwap(true);
        setTimeout(
          () => {
            setStage(idx);
            setStageSwap(false);
          },
          reduced ? 0 : 180
        );
      }
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        heroScroll();
        stageScroll();
        ticking = false;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    heroScroll();
    stageScroll();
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
    <>
      {loading && (
        <div
          className={`loader${loaderPlay ? " play" : ""}${loaderDone ? " done" : ""}`}
          aria-hidden="true"
        >
          <div className="loaderTiles" ref={loaderTilesRef} />
          <div className="loaderInner">
            <div className="loaderName">
              <span className="mask">
                <span>Dareean</span>
              </span>
              <span className="mask">
                <span>
                  Mardin<span className="dot">.</span>
                </span>
              </span>
            </div>
            <p className="loaderMeta">Full-stack web · Dashboard data</p>
          </div>
          <div className="loaderProgress">
            <i ref={loaderBarRef} />
          </div>
        </div>
      )}

      <nav className="nav">
        <span className="brand">
          Dareean Mardin<i>.</i>
        </span>
        <a className="link" href="#cara">Cara kerja</a>
        <a className="link" href="#karya">Karya</a>
        <a className="link" href="#tim">Tim</a>
        <a className="link" href="#kontak">Kontak</a>
        <button type="button" onClick={toggleTheme}>
          {dark ? "Terang" : "Gelap"}
        </button>
      </nav>

      <div className="heroWrap" ref={heroWrapRef}>
        <header className="hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bg" src={demoImg} alt="Peternak melihat unit kandang pintar BanuaManu saat demonstrasi malam" />
          <div className="shade" />
          <div className="checker" ref={heroCheckerRef} aria-hidden="true" />
          <div className="inner" ref={heroInnerRef}>
            <div className="meta">
              <span>Mahasiswa Teknik Informatika</span>
              <span>Full-stack web &amp; dashboard data</span>
            </div>
            <h1>
              Dareean
              <span className="thin">
                Mardin<span className="dot">.</span>
              </span>
            </h1>
            <p className="sub">
              I build full-stack web platforms and data dashboards — turning complex data and
              real-world problems into software people actually use.
            </p>
            <div className="cta">
              <a className="btn egg" href="#karya">Lihat karya</a>
              <a className="btn ghost" href="#kontak">Hubungi saya</a>
            </div>
          </div>
          <div className="tiles" ref={heroTilesRef} aria-label="Bukti singkat">
            <div className="tile paper"><span className="num">5</span><span className="lab">proyek pilihan</span></div>
            <div className="tile clear" />
            <div className="tile warm"><span className="num">4</span><span className="lab">tahap cara kerja</span></div>
            <div className="tile glass"><span className="num">3</span><span className="lab">tim kolaborasi</span></div>
            <div className="tile clear" />
            <div className="tile ink"><span className="num">Web</span><span className="lab">platform &amp; dashboard</span></div>
            <div className="tile clear" />
            <div className="tile egg"><span className="num">IoT</span><span className="lab">alat terhubung ke web</span></div>
            <div className="tile glass"><span className="num">UI</span><span className="lab">antarmuka yang dipakai orang</span></div>
            <div className="tile clear" />
          </div>
        </header>
      </div>

      <main className="cover">
        <section className="statement" id="cara">
          <p className="kick">Cara kerja</p>
          <p className="big">
            Saya membangun perangkat lunak untuk orang yang benar-benar memakainya{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="chip" src={demoImg} alt="" /> peternak, petani jagung{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="chip" src={timImg} alt="" /> panitia festival, dan tim layanan. Diuji
            di lapangan{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="chip" src={kandangImg} alt="" /> lalu diperbaiki dari yang terlihat di
            sana.
          </p>
        </section>

        <section className="stageWrap" ref={stageWrapRef} aria-label="Empat tahap cara kerja">
          <div className="stage">
            <p className="kick">Satu proyek, dari awal sampai jalan</p>
            <div className="frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={demoImg} alt="Melihat kebutuhan langsung bersama pemakai" className={stage === 0 ? "on" : ""} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={dashboardImg} alt="Merancang antarmuka dan alur produk" className={stage === 1 ? "on" : ""} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={kandangImg} alt="Membangun produk dan alatnya" className={stage === 2 ? "on" : ""} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={timImg} alt="Merawat produk bersama tim dan pemakai" className={stage === 3 ? "on" : ""} />
              <div className="shade" />
              <div className="checker" ref={stageCheckerRef} aria-hidden="true" />
              <div className={`stageLabel${stageSwap ? " swap" : ""}`}>{STAGES[stage][0]}</div>
              <div className={`stageCap${stageSwap ? " swap" : ""}`}>
                <b>TAHAP 0{stage + 1} / 04</b>
                <span>{STAGES[stage][1]}</span>
              </div>
              <div className="progress">
                <i ref={stageProgressRef} />
              </div>
            </div>
          </div>
        </section>

        <section id="pendekatan" style={{ paddingTop: 24 }}>
          <p className="kick">Pendekatan</p>
          <h2 className="maskWrap">
            <span className="mask"><span>Perangkat lunak yang</span></span>
            <span className="mask"><span>turun ke lapangan.</span></span>
          </h2>
          <div className="steps">
            <div className="step reveal"><span className="n">01</span><h3>Lihat masalahnya langsung</h3><p>Datang ke tempat produk akan dipakai. Catat yang terjadi sebelum menulis kode.</p></div>
            <div className="step reveal"><span className="n">02</span><h3>Bangun yang paling dibutuhkan</h3><p>Alur pemula dulu, bahasa yang dipahami pemakainya, tanpa langkah yang membingungkan.</p></div>
            <div className="step reveal"><span className="n">03</span><h3>Uji bersama pemakainya</h3><p>Demonstrasi langsung dan belajar dua arah: pemakai belajar teknologinya, tim belajar pekerjaannya.</p></div>
            <div className="step reveal"><span className="n">04</span><h3>Rawat dan perbaiki</h3><p>Pantau pemakaian nyata, dengarkan keluhannya, perbaiki yang paling terasa.</p></div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[0, 1].map((n) => (
              <span key={n} style={{ display: "contents" }}>
                <span>BanuaManu</span><i>●</i><span>Saudagro</span><i>●</i>
                <span>I-FEST 2026</span><i>●</i><span>LARAS</span><i>●</i>
                <span>Dashboard data</span><i>●</i><span>Full-stack web</span><i>●</i>
              </span>
            ))}
          </div>
        </div>

        <section id="karya">
          <p className="kick">Karya pilihan</p>
          <h2 className="maskWrap">
            <span className="mask"><span>Lima proyek,</span></span>
            <span className="mask"><span>semuanya dipakai orang.</span></span>
          </h2>
          <div className="proj">
            <article className="panel p1 reveal">
              <div className="ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={kandangImg} alt="Unit kandang pintar BanuaManu" />
              </div>
              <div className="tx">
                <h3>BanuaManu</h3>
                <p className="role">Smart coop · Product builder</p>
                <p>Kandang ayam pintar yang kondisi kandangnya terpantau dari web. Peternak mendaftar sendiri dan menyambungkan alat dengan QR, tanpa mengetik alamat IP.</p>
                <a className="go" href="https://www.banuamanu.id">Buka banuamanu.id</a>
              </div>
            </article>
            <article className="panel p2 reveal">
              <div className="ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={timImg} alt="Tim Saudagro bersama peternak" />
              </div>
              <div className="tx">
                <h3>Saudagro</h3>
                <p className="role">Platform kemitraan · Co-Founder &amp; Technology Officer</p>
                <p>Mempertemukan petani jagung dan peternak ayam petelur dengan harga yang transparan. Saya memimpin teknologinya: platform publik dan dashboard untuk tiap peran.</p>
                <a className="go" href="https://saudagro.vercel.app">Buka saudagro.vercel.app</a>
              </div>
            </article>
            <article className="panel p3 reveal">
              <div className="tx">
                <h3>I-FEST 2026</h3>
                <p className="role">Festival teknologi · Project Lead</p>
                <p>Memimpin festival teknologi kampus dari persiapan sampai hari puncak, mengoordinasikan panitia, mitra, dan rangkaian lomba serta seminar.</p>
              </div>
            </article>
            <article className="panel p4 reveal">
              <div className="tx">
                <h3>Dashboard layanan</h3>
                <p className="role">Magang · Antarmuka &amp; data</p>
                <p>Membangun antarmuka dashboard pemantauan untuk mendukung pemantauan status layanan dan koordinasi tim, plus laporan berkala kinerja layanan.</p>
              </div>
            </article>
            <article className="panel p5 reveal">
              <div className="tx">
                <h3>LARAS</h3>
                <p className="role">Aplikasi bahasa daerah · Builder</p>
                <p>Platform belajar bahasa daerah dengan pelajaran audio dari penutur asli, dibangun bersama tim kecil.</p>
                <a className="go" href="https://nusantara-laras.vercel.app">Buka LARAS</a>
              </div>
            </article>
          </div>
        </section>

        <section id="tim">
          <p className="kick">Tim</p>
          <h2 className="maskWrap">
            <span className="mask"><span>Dibangun bersama,</span></span>
            <span className="mask"><span>bukan sendirian.</span></span>
          </h2>
          <div className="teams">
            <div className="team reveal">
              <h3>Saudagro</h3>
              <div className="stack">
                <span className="av sq" style={{ background: "#171410" }}>S</span>
                <span className="av" style={{ background: "#8a6d3b" }}>A</span>
                <span className="av" style={{ background: "#5d5648" }}>S</span>
                <span className="av" style={{ background: "#a08b62" }}>L</span>
                <span className="av" style={{ background: "#3d382e" }}>D</span>
              </div>
              <p>Tim kemitraan petani dan peternak. Saya memegang teknologinya.</p>
            </div>
            <div className="team reveal">
              <h3>Tim Kasubi</h3>
              <div className="stack">
                <span className="av sq" style={{ background: "#3d382e" }}>K</span>
                <span className="av" style={{ background: "#8a6d3b" }}>R</span>
                <span className="av" style={{ background: "#5d5648" }}>P</span>
                <span className="av" style={{ background: "#a08b62" }}>A</span>
                <span className="av" style={{ background: "#6f6450" }}>D</span>
                <span className="av more">+1</span>
              </div>
              <p>Tim di balik BanuaManu, dari alat di kandang sampai web-nya.</p>
            </div>
            <div className="team reveal">
              <h3>I-FEST 2026</h3>
              <div className="stack">
                <span className="av sq" style={{ background: "#171410" }}>IF</span>
                <span className="av" style={{ background: "#7a5c2e" }}>G</span>
                <span className="av" style={{ background: "#5d5648" }}>L</span>
                <span className="av" style={{ background: "#a08b62" }}>A</span>
              </div>
              <p>Panitia festival teknologi kampus. Saya memimpin rangkaiannya.</p>
            </div>
          </div>
        </section>

        <section className="footPhoto" id="kontak">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={demoImg} alt="Demonstrasi produk bersama pemakai di lapangan" />
          <div className="shade" />
          <div className="glassPanel reveal">
            <p className="kick">Kontak</p>
            <h2>Punya masalah nyata yang butuh perangkat lunak?</h2>
            <p>
              Saya Dareean Mardin, mahasiswa Teknik Informatika. Saya membangun platform web dan
              dashboard data untuk masalah yang benar-benar dihadapi orang.
            </p>
            <div className="cta">
              <a className="btn egg" href="#karya">Lihat karya</a>
              <a className="btn ghost" href="#cara">Cara kerja saya</a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <span>Dareean Mardin</span>
        <span>Full-stack web · Dashboard data</span>
      </footer>
    </>
  );
}
