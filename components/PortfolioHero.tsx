"use client";

// Hero kandidat 2 pilihan user (31 Des 2026): latar putih, SplitText
// "Halo, saya Dareean" huruf masuk bergantian.
// Konsep adegan: TikTok portfolio V3 @ekawahyumaulidan kiriman user.
// Komponennya diambil langsung dari sumbernya, bukan dibuat sendiri:
// React Bits SplitText, diunduh dari registry resmi reactbits.dev,
// lisensi MIT + Commons Clause (components/react-bits/LICENSE.md).
// Adaptasi hanya hitam-putih + isi sendiri, logo kubus apa adanya.
import { useEffect, useState } from "react";
import SplitText from "@/components/react-bits/SplitText";
import { logoImg } from "@/components/leeward/images";
import { useLang, LangToggle } from "@/lib/i18n";

export default function PortfolioHero() {
  const { lang, pick } = useLang();
  // Putar ulang SplitText tepat saat loading logo menyerahkan ke hero
  // putih (event dari IntroTransition), supaya teks naik lewat masker
  // terlihat user, bukan selesai di belakang overlay.
  const [runId, setRunId] = useState(0);
  useEffect(() => {
    const replay = () => setRunId((v) => v + 1);
    window.addEventListener("dareean:intro-exit", replay, { once: true });
    return () => window.removeEventListener("dareean:intro-exit", replay);
  }, []);
  return (
    <header
      data-hero-fullpage
      className="relative flex h-svh flex-col overflow-hidden bg-white text-black"
    >
      <nav className="mx-auto flex w-full max-w-6xl shrink-0 items-center gap-4 px-5 py-4 sm:px-6 sm:py-5">
        <span className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoImg} alt="" className="h-8 w-8 rounded object-contain" />
          Dareean
        </span>
        <span className="ml-auto flex items-center gap-3 text-sm font-semibold text-neutral-600 sm:gap-4 md:gap-5">
          <a className="hidden py-2 hover:text-black sm:block" href="#about">{pick("About", "Tentang")}</a>
          <a className="py-2 hover:text-black" href="#work">{pick("Work", "Karya")}</a>
          <a className="hidden py-2 hover:text-black md:block" href="#prestasi">{pick("Achievements", "Prestasi")}</a>
          <a className="hidden py-2 hover:text-black md:block" href="#writing">{pick("Writing", "Tulisan")}</a>
          <a className="py-2 hover:text-black" href="#kontak">{pick("Contact", "Kontak")}</a>
          <LangToggle />
        </span>
      </nav>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-6 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-neutral-500">
          {pick("Student · Builder · Community", "Mahasiswa · Builder · Komunitas")}
        </p>
        <SplitText
          key={`${runId}-${lang}`}
          text={pick("Hi, I'm Dareean", "Halo, saya Dareean")}
          tag="h1"
          splitType="chars"
          textAlign="left"
          delay={45}
          duration={0.9}
          from={{ opacity: 0, y: 60 }}
          to={{ opacity: 1, y: 0 }}
          className="mt-4 block w-full text-left text-[clamp(2.55rem,11vw,7.5rem)] font-extrabold leading-[1.02] tracking-tight"
        />
        <p className="mt-6 max-w-2xl sm:mt-8 text-base leading-relaxed text-neutral-600 md:text-lg">
          {pick(
            "Informatics Engineering student at UNTAD. Some days I build dashboards, some days I help run a campus festival, some days I learn from poultry farmers and growers. The one thing they share: the tool has to actually get used by real people.",
            "Mahasiswa Teknik Informatika UNTAD. Kadang membangun dashboard, kadang mengurus festival kampus, kadang belajar dari peternak dan petani. Yang sama cuma satu, alatnya harus kepakai orang sungguhan."
          )}
        </p>
        <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
          <a
            href="#work"
            className="inline-flex min-h-[44px] items-center rounded-full bg-black px-6 text-sm font-bold text-white hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {pick("See my work", "Lihat karya")}
          </a>
          <a
            href="#kontak"
            className="inline-flex min-h-[44px] items-center rounded-full border border-neutral-300 px-6 text-sm font-bold text-black hover:border-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {pick("Get in touch", "Hubungi saya")}
          </a>
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-center gap-2 pb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400" aria-hidden="true">
        <span>{pick("Scroll", "Gulir")}</span>
        <span className="block h-8 w-px bg-neutral-300" />
      </div>
    </header>
  );
}
