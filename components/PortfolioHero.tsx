"use client";

// Hero kandidat 2 pilihan user (31 Des 2026): latar putih, SplitText
// "Halo, saya Dareean" huruf masuk bergantian.
// Konsep adegan: TikTok portfolio V3 @ekawahyumaulidan kiriman user.
// Komponennya diambil langsung dari sumbernya, bukan dibuat sendiri:
// React Bits SplitText, diunduh dari registry resmi reactbits.dev,
// lisensi MIT + Commons Clause (components/react-bits/LICENSE.md).
// Adaptasi hanya hitam-putih + isi sendiri, logo kubus apa adanya.
import SplitText from "@/components/react-bits/SplitText";
import { logoImg } from "@/components/leeward/images";

export default function PortfolioHero() {
  return (
    <header className="relative overflow-hidden bg-white text-black">
      <nav className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-5">
        <span className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoImg} alt="" className="h-8 w-8 rounded object-contain" />
          Dareean
        </span>
        <span className="ml-auto flex gap-4 text-sm font-semibold text-neutral-600 md:gap-5">
          <a className="py-2 hover:text-black" href="#about">Tentang</a>
          <a className="py-2 hover:text-black" href="#work">Karya</a>
          <a className="hidden py-2 hover:text-black sm:block" href="#writing">Tulisan</a>
          <a className="py-2 hover:text-black" href="#kontak">Kontak</a>
        </span>
      </nav>

      <div className="mx-auto max-w-6xl px-6 pb-16 pt-10 md:pb-24 md:pt-16">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-neutral-500">
          Full-stack developer &amp; builder
        </p>
        <SplitText
          text="Halo, saya Dareean"
          tag="h1"
          splitType="chars"
          delay={45}
          duration={0.9}
          from={{ opacity: 0, y: 60 }}
          to={{ opacity: 1, y: 0 }}
          className="mt-4 text-left text-[11.5vw] font-extrabold leading-[1.05] tracking-tight md:text-[7.5rem] md:leading-[0.95]"
        />
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">
          Saya membangun sistem web full-stack, dashboard data, dan perangkat IoT
          yang dipakai orang sungguhan — dari platform klinis sampai festival kampus.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#work"
            className="inline-flex min-h-[44px] items-center rounded-full bg-black px-6 text-sm font-bold text-white hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            Lihat karya
          </a>
          <a
            href="#kontak"
            className="inline-flex min-h-[44px] items-center rounded-full border border-neutral-300 px-6 text-sm font-bold text-black hover:border-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            Hubungi saya
          </a>
        </div>
      </div>
    </header>
  );
}
