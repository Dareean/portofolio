"use client";

/* Pembuka halaman utama konsep Andreas (2 Jan 2027): header tetap
   Dareean + nav + toggle EN/ID dari hero lama, hero langit blocky
   dengan slogan scroll typing tersinkron, lalu transisi
   Kandidat 12 Awan Blocky Melayang langsung membuka Work
   (Decision Log dihapus 2 Jan 2027). */
import AndreasHero from "./AndreasHero";
import CloudToWork from "./CloudToWork";
import { logoImg } from "@/components/leeward/images";
import { useLang, LangToggle } from "@/lib/i18n";

function SiteHeader() {
  const { pick } = useLang();
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-black/5 bg-white/70 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-6xl items-center gap-4 px-5 py-3 sm:px-6">
        <span className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-black">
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
    </header>
  );
}

export default function AndreasSection() {
  return (
    <>
      <SiteHeader />
      <AndreasHero />
      <CloudToWork />
    </>
  );
}
