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
import { useState } from "react";

function SiteHeader() {
  const { pick } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  /* Urutan nav sama dengan urutan halaman: Work, Achievements,
     About, Writing, Contact (perbaikan UX 2 Jan 2027). */
  const links = [
    { href: "#experience", label: pick("Experience", "Pengalaman") },
    { href: "#work", label: pick("Work", "Karya") },
    { href: "#prestasi", label: pick("Achievements", "Prestasi") },
    { href: "#about", label: pick("About", "Tentang") },
    { href: "#writing", label: pick("Writing", "Tulisan") },
    { href: "#kontak", label: pick("Contact", "Kontak") },
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-black/5 bg-white/70 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-6xl items-center gap-4 px-5 py-3 sm:px-6" aria-label={pick("Main", "Utama")}>
        <span className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoImg} alt={pick("Dareean cube logo", "Logo kubus Dareean")} className="h-8 w-8 rounded object-contain" />
          Dareean
        </span>
        <span className="ml-auto hidden items-center gap-3 text-sm font-semibold text-neutral-600 sm:flex md:gap-5">
          {links.map((l) => (
            <a key={l.href} className="py-2 outline-none hover:text-black focus-visible:text-black focus-visible:underline" href={l.href}>{l.label}</a>
          ))}
          <LangToggle />
        </span>
        <span className="ml-auto flex items-center gap-2 sm:hidden">
          <LangToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? pick("Close menu", "Tutup menu") : pick("Open menu", "Buka menu")}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-black/10 bg-white/80 text-black outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
          >
            <span aria-hidden className="relative block h-3.5 w-5">
              <span className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition-transform ${menuOpen ? "translate-y-[6px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[6px] h-0.5 w-5 bg-current transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-3 h-0.5 w-5 bg-current transition-transform ${menuOpen ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </span>
          </button>
        </span>
      </nav>
      {menuOpen ? (
        <nav className="border-t border-black/5 bg-white/95 px-5 py-2 backdrop-blur-md sm:hidden" aria-label={pick("Mobile", "HP")}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-base font-semibold text-neutral-800 outline-none focus-visible:text-[#2563eb]"
            >
              {l.label}
            </a>
          ))}
        </nav>
      ) : null}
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
