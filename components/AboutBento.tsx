"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Clock, Users, Code2, Download } from "lucide-react";
import { useDeviceType } from "@/lib/hooks";
import { AboutConfig } from "@/lib/cms";
import GsapTypingHeading from "./GsapTypingHeading";
import { useLang } from "@/lib/i18n";

// Vector logos for tech stack
const DEFAULT_TECH_LOGOS: Record<string, React.ReactNode> = {
  "Next.js 14": (
    <svg className="w-3.5 h-3.5 fill-current text-charcoal flex-shrink-0" viewBox="0 0 24 24">
      <path d="M18.665 21.978C16.808 23.25 14.502 24 12 24 5.373 24 0 18.627 0 12S5.373 0 12 0s12 5.373 12 12c0 3.197-1.254 6.1-3.298 8.246l-9.84-12.724H8.4v9.552h1.696V9.453l8.569 12.525zM15.539 7.522h1.696v6.957h-1.696V7.522z"/>
    </svg>
  ),
  "TypeScript": (
    <span className="w-3.5 h-3.5 rounded-[2px] bg-[#6f6f6f] text-white flex items-center justify-center text-[8px] font-bold font-mono leading-none flex-shrink-0">
      TS
    </span>
  ),
  "React 19": (
    <svg className="w-3.5 h-3.5 text-[#a3a3a3] flex-shrink-0" viewBox="-11.5 -10.23174 23 20.46348" fill="none">
      <circle cx="0" cy="0" r="2.05" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  ),
  "Tailwind CSS": (
    <svg className="w-3.5 h-3.5 text-[#a3a3a3] fill-current flex-shrink-0" viewBox="0 0 24 24">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/>
    </svg>
  ),
  "Node.js": (
    <svg className="w-3.5 h-3.5 text-[#8c8c8c] fill-current flex-shrink-0" viewBox="0 0 24 24">
      <path d="M12 0L1.608 6v12L12 24l10.392-6V6L12 0zm0 2.25l8.442 4.875v9.75L12 21.75l-8.442-4.875V7.125L12 2.25z"/>
    </svg>
  ),
  "Prisma ORM": (
    <svg className="w-3.5 h-3.5 text-[#363636] fill-current flex-shrink-0" viewBox="0 0 24 24">
      <path d="M22.5 19.5L13.8 2.3c-.6-1.2-2.3-1.2-2.9 0L2.2 19.5c-.6 1.1.3 2.5 1.5 2.5h17.3c1.2 0 2.1-1.4 1.5-2.5zM12 5.5l6.5 13H5.5L12 5.5z"/>
    </svg>
  ),
  "QGIS": (
    <svg className="w-3.5 h-3.5 text-[#828282] fill-current flex-shrink-0" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
    </svg>
  ),
  "Figma": (
    <svg className="w-3 h-3 flex-shrink-0" viewBox="0 0 38 57" fill="none">
      <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#9e9e9e"/>
      <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#a0a0a0"/>
      <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#8f8f8f"/>
      <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#6d6d6d"/>
      <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#757575"/>
    </svg>
  ),
  "Python": (
    <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24">
      <path fill="#6c6c6c" d="M11.91 0c-3.1 0-4.9.43-4.9 2.14v2.14h5v.72H4.9C3.1 5 1.5 6.6 1.5 8.71s1.37 3.57 3.4 3.57h1.4v-1.78c0-1.74 1.4-3.22 3.2-3.22h4.9V4.28C14.4 2.14 13.9.01 11.91 0zm-1.4 1.43c.4 0 .7.32.7.71 0 .4-.3.72-.7.72-.4 0-.71-.32-.71-.72 0-.39.31-.71.71-.71z"/>
      <path fill="#a3a3a3" d="M12.09 24c3.1 0 4.9-.43 4.9-2.14v-2.14h-5v-.72h7.11c1.8 0 3.4-1.6 3.4-3.71s-1.37-3.57-3.4-3.57h-1.4v1.78c0 1.74-1.4 3.22-3.2 3.22h-4.9v3c0 2.14.5 4.27 2.49 4.28zm1.4-1.43c-.4 0-.7-.32-.7-.71 0-.4.3-.72.7-.72.4 0 .71.32.71.72 0 .39-.31-.71-.71-.71z"/>
    </svg>
  ),
  "IoT / ESP32": (
    <svg className="w-3.5 h-3.5 text-neutral-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <line x1="9" y1="1" x2="9" y2="4" />
      <line x1="15" y1="1" x2="15" y2="4" />
      <line x1="9" y1="20" x2="9" y2="23" />
      <line x1="15" y1="20" x2="15" y2="23" />
      <line x1="20" y1="9" x2="23" y2="9" />
      <line x1="20" y1="14" x2="23" y2="14" />
      <line x1="1" y1="9" x2="4" y2="9" />
      <line x1="1" y1="14" x2="4" y2="14" />
    </svg>
  ),
};

interface AboutBentoProps {
  aboutData?: AboutConfig;
}

export default function AboutBento({ aboutData }: AboutBentoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const deviceInfo = useDeviceType();
  const { lang, pick } = useLang();

  // Real-time clock for Palu (WITA / UTC+8)
  const [paluTime, setPaluTime] = useState<string>("");

  useEffect(() => {
    const timeZone = aboutData?.timeZone || "Asia/Makassar";
    const updateTime = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now);
      setPaluTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [aboutData]);

  const cardVariants = {
    hidden: { opacity: 0, y: deviceInfo.isMobile ? 15 : 25 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: deviceInfo.prefersReducedMotion ? 0.01 : 0.6,
        delay: deviceInfo.prefersReducedMotion ? 0 : i * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    }),
  };

  const portrait = aboutData?.portraitImage || "/assets/foto_closeup.jpg";
  const name = aboutData?.fullName || "Dareean Ahmad Raffi";
  const roleTag = pick("Informatics Engineering Student · Full-stack Developer", aboutData?.roleTag || "Mahasiswa Teknik Informatika · Full-stack Developer");
  const location = pick("Central Sulawesi, Indonesia", aboutData?.locationText || "Sulawesi Tengah, Indonesia");
  const philosophyHeading = pick("From pixels to people, but the road is not straight.", aboutData?.philosophyHeading || "Dari piksel ke orang, tapi jalannya tidak lurus.");
  const philosophyBio = pick("I am Dareean, an Informatics Engineering student at UNTAD. My days move between code, community, and the field: mentoring at Programming Tadulako, helping run I-FEST, and building the Green Generation showcase. Good technology, to me, is not the most advanced one, but the one people dare to use, criticize, and then improve again.", aboutData?.philosophyBio || "Saya Dareean, mahasiswa Teknik Informatika UNTAD. Hari-hari saya berpindah antara kode, komunitas, dan lapangan, mentoring di Programming Tadulako, mengurus I-FEST, membantu etalase Green Generation. Teknologi yang baik menurut saya bukan yang paling canggih, tapi yang berani dipakai, dikritik, lalu diperbaiki lagi.");
  const resumeUrl = aboutData?.resumeUrl || "/assets/CV-Rafi(English).pdf";
  const statusTag = pick("Remote Ready", "Siap Remote");
  const communityRoles = aboutData?.communityRoles || [
    { org: "Programming Tadulako", role: "Mentor Lead" },
    { org: "I-Fest 2026", role: "PIC" },
  ];
  const techStack = aboutData?.techStack || [
    { name: "Next.js 14", category: "Framework" },
    { name: "TypeScript", category: "Language" },
    { name: "React 19", category: "Library" },
    { name: "Tailwind CSS", category: "Styling" },
    { name: "Node.js", category: "Backend" },
    { name: "Prisma ORM", category: "Database" },
    { name: "QGIS", category: "Spatial" },
    { name: "Figma", category: "Design" },
    { name: "Python", category: "Language" },
    { name: "IoT / ESP32", category: "Hardware" },
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-section md:py-section-lg px-6 md:px-8 bg-canvas text-ink relative overflow-hidden"
    >
      <div className="max-w-container mx-auto">
        {/* Section Header */}
        <div className="mb-10 md:mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-primary/40" />
            <span className="text-micro-uppercase text-primary font-semibold tracking-wider font-mono">
              {pick("Profile & Craft", "Profil & Keahlian")}
            </span>
          </div>
          <GsapTypingHeading
            text={pick("Behind the Code", "Di Balik Kode")}
            as="h2"
            className="text-heading-2 md:text-display-lg text-charcoal font-semibold tracking-tight"
          />
          <p className="text-body-md text-slate mt-2 max-w-xl">
            {pick("A snapshot of my identity, engineering philosophy, location, community roots, and active technical stack.", "Potret singkat identitas, filosofi berkarya, lokasi, akar komunitas, dan stack teknis yang aktif kupakai.")}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          {/* ── Card 0: Editorial Portrait Card (Span 4) ── */}
          <motion.div
            custom={1}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={cardVariants}
            className="md:col-span-4 rounded-xl overflow-hidden bg-surface border border-hairline relative group shadow-elevation-1 flex flex-col justify-end min-h-[340px] md:min-h-[380px]"
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={portrait}
                alt={name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/90 via-ink-deep/30 to-transparent" />
            </div>

            {/* Content over portrait */}
            <div className="relative z-10 p-5 md:p-6 text-white">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-white/80">
                  {roleTag}
                </span>
              </div>
              <h3 className="text-heading-4 font-semibold text-white tracking-tight">
                {name}
              </h3>
              <p className="text-caption text-white/70 font-mono mt-0.5">
                {location}
              </p>
            </div>
          </motion.div>

          {/* ── Card 1: Core Bio & Philosophy (Span 8) ── */}
          <motion.div
            custom={2}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={cardVariants}
            className="md:col-span-8 rounded-xl bg-surface border border-hairline p-6 md:p-8 flex flex-col justify-between hover:border-hairline-strong transition-all duration-300 shadow-elevation-1"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-px bg-primary/60 inline-block" />
                <span className="text-micro-uppercase text-steel font-semibold tracking-wider font-mono">
                  {pick("Philosophy & Ethos", "Filosofi & Etos")}
                </span>
              </div>

              <h3 className="text-heading-3 text-charcoal font-semibold tracking-tight mb-4 leading-snug">
                {philosophyHeading}
              </h3>

              <p className="text-body-md text-slate leading-relaxed mb-4">
                {philosophyBio}
              </p>
            </div>

            <div className="pt-6 border-t border-hairline flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  window.open(resumeUrl, "_blank");
                  const link = document.createElement("a");
                  link.href = resumeUrl;
                  link.download = "Dareean_Resume.pdf";
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#535353] text-white text-button-md font-medium rounded-lg hover:bg-[#454545] transition-all duration-200 shadow-xs"
              >
                <Download size={15} />
                <span>{pick("Resume (PDF)", "CV (PDF)")}</span>
              </button>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2 bg-transparent text-charcoal text-button-md font-medium rounded-lg border border-hairline hover:bg-surface-soft transition-all duration-200"
              >
                {pick("Get in Touch", "Hubungi Saya")}
              </Link>
            </div>
          </motion.div>

          {/* ── Card 2: Live Location & Context (Span 4) ── */}
          <motion.div
            custom={3}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={cardVariants}
            className="md:col-span-4 rounded-xl bg-surface border border-hairline p-6 md:p-8 flex flex-col justify-between hover:border-hairline-strong transition-all duration-300 shadow-elevation-1"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-neutral-500" />
                  <span className="text-micro-uppercase text-steel font-semibold tracking-wider font-mono">
                    {pick("Base", "Basis")}
                  </span>
                </div>
                <div className="px-2.5 py-0.5 rounded bg-canvas border border-hairline text-steel text-[10px] font-medium font-mono uppercase tracking-wider">
                  <span>{statusTag}</span>
                </div>
              </div>

              <h3 className="text-heading-4 text-charcoal font-semibold mb-1">
                {pick("Central Sulawesi, Indonesia", "Sulawesi Tengah, Indonesia")}
              </h3>
              <p className="text-caption text-steel mb-6">
                {pick("GMT+8 (WITA)", "GMT+8 (WITA)")}
              </p>

              {/* Live Time Display */}
              <div className="p-4 rounded-lg bg-canvas border border-hairline">
                <div className="flex items-center gap-2 text-micro-uppercase text-steel font-semibold mb-1 font-mono">
                  <Clock className="w-3.5 h-3.5 text-steel" />
                  <span>{pick("Local Time", "Waktu Lokal")}</span>
                </div>
                <div className="text-heading-3 text-charcoal font-mono font-semibold tracking-tight">
                  {paluTime || "--:--:-- --"}
                </div>
              </div>
            </div>

            <p className="text-caption text-slate mt-6 leading-relaxed">
              {pick("Open for remote engineering roles and open-source initiatives.", "Terbuka untuk peran engineering remote dan inisiatif open-source.")}
            </p>
          </motion.div>

          {/* ── Card 3: Community & Leadership (Span 4) ── */}
          <motion.div
            custom={4}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={cardVariants}
            className="md:col-span-4 rounded-xl bg-surface border border-hairline p-6 md:p-8 flex flex-col justify-between hover:border-hairline-strong transition-all duration-300 shadow-elevation-1"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-4 h-4 text-neutral-600" />
                <span className="text-micro-uppercase text-steel font-semibold tracking-wider font-mono">
                  {pick("Community Roots", "Akar Komunitas")}
                </span>
              </div>

              <h3 className="text-heading-4 text-charcoal font-semibold mb-2">
                {pick("Empowering Tech Ecosystems", "Menghidupkan Ekosistem Teknologi")}
              </h3>

              <p className="text-body-sm text-slate leading-relaxed mb-4">
                {lang === "en" ? (<>Mentoring at <strong>Programming Tadulako</strong> and helping run <strong>I-FEST 2026</strong>.</>) : (<>Mentoring di <strong>Programming Tadulako</strong> dan mengurus <strong>I-FEST 2026</strong>.</>)}
              </p>

              <div className="space-y-2 mt-4">
                {communityRoles.map((cr, idx) => (
                  <div key={idx} className="flex items-center justify-between text-body-sm p-2.5 rounded bg-canvas border border-hairline">
                    <span className="text-charcoal font-medium">{cr.org}</span>
                    <span className="text-caption text-steel font-mono">{cr.role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-hairline">
              <Link
                href="/journey"
                className="group inline-flex items-center gap-2 text-button-md font-medium text-primary hover:text-primary-pressed transition-colors duration-200"
              >
                <span>{pick("Read Journey", "Baca Perjalanan")}</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </motion.div>

          {/* ── Card 4: Technical Stack & Tooling (Span 4) ── */}
          <motion.div
            custom={5}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={cardVariants}
            className="md:col-span-4 rounded-xl bg-surface border border-hairline p-6 md:p-8 flex flex-col justify-between hover:border-hairline-strong transition-all duration-300 shadow-elevation-1"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Code2 className="w-4 h-4 text-neutral-600" />
                <span className="text-micro-uppercase text-steel font-semibold tracking-wider font-mono">
                  {pick("Tooling & Stack", "Alat & Stack")}
                </span>
              </div>

              <h3 className="text-heading-4 text-charcoal font-semibold mb-2">
                {pick("Tech I Work With", "Teknologi yang Kupakai")}
              </h3>

              <p className="text-body-sm text-slate leading-relaxed mb-4">
                {pick("Selected technologies focused on type-safety, speed, and clean code.", "Teknologi pilihan yang fokus pada type-safety, kecepatan, dan kode yang bersih.")}
              </p>

              {/* Stack Chips with Vector Logos */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {techStack.map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-canvas border border-hairline text-charcoal text-[11px] font-mono hover:border-primary/40 hover:text-primary transition-all duration-200"
                  >
                    {DEFAULT_TECH_LOGOS[tech.name] || <Code2 className="w-3 h-3 text-steel" />}
                    <span className="font-medium text-charcoal">{tech.name}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-between text-caption text-steel">
              <span>{pick("Continuous exploration", "Terus bereksplorasi")}</span>
              <span className="font-mono">Next.js 14</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
