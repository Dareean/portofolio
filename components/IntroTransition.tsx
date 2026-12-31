"use client";

// Loading animation custom untuk logo Dareean (31 Des 2026).
// Konsep gerak seirama referensi ifalf.com yang user sukai — layar hitam,
// identitas muncul di tengah, lalu transisi ke halaman putih dengan teks
// naik lewat masker — tetapi seluruh aset, logo, dan teks adalah milik
// Dareean sendiri. Tidak ada aset/teks/logo Ifal yang disalin.
//
// Logo kubus tiga titik dipakai apa adanya (file asli, tanpa invert,
// tanpa recolor, tanpa mengubah bentuk). Karena logo berwarna hitam,
// ia ditaruh di atas piringan putih yang mekar di tengah layar hitam;
// piringan itu kemudian membesar memenuhi layar menjadi transisi
// ke hero putih.
//
// Urutan gerak:
// 1. Tiga titik putih muncul di posisi segitiga titik logo, garis tipis
//    menggambar menuju pusat.
// 2. Piringan putih mekar, logo masuk dengan skala + rotasi kecil yang
//    melunak (spring), titik dan garis memudar.
// 3. Nama "DAREEAN" naik lewat masker per huruf, garis rambut tumbuh.
// 4. Logo mengambang halus sesaat, lalu piringan membesar memenuhi
//    layar (putih) dan overlay memudar, menyerahkan ke hero putih.
//    Event "dareean:intro-exit" dikirim saat fase 4 mulai supaya hero
//    memutar ulang SplitText-nya tepat saat terungkap.

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import Image from "next/image";

export default function IntroTransition() {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<SVGSVGElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const [showIntro, setShowIntro] = useState(true);
  const isCms = pathname?.startsWith("/cms");

  useEffect(() => {
    // Dependensi kosong: timeline jalan sekali per mount dan tidak
    // me-restart saat info device berubah (sumber gerak patah kemarin).
    if (isCms) {
      setShowIntro(false);
      return;
    }
    const container = containerRef.current;
    const disc = discRef.current;
    const logo = logoRef.current;
    const dotsWrap = dotsRef.current;
    const lines = linesRef.current;
    const name = nameRef.current;
    const rule = ruleRef.current;

    const finish = () => {
      document.body.style.overflow = "";
      setShowIntro(false);
    };

    // Safety fallback: intro tidak boleh menggantung lebih dari 4 detik.
    const safetyTimer = setTimeout(finish, 4000);

    if (!container || !disc || !logo || !dotsWrap || !lines || !name || !rule) {
      clearTimeout(safetyTimer);
      finish();
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      clearTimeout(safetyTimer);
      finish();
      return;
    }

    document.body.style.overflow = "hidden";

    const dots = Array.from(dotsWrap.children) as HTMLElement[];
    const lineEls = Array.from(lines.querySelectorAll("line")) as SVGLineElement[];
    const letters = Array.from(name.querySelectorAll("[data-letter]")) as HTMLElement[];

    lineEls.forEach((line) => {
      const len = line.getTotalLength();
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
    });
    gsap.set(dots, { scale: 0, opacity: 0 });
    gsap.set(disc, { scale: 0 });
    gsap.set(logo, { scale: 0.55, rotation: -7, opacity: 0, y: 14 });
    gsap.set(letters, { yPercent: 115, rotation: 4 });
    gsap.set(rule, { scaleX: 0, transformOrigin: "50% 50%" });

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: finish,
    });
    // HP / perangkat lemah: tempo sedikit lebih cepat, gerak sama.
    if (window.innerWidth < 640) tl.timeScale(1.25);

    // 1. Tiga titik muncul, garis menggambar ke pusat.
    tl.to(dots, {
      scale: 1,
      opacity: 1,
      duration: 0.45,
      stagger: 0.09,
      ease: "back.out(2.2)",
    }, 0.05);
    tl.to(lineEls, {
      strokeDashoffset: 0,
      duration: 0.55,
      stagger: 0.09,
      ease: "power2.inOut",
    }, 0.18);

    // 2. Piringan putih mekar, logo masuk melunak, titik/garis memudar.
    tl.to(disc, { scale: 1, duration: 0.75, ease: "back.out(1.25)" }, 0.55);
    tl.to(logo, {
      scale: 1,
      rotation: 0,
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: "elastic.out(1, 0.72)",
    }, 0.62);
    tl.to([dots, lineEls], { opacity: 0, duration: 0.4, ease: "power2.out" }, 0.78);

    // 3. Nama naik lewat masker, garis rambut tumbuh.
    tl.to(letters, {
      yPercent: 0,
      rotation: 0,
      duration: 0.65,
      stagger: 0.035,
      ease: "power4.out",
    }, 0.95);
    tl.to(rule, { scaleX: 1, duration: 0.7, ease: "power3.inOut" }, 1.05);

    // Napas: logo mengambang sangat halus.
    tl.to(logo, { y: -5, duration: 0.55, ease: "sine.inOut" }, 1.55);
    tl.to(logo, { y: 0, duration: 0.55, ease: "sine.inOut" }, 2.1);

    // 4. Piringan membesar memenuhi layar -> putih hero.
    tl.call(() => {
      window.dispatchEvent(new Event("dareean:intro-exit"));
    }, undefined, 2.05);
    tl.to([name, rule], { opacity: 0, y: -14, duration: 0.4, ease: "power2.in" }, 2.05);
    tl.to(logo, { scale: 0.82, opacity: 0, duration: 0.5, ease: "power2.in" }, 2.08);
    tl.to(disc, {
      scale: () => {
        const size = disc.offsetWidth || 220;
        return (Math.hypot(window.innerWidth, window.innerHeight) / size) * 1.15;
      },
      duration: 0.8,
      ease: "power3.inOut",
    }, 2.1);
    tl.to(container, { opacity: 0, duration: 0.35, ease: "power1.out" }, 2.72);

    return () => {
      clearTimeout(safetyTimer);
      tl.kill();
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!showIntro || isCms) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] overflow-hidden bg-[#0a0a0a]"
    >
      {/* Garis dari tiga titik menuju pusat */}
      <svg
        ref={linesRef}
        className="absolute left-1/2 top-[calc(50%-24px)] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 sm:h-[340px] sm:w-[340px]"
        viewBox="0 0 300 300"
        fill="none"
      >
        <line x1="150" y1="18" x2="150" y2="150" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
        <line x1="32" y1="252" x2="150" y2="150" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
        <line x1="268" y1="252" x2="150" y2="150" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
      </svg>

      {/* Tiga titik putih, posisi segitiga mengikuti titik logo */}
      <div
        ref={dotsRef}
        className="absolute left-1/2 top-[calc(50%-24px)] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 sm:h-[340px] sm:w-[340px]"
      >
        <span className="absolute left-1/2 top-[6%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
        <span className="absolute left-[10.7%] top-[84%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
        <span className="absolute left-[89.3%] top-[84%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      </div>

      {/* Piringan putih + logo Dareean apa adanya */}
      <div className="absolute left-1/2 top-[calc(50%-24px)] -translate-x-1/2 -translate-y-1/2">
        <div
          ref={discRef}
          className="flex h-[190px] w-[190px] items-center justify-center rounded-full bg-white will-change-transform sm:h-[220px] sm:w-[220px]"
        >
          <Image
            ref={logoRef}
            src="/assets/logo_lambang_dareean.png"
            alt=""
            width={284}
            height={277}
            priority
            className="h-[150px] w-[150px] object-contain will-change-transform sm:h-[172px] sm:w-[172px]"
          />
        </div>
      </div>

      {/* Nama naik lewat masker + garis rambut */}
      <div className="absolute inset-x-0 top-[calc(50%+118px)] flex flex-col items-center gap-4 sm:top-[calc(50%+132px)]">
        <div ref={nameRef} className="flex overflow-hidden pl-[0.55em]" aria-hidden="true">
          {"DAREEAN".split("").map((ch, i) => (
            <span
              key={i}
              data-letter
              className="inline-block text-sm font-bold tracking-[0.55em] text-white will-change-transform"
              style={{ fontFamily: "var(--font-jakarta), Inter, sans-serif" }}
            >
              {ch}
            </span>
          ))}
        </div>
        <div ref={ruleRef} className="h-px w-24 bg-white/40 will-change-transform" />
      </div>
    </div>
  );
}
