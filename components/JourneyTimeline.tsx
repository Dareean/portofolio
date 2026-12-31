"use client";

import { useRef, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import { JOURNEY_ITEMS } from "@/lib/data";
import { Rocket, Code, GraduationCap, Trophy, Briefcase, Users } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "@/lib/i18n";

/* Item perjalanan aslinya Inggris di lib/data; versi Indonesianya di sini. */
const JOURNEY_ID: Record<number, { title: string; description: string }> = {
  1: { title: "Mulai Perjalanan Development", description: "Mulai belajar web development, mengenal dasar HTML, CSS, dan JavaScript." },
  2: { title: "Magang Pertama", description: "Selesai magang pertama di PT. Educa Studio sebagai web programmer." },
  3: { title: "Trainee Program Teaching Factory", description: "Ditugaskan mengikuti Program Teaching Factory di PT. Educa Studio, Gamelab Indonesia sebagai web programmer." },
  4: { title: "Mulai Tahun Pertama Kuliah", description: "Mulai tahun pertama kuliah, jurusan Teknik Informatika." },
  5: { title: "Pertama Kali Lomba Beregu", description: "Ikut lomba tingkat kampus kategori Desain UI/UX." },
  6: { title: "Programming Tadulako", description: "Bergabung komunitas pemrograman untuk mengasah kemampuan programming." },
  7: { title: "Green Generation Sulawesi Tengah", description: "Ikut program komunitas hijau untuk menumbuhkan kepedulian pada isu lingkungan." },
  8: { title: "Inovasi Keselamatan Jalan: Proyek Helm Pintar (Guard Riders)", description: "Berkolaborasi merancang helm pintar untuk keselamatan jalan; lolos ke final lomba." },
};

const TYPE_ID: Record<string, string> = {
  milestone: "tonggak",
  project: "proyek",
  education: "pendidikan",
  award: "penghargaan",
  experience: "pengalaman",
  community: "komunitas",
};

const typeIcons: Record<string, React.ReactNode> = {
  milestone: <Rocket className="w-4 h-4 text-neutral-400" />,
  project: <Code className="w-4 h-4 text-neutral-400" />,
  education: <GraduationCap className="w-4 h-4 text-neutral-400" />,
  award: <Trophy className="w-4 h-4 text-neutral-400" />,
  experience: <Briefcase className="w-4 h-4 text-neutral-400" />,
  community: <Users className="w-4 h-4 text-neutral-400" />,
};

const typeColors: Record<string, string> = {
  milestone: "border-neutral-400/50",
  project: "border-neutral-400/50",
  education: "border-neutral-400/50",
  award: "border-neutral-400/50",
  experience: "border-neutral-400/50",
  community: "border-neutral-400/50",
};

export default function JourneyTimeline() {
  const { lang, pick } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  // Sort by date ascending (oldest first)
  const sortedJourney = [...JOURNEY_ITEMS].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  // GSAP ScrollTrigger Animations
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Header animation
      if (headerRef.current) {
        gsap.fromTo(headerRef.current,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            }
          }
        );
      }

      // Timeline items alternating animation
      if (timelineRef.current) {
        const timelineItems = timelineRef.current.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, index) => {
          const direction = index % 2 === 0 ? -80 : 80;
          gsap.fromTo(item,
            { opacity: 0, x: direction },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: item,
                start: "top 85%",
                toggleActions: "play none none reverse",
              }
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-16">
      {/* Section Header (GSAP animated) */}
      <div ref={headerRef} className="mb-12 sm:mb-16 md:mb-20 max-w-2xl">
        <span className="text-off-white/40 text-xs sm:text-sm tracking-widest uppercase mb-3 sm:mb-4 block">
          {pick("The Road So Far", "Jalan yang Sudah Dilewati")}
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-off-white mb-3 sm:mb-4">
          {pick("Journey", "Perjalanan")}
        </h2>
        <p className="text-off-white/60 text-sm sm:text-base md:text-lg">
          {pick("Not everything goes up. Some things are finished, some are still waiting for an answer, and some only show their use much later.", "Tidak semuanya naik. Ada yang selesai, ada yang masih ditunggu jawabannya, dan ada yang baru terasa gunanya belakangan.")}
        </p>
      </div>

      {/* Timeline (GSAP animated) */}
      <div ref={timelineRef} className="relative max-w-3xl mx-auto">
        {/* Center Line */}
        <div className="absolute left-6 sm:left-8 md:left-1/2 top-0 bottom-0 w-px bg-off-white/10 md:-translate-x-px" />

        {/* Start Point - The Beginning */}
        <motion.div
          className="timeline-item relative flex items-center mb-10 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="absolute left-6 sm:left-8 md:left-1/2 -translate-x-1/2 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-off-white/10 border border-off-white/20 flex items-center justify-center">
            <span className="text-off-white/60 text-[10px] sm:text-xs">✦</span>
          </div>
          <span className="ml-14 sm:ml-16 md:ml-0 md:absolute md:left-1/2 md:translate-x-8 text-off-white/40 text-xs sm:text-sm tracking-widest uppercase">
            {pick("The Beginning", "Awalnya")}
          </span>
        </motion.div>

        {sortedJourney.map((item, index) => (
          <div
            key={item.id}
            className={`timeline-item relative flex items-start gap-4 sm:gap-6 md:gap-8 mb-10 sm:mb-12 md:mb-16 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Timeline Node */}
            <div className="absolute left-6 sm:left-8 md:left-1/2 -translate-x-1/2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-void-black border-2 border-off-white/40 z-10" />

            {/* Content Card */}
            <div
              className={`ml-12 sm:ml-14 md:ml-0 md:w-[calc(50%-2rem)] p-4 sm:p-5 md:p-6 bg-off-white/5 border ${
                typeColors[item.type]
              } hover:bg-off-white/10 transition-colors duration-300`}
            >
              {/* Date & Type */}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{typeIcons[item.type]}</span>
                <span className="text-off-white/40 font-mono text-sm">
                  {new Date(item.date).toLocaleDateString(lang === "en" ? "en-US" : "id-ID", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
                <span className="text-off-white/30 text-xs uppercase tracking-widest">
                  {lang === "en" ? item.type : TYPE_ID[item.type] ?? item.type}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-lg sm:text-xl md:text-2xl text-off-white mb-1.5 sm:mb-2">
                {lang === "en" ? item.title : JOURNEY_ID[item.id]?.title ?? item.title}
              </h3>

              {/* Description */}
              <p className="text-off-white/60 text-xs sm:text-sm leading-relaxed">
                {lang === "en" ? item.description : JOURNEY_ID[item.id]?.description ?? item.description}
              </p>
            </div>
          </div>
        ))}

        {/* End Point - Will Keep Going */}
        <motion.div
          className="timeline-item relative flex items-center justify-center"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="absolute left-6 sm:left-8 md:left-1/2 -translate-x-1/2 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-off-white text-void-black flex items-center justify-center">
            <span className="text-xs sm:text-sm">→</span>
          </div>
          <span className="ml-14 sm:ml-16 md:ml-0 md:absolute md:left-1/2 md:translate-x-8 text-off-white text-xs sm:text-sm tracking-widest uppercase font-medium">
            {pick("Will Keep Going...", "Terus Jalan...")}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
