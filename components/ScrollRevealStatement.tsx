"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useDeviceType } from "@/lib/hooks";
import { NarrativeConfig } from "@/lib/cms";
import { useLang } from "@/lib/i18n";

interface WordProps {
  children: string;
  range: [number, number];
  progress: any;
}

function Word({ children, range, progress }: WordProps) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const y = useTransform(progress, range, [4, 0]);

  return (
    <span className="relative inline-block mr-[0.28em] my-[0.08em]">
      <motion.span
        style={{ opacity, y }}
        className="inline-block transition-colors"
      >
        {children}
      </motion.span>
    </span>
  );
}

interface ScrollRevealStatementProps {
  narrativeData?: NarrativeConfig;
}

export default function ScrollRevealStatement({ narrativeData }: ScrollRevealStatementProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const deviceInfo = useDeviceType();
  const { pick } = useLang();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"],
  });

  // Narasi CMS berbahasa Indonesia; versi Inggrisnya kamus di sini,
  // fakta dan rasa kalimatnya sama.
  const statement = pick(
    "I started from curiosity, not from a grand plan. Along the way I ran into a clinic, a map of citizen reports, a chicken coop, and a festival stage. Not everything is tidy yet, and maybe it does not have to be. What matters is that every piece of work finds its way back to the people who use it.",
    narrativeData?.statement ||
      "Saya mulai dari rasa penasaran, bukan dari rencana besar. Di tengah jalan ketemu klinik, peta laporan warga, kandang ayam, sampai panggung festival. Belum semua rapi, dan mungkin memang tidak harus. Yang penting tiap karya pulang ke orang yang memakainya."
  );

  const tag = pick("A Small Note", narrativeData?.tag || "Catatan Kecil");
  const words = statement.split(" ");

  return (
    <section
      ref={containerRef}
      className="relative py-section md:py-section-lg px-6 md:px-8 bg-canvas text-charcoal overflow-hidden"
    >
      <div className="max-w-container mx-auto">
        <div className="max-w-4xl">
          {/* Section tag */}
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <span className="w-8 h-px bg-primary/60" />
            <span className="text-micro-uppercase text-primary font-semibold tracking-wider font-mono">
              {tag}
            </span>
          </div>

          {/* Scroll Text Reveal Headline */}
          <h2 className="text-heading-2 sm:text-heading-1 md:text-display-lg font-semibold leading-[1.12] tracking-tight text-charcoal">
            {words.map((word, i) => {
              const start = i / words.length;
              const end = start + 1 / words.length;

              return (
                <Word key={i} range={[start, end]} progress={scrollYProgress}>
                  {word}
                </Word>
              );
            })}
          </h2>
        </div>
      </div>
    </section>
  );
}
