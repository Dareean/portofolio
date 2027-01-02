import type { Metadata } from "next";
import Link from "next/link";
import CaseStudySection from "@/components/CaseStudySection";
import Footer from "@/components/Footer";
import { getCMSData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Two longer stories from Dareean Mardin: leading I-FEST 2026 for a year, and building BanuaManu smart coop with layer farmers in Central Sulawesi.",
  alternates: { canonical: "/case-study" },
  openGraph: {
    type: "article",
    url: "https://www.dmardin.id/case-study",
    title: "Case studies · Dareean Mardin",
    description:
      "I-FEST 2026 and BanuaManu, told properly: what happened, what I did, and what is still unfinished.",
    images: [{ url: "/assets/dareean_web.png", alt: "Dareean Mardin portfolio" }],
  },
};

/* Halaman case study sendiri (keputusan user 2 Jan 2027): cerita
   I-FEST + BanuaManu tidak lagi menumpuk di homepage. Homepage
   menautkan ke sini dari kartu Work. Hero homepage tidak disentuh. */
export default async function CaseStudyPage() {
  const cmsData = await getCMSData();
  return (
    <main className="min-h-screen bg-white [overflow-x:clip]">
      <style>{`html,body{overflow-x:clip !important}`}</style>
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex min-h-[64px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
          <Link
            href="/"
            className="flex min-h-[44px] items-center gap-3 outline-none focus-visible:ring-4 focus-visible:ring-[#2563eb]/50"
            aria-label="Back to Dareean Mardin homepage"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo_lambang_dareean.png" alt="" className="h-9 w-9 object-contain" />
            <span className="text-lg font-extrabold tracking-tight text-black">Dareean</span>
          </Link>
          <nav aria-label="Case study page" className="flex items-center gap-1 text-sm font-bold text-neutral-700 sm:gap-2">
            <Link href="/#work" className="flex min-h-[44px] items-center px-2 outline-none hover:text-[#2563eb] focus-visible:text-[#2563eb] focus-visible:underline">Work</Link>
            <Link href="#ifest" className="hidden min-h-[44px] items-center px-2 outline-none hover:text-[#2563eb] focus-visible:text-[#2563eb] focus-visible:underline sm:flex">I-FEST</Link>
            <Link href="#banuamanu" className="hidden min-h-[44px] items-center px-2 outline-none hover:text-[#2563eb] focus-visible:text-[#2563eb] focus-visible:underline sm:flex">BanuaManu</Link>
            <Link href="/#kontak" className="flex min-h-[44px] items-center px-2 outline-none hover:text-[#2563eb] focus-visible:text-[#2563eb] focus-visible:underline">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 pb-4 pt-14 sm:px-6 md:pt-20">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#2563eb]">Case studies</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight text-black md:text-6xl">
          Two projects that took <span className="text-[#2563eb]">longer than a screenshot</span>
        </h1>
        <p className="mt-5 max-w-[58ch] text-base leading-[1.75] text-neutral-700">
          The homepage shows the work. This page is where two of them get told properly,
          including the parts that are still unfinished. Start with whichever one you came for:
          a year-long festival, or a smart coop built with the farmers who use it.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="#ifest"
            className="inline-flex min-h-[44px] items-center border-2 border-neutral-950 bg-white px-4 text-sm font-bold text-neutral-950 shadow-[4px_4px_0_#2563eb] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-4 focus-visible:outline-blue-600"
          >
            I-FEST 2026 ↓
          </Link>
          <Link
            href="#banuamanu"
            className="inline-flex min-h-[44px] items-center border-2 border-neutral-950 bg-white px-4 text-sm font-bold text-neutral-950 shadow-[4px_4px_0_#2563eb] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-4 focus-visible:outline-blue-600"
          >
            BanuaManu ↓
          </Link>
        </div>
      </section>

      <CaseStudySection />

      <Footer siteData={cmsData.site} />
    </main>
  );
}
