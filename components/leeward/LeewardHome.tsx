"use client";

import { useEffect, useRef, useState } from "react";
import "./leeward.css";
import { demoImg, dashboardImg, kandangImg, logoImg, timImg } from "./images";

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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="loaderLogo" src={logoImg} alt="" />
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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brandLogo" src={logoImg} alt="" />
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
              <a className="btn egg" href="#karya">Lihat karya</a>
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

      <main className="cover">
        <section className="statement" id="cara">
          <p className="kick">Cara kerja</p>
          <p className="big">
            Saya melihat kode sebagai jembatan antara ide dan manusia{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="chip" src="/assets/medicflow-showcase2.png" alt="" /> platform klinis,
            alat geospasial{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="chip" src="/assets/sorot-dummy_showcase.png" alt="" /> sistem inventaris,
            marketplace lokal{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="chip" src="/assets/jasakita_showcase.png" alt="" /> sampai memimpin
            festival dan komunitas developer.
          </p>
        </section>

        <section className="stageWrap" ref={stageWrapRef} aria-label="Empat tahap cara kerja">
          <div className="stage">
            <p className="kick">Satu proyek, dari awal sampai jalan</p>
            <div className="frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/sorot-dummy_showcase.png" alt="Memetakan masalah di lapangan" className={stage === 0 ? "on" : ""} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/medicflow-showcase2.png" alt="Merancang antarmuka dan alur produk" className={stage === 1 ? "on" : ""} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/dreampos_showcase.jpeg" alt="Membangun sistemnya" className={stage === 2 ? "on" : ""} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/greengnsulteng_web.png" alt="Merawat produk bersama komunitas" className={stage === 3 ? "on" : ""} />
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
            <span className="mask"><span>Banyak bidang,</span></span>
            <span className="mask"><span>satu cara kerja.</span></span>
          </h2>

          <h3 className="groupTitle">Sistem full-stack</h3>
          <div className="proj">
            <article className="panel p1 reveal"><div className="ph">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/assets/medicflow-showcase2.png" alt="Medicflow" /></div><div className="tx"><h3>Medicflow</h3><p className="role">Platform rekam medis · Next.js, Prisma, PostgreSQL</p><p>Platform pengajuan rekam medis yang memperlancar alur klinis antara pasien dan dokter.</p></div></article>
            <article className="panel p2 reveal"><div className="ph">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/assets/dreampos_showcase.jpeg" alt="DreamPOS" /></div><div className="tx"><h3>DreamPOS</h3><p className="role">Sistem inventaris · PHP, MySQL</p><p>Manajemen stok, produk, merek, dan kategori untuk usaha, lengkap dengan ekspor laporan.</p></div></article>
            <article className="panel p3 reveal"><div className="ph">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/assets/jasakita_showcase.png" alt="JasaKita" /></div><div className="tx"><h3>JasaKita</h3><p className="role">Marketplace jasa lokal · React, Node.js</p><p>Mempertemukan freelancer dan tukang lokal dengan klien di sekitarnya.</p></div></article>
            <article className="panel p4 reveal"><div className="ph">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/assets/batik_web.jpeg" alt="Digital Batik Catalog" /></div><div className="tx"><h3>Digital Batik Catalog</h3><p className="role">Katalog digital · Web</p><p>Katalog batik digital untuk menampilkan motif dan produk perajin secara daring.</p></div></article>
            <article className="panel p5 reveal"><div className="tx"><h3>Digicakra</h3><p className="role">Platform layanan digital · CMS</p><p>Memodernkan alur pemesanan dan layanan usaha fotokopi, dari pesan sampai pembayaran digital.</p></div></article>
            <article className="panel p3 reveal"><div className="ph">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/assets/digital_library.jpeg" alt="Perpustakaan digital" /></div><div className="tx"><h3>Perpustakaan Digital</h3><p className="role">Sistem informasi · Web</p><p>Pengelolaan koleksi dan peminjaman buku secara digital.</p></div></article>
          </div>

          <h3 className="groupTitle">Geospasial &amp; IoT</h3>
          <div className="proj">
            <article className="panel p1 reveal"><div className="ph">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/assets/sorot-dummy_showcase.png" alt="Sorot" /></div><div className="tx"><h3>Sorot</h3><p className="role">Pelaporan lingkungan geospasial · Flutter, QGIS, Firebase</p><p>Warga melaporkan masalah lingkungan dengan pemetaan GPS otomatis, terpantau real-time.</p></div></article>
            <article className="panel p2 reveal"><div className="ph">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={kandangImg} alt="Unit kandang pintar Kasubi" /></div><div className="tx"><h3>Kasubi Smart Coop</h3><p className="role">IoT peternakan · ESP32, web dashboard</p><p>Kondisi kandang ayam terpantau dari web, alat tersambung lewat QR. Satu dari banyak karya, bukan satu-satunya.</p><a className="go" href="https://www.banuamanu.id">Buka banuamanu.id</a></div></article>
            <article className="panel p5 reveal"><div className="tx"><h3>Saudagro</h3><p className="role">Platform kemitraan · Co-Founder &amp; Technology Officer</p><p>Mempertemukan petani jagung dan peternak ayam petelur dengan harga transparan.</p><a className="go" href="https://saudagro.vercel.app">Buka saudagro.vercel.app</a></div></article>
          </div>

          <h3 className="groupTitle">Komunitas &amp; kepemimpinan</h3>
          <div className="proj">
            <article className="panel p1 reveal"><div className="ph">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/assets/dareean_web.png" alt="I-FEST 2026" /></div><div className="tx"><h3>I-FEST 2026</h3><p className="role">Dashboard operasi &amp; landing page · Laravel, Livewire</p><p>Sistem pelacakan operasi kepanitiaan dan situs resmi festival informatika kampus, yang juga saya pimpin.</p><a className="go" href="https://ifestuntad.my.id">Buka ifestuntad.my.id</a></div></article>
            <article className="panel p2 reveal"><div className="ph">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/assets/greengnsulteng_web.png" alt="Green Generation Sulawesi Tengah" /></div><div className="tx"><h3>Green Generation Sulteng</h3><p className="role">Situs komunitas lingkungan · Next.js</p><p>Platform kampanye konservasi dan pendaftaran kegiatan komunitas muda peduli lingkungan.</p><a className="go" href="https://greengenerationsulteng.org">Buka situsnya</a></div></article>
            <article className="panel p5 reveal"><div className="tx"><h3>LARAS</h3><p className="role">Aplikasi bahasa daerah · Builder</p><p>Platform belajar bahasa daerah dengan pelajaran audio dari penutur asli.</p><a className="go" href="https://nusantara-laras.vercel.app">Buka LARAS</a></div></article>
          </div>
        </section>

        <section id="blog">
          <p className="kick">Tulisan</p>
          <h2 className="maskWrap">
            <span className="mask"><span>Cerita di balik</span></span>
            <span className="mask"><span>prosesnya.</span></span>
          </h2>
          <div className="posts">
            <a className="post reveal" href="/blog"><span className="postCat">Tech</span><h3>Membangun SOROT: Sistem Geospasial Lingkungan</h3><p>Pelajaran dari prototipe pelaporan lingkungan berbasis telemetri GPS real-time.</p><span className="go">Baca di blog</span></a>
            <a className="post reveal" href="/blog"><span className="postCat">Achievement</span><h3>Perjalanan Menjadi PIC I-FEST 2026</h3><p>Memimpin perencanaan festival teknologi kampus dan mengelola tim lintas divisi.</p><span className="go">Baca di blog</span></a>
            <a className="post reveal" href="/blog"><span className="postCat">Daily Life</span><h3>Keseharian Web Developer: Kopi, Kode, dan Komunitas</h3><p>Menyeimbangkan kuliah, proyek, dan komunitas developer dari hari ke hari.</p><span className="go">Baca di blog</span></a>
          </div>
        </section>

        <section id="pengalaman">
          <p className="kick">Perjalanan</p>
          <h2 className="maskWrap">
            <span className="mask"><span>Pengalaman yang</span></span>
            <span className="mask"><span>membentuk saya.</span></span>
          </h2>
          <div className="steps">
            <div className="step reveal"><span className="n">2026</span><h3>Magang Telkom Indonesia</h3><p>Antarmuka dashboard pemantauan dan laporan berkala kinerja layanan.</p></div>
            <div className="step reveal"><span className="n">2026</span><h3>Co-Founder &amp; Technology Officer, Saudagro</h3><p>Memimpin teknologi platform kemitraan petani dan peternak.</p></div>
            <div className="step reveal"><span className="n">2026</span><h3>Person in Charge, I-FEST 2026</h3><p>Memimpin festival teknologi kampus dari persiapan sampai hari puncak.</p></div>
            <div className="step reveal"><span className="n">2025</span><h3>Koordinator Mentor, Programming Tadulako</h3><p>Mengatur mentor dan sesi belajar teknis komunitas pemrograman kampus.</p></div>
            <div className="step reveal"><span className="n">2025</span><h3>Komunitas HammerCode Palu</h3><p>Belajar kolaboratif, code review, workshop, dan hackathon bersama developer Indonesia timur.</p></div>
            <div className="step reveal"><span className="n">2026</span><h3>Pelatihan riset Fuzhou</h3><p>Belajar riset dan presentasi bersama mahasiswa dan dosen pendamping di Tiongkok.</p></div>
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
          <img src="/assets/greengnsulteng_web.png" alt="Karya dan komunitas" />
          <div className="shade" />
          <div className="glassPanel reveal">
            <p className="kick">Kontak</p>
            <h2>Punya masalah nyata yang butuh perangkat lunak?</h2>
            <p>
              Saya Dareean Mardin, full-stack developer dan builder. Dari platform klinis, alat geospasial, sampai komunitas teknologi.
            </p>
            <div className="cta">
              <a className="btn egg" href="#karya">Lihat karya</a>
              <a className="btn ghost" href="#cara">Cara kerja saya</a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <span className="footBrand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="footLogo" src={logoImg} alt="" />
          Dareean Mardin
        </span>
        <span>Full-stack web · Dashboard data</span>
      </footer>
    </>
  );
}
