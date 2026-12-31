"use client";

// Halaman kandidat hero — semua komponen diambil langsung dari sumbernya
// (React Bits registry resmi, MIT + Commons Clause), bukan dibuat sendiri.
// Konsep adegan dari reel kiriman user. Halaman ini hanya untuk perbandingan.
import BlurText from "@/components/react-bits/BlurText";
import ScrollVelocity from "@/components/react-bits/ScrollVelocity";
import SplitText from "@/components/react-bits/SplitText";
import TextPressure from "@/components/react-bits/TextPressure";

function Label({ children }: { children: string }) {
  return (
    <p className="absolute left-6 top-6 z-10 rounded-full border border-neutral-500 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em]">
      {children}
    </p>
  );
}

export default function HeroKandidat() {
  return (
    <main className="bg-[#0a0a0a] text-white">
      {/* Kandidat 1 — reel Anusuya: nama besar + marquee */}
      <section id="k1" className="relative flex min-h-screen flex-col justify-center overflow-hidden">
        <Label>1 · Anusuya — BlurText + ScrollVelocity</Label>
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-neutral-400">
            Full-stack developer &amp; builder
          </p>
          <div className="mt-4 font-extrabold uppercase leading-[0.9] tracking-tight">
            <BlurText text="DAREEAN" animateBy="letters" direction="top" delay={70} className="text-[19vw] md:text-[11rem]" />
            <BlurText text="MARDIN" animateBy="letters" direction="top" delay={70} className="text-[19vw] text-neutral-500 md:text-[11rem]" />
          </div>
          <p className="mt-8 max-w-2xl text-neutral-300">
            Saya membangun sistem web full-stack, dashboard data, dan perangkat IoT yang dipakai orang sungguhan.
          </p>
        </div>
        <div className="mt-14 border-t border-neutral-800 py-4" aria-hidden="true">
          <ScrollVelocity
            texts={["FULL-STACK — DASHBOARD DATA — IOT — KOMUNITAS — "]}
            velocity={60}
            className="text-2xl font-extrabold uppercase tracking-tight text-neutral-200 md:text-4xl"
          />
        </div>
      </section>

      {/* Kandidat 2 — TikTok Eka: huruf besar masuk bergantian */}
      <section id="k2" className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-white text-black">
        <Label>2 · Eka — SplitText huruf bergantian</Label>
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-neutral-500">
            Full-stack developer &amp; builder
          </p>
          <SplitText
            text="Halo, saya Dareean"
            tag="h2"
            splitType="chars"
            delay={45}
            duration={0.9}
            from={{ opacity: 0, y: 60 }}
            to={{ opacity: 1, y: 0 }}
            className="mt-4 text-left text-[13vw] font-extrabold leading-[0.95] tracking-tight md:text-[7.5rem]"
          />
          <p className="mt-8 max-w-2xl text-neutral-600">
            Saya membangun sistem web full-stack, dashboard data, dan perangkat IoT yang dipakai orang sungguhan.
          </p>
        </div>
      </section>

      {/* Kandidat 3 — React Bits TextPressure: nama interaktif pointer */}
      <section id="k3" className="relative flex min-h-screen flex-col justify-center overflow-hidden">
        <Label>3 · TextPressure — nama interaktif</Label>
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-neutral-400">
            Full-stack developer &amp; builder — gerakkan kursor di nama
          </p>
          <div className="mt-6 h-[15vw] max-h-52 w-[82%] overflow-hidden">
            <TextPressure text="DAREEAN" textColor="#ffffff" pressureColor="#a3a3a3" minFontSize={32} scale flex={false} width={false} />
          </div>
          <p className="mt-8 max-w-2xl text-neutral-300">
            Saya membangun sistem web full-stack, dashboard data, dan perangkat IoT yang dipakai orang sungguhan.
          </p>
        </div>
      </section>
    </main>
  );
}
