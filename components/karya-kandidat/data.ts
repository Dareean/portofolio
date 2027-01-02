/* Karya halaman utama, karya terbesar dulu (2 Jan 2027):
   I-FEST, BanuaManu, Saudagro, LARAS, lalu karya lain.
   Cover seragam di components/work-covers.ts urutan sama.
   Metadata tahun/peran/stack/status/tautan bukti untuk recruiter. */
import { GGST_CROPPED } from "@/components/andreas/ggst-image";

export type Karya = {
  title: string; titleId?: string; tag: string; tagId: string;
  desc: string; descId: string; img: string; pos?: string;
  year: string; role: string; roleId: string; stack: string;
  status: string; statusId: string; href: string;
  hrefLabel: string; hrefLabelId: string; caseHref?: string;
};

export const KARYA: Karya[] = [
  {
    title: "I-FEST 2026 — Digital Symphony",
    tag: "Festival Leadership", tagId: "Kepemimpinan Festival",
    desc: "A year-long informatics festival: 18 roadshow points, a five-branch competition arena, and a peak day at the UNTAD auditorium.",
    descId: "Festival informatika setahun penuh: roadshow 18 titik, Arena Kompetisi Digital lima cabang, dan Hari Puncak di Auditorium UNTAD.",
    img: "", year: "2026",
    role: "PIC / Project Lead · HMTI UNTAD", roleId: "PIC / Project Lead · HMTI UNTAD",
    stack: "Leadership · Vue · Laravel",
    status: "Completed · live archive", statusId: "Selesai · arsip live",
    href: "https://ifestuntad.my.id/", hrefLabel: "Live site", hrefLabelId: "Situs live",
    caseHref: "/case-study#ifest",
  },
  {
    title: "BanuaManu — Smart Coop",
    tag: "Smart Coop IoT", tagId: "Smart Coop IoT",
    desc: "Coop monitoring for layer-hen farmers, with a beginner flow: register yourself, pair a device by QR, see readings on your phone.",
    descId: "Pemantauan kandang ayam petelur, flow pemula: daftar sendiri, sambung alat lewat QR, lihat data dari HP.",
    img: "", year: "2026",
    role: "Co-builder, web & product flow · Tim Kasubi", roleId: "Co-builder web & flow produk · Tim Kasubi",
    stack: "Next.js · IoT telemetry",
    status: "Live · still developing", statusId: "Live · terus dikembangkan",
    href: "https://banuamanu.id", hrefLabel: "Live site", hrefLabelId: "Situs live",
    caseHref: "/case-study#banuamanu",
  },
  {
    title: "Saudagro Palu",
    tag: "Agri Supply Chain", tagId: "Rantai Pasok Pangan",
    desc: "Connecting corn farmers with layer-hen farmers in Central Sulawesi, with open prices and recorded payments.",
    descId: "Menghubungkan petani jagung dengan peternak ayam petelur di Sulawesi Tengah, harga terbuka dan pembayaran tercatat.",
    img: "", year: "2026",
    role: "Co-founder & Technology Officer", roleId: "Co-founder & Technology Officer",
    stack: "Next.js · Supabase",
    status: "Live showcase", statusId: "Etalase live",
    href: "https://saudagro.vercel.app", hrefLabel: "Live site", hrefLabelId: "Situs live",
  },
  {
    title: "LARAS — Learn Kaili",
    tag: "Language Learning", tagId: "Belajar Bahasa",
    desc: "Learning the Kaili language with real recorded voices, built with the Buras Team. BRIDA innovation competition, Harapan I.",
    descId: "Belajar bahasa Kaili dengan suara rekaman asli, dibangun bersama Buras Team. Lomba inovasi BRIDA, Harapan I.",
    img: "", year: "2026",
    role: "Team project · Buras Team", roleId: "Proyek tim · Buras Team",
    stack: "Web · Kaili voice audio",
    status: "Awarded · Harapan I", statusId: "Penghargaan · Harapan I",
    href: "#prestasi", hrefLabel: "See certificate", hrefLabelId: "Lihat sertifikat",
  },
  {
    title: "Green Generation Sulteng",
    tag: "Organization Website", tagId: "Web Organisasi",
    desc: "A showcase for a Central Sulawesi environmental organization: activities, board members, and partners.",
    descId: "Etalase organisasi lingkungan Sulawesi Tengah, kegiatan, pengurus, dan mitra.",
    img: GGST_CROPPED, year: "2026",
    role: "Media & information coordinator · builder", roleId: "Koordinator media informasi · builder",
    stack: "Next.js · Supabase",
    status: "Live", statusId: "Live",
    href: "https://green-generation-sulteng-omega.vercel.app", hrefLabel: "Live site", hrefLabelId: "Situs live",
  },
  {
    title: "Medicflow",
    tag: "Clinical Platform", tagId: "Platform Klinis",
    desc: "Medical records and patient schedules in one clinical workflow.",
    descId: "Rekam medis dan jadwal pasien dalam satu alur kerja klinis.",
    img: "/assets/medicflow-showcase2.png", pos: "left top", year: "2025",
    role: "Builder", roleId: "Builder", stack: "Web platform",
    status: "Prototype · code public", statusId: "Prototipe · kode publik",
    href: "https://github.com/Dareean/Medical-Record", hrefLabel: "GitHub", hrefLabelId: "GitHub",
  },
  {
    title: "DreamPOS",
    tag: "Inventory Dashboard", tagId: "Dashboard Inventaris",
    desc: "Inventory and point-of-sale system keeping products, categories, and brands in view.",
    descId: "Sistem inventaris dan kasir, produk, kategori, dan merek terpantau.",
    img: "/assets/dreampos_showcase.jpeg", pos: "left top", year: "2023",
    role: "Builder", roleId: "Builder", stack: "PHP · MySQL · Bootstrap",
    status: "Code public", statusId: "Kode publik",
    href: "https://github.com/Dareean/dreampos", hrefLabel: "GitHub", hrefLabelId: "GitHub",
  },
  {
    title: "JasaKita",
    tag: "Local Marketplace", tagId: "Marketplace Lokal",
    desc: "Find services nearby, so local providers meet the customers closest to them.",
    descId: "Cari jasa di sekitar, penyedia lokal ketemu pelanggan terdekat.",
    img: "/assets/jasakita_showcase.png", year: "2025",
    role: "UI/UX design", roleId: "Desain UI/UX", stack: "Figma prototype",
    status: "Design prototype", statusId: "Prototipe desain",
    href: "https://www.figma.com/proto/JwXmVMkU9HF5rSb8mN9b68/JasaKita", hrefLabel: "Figma prototype", hrefLabelId: "Prototipe Figma",
  },
  {
    title: "Sorot",
    tag: "Geospatial Reporting", tagId: "Pelaporan Geospasial",
    desc: "Citizen environmental reports mapped, so problem spots show up on the map.",
    descId: "Laporan lingkungan warga dipetakan, titik masalah terlihat di peta.",
    img: "/assets/sorot-dummy_showcase.png", year: "2025",
    role: "Builder", roleId: "Builder", stack: "Mobile · web · maps",
    status: "Code public", statusId: "Kode publik",
    href: "https://github.com/Dareean/sorot_app", hrefLabel: "GitHub", hrefLabelId: "GitHub",
  },
  {
    title: "Personal Portfolio",
    titleId: "Portfolio Pribadi",
    tag: "Personal Site", tagId: "Situs Pribadi",
    desc: "This site: a blocky pixel sky, scroll-typed slogan, work evidence, and an identity card.",
    descId: "Situs ini: langit pixel blocky, slogan diketik mengikuti scroll, bukti karya, dan kartu identitas.",
    img: "/assets/dareean_web.png", year: "2025–2026",
    role: "Designer & builder", roleId: "Designer & builder", stack: "Next.js · Framer Motion",
    status: "Live · you are here", statusId: "Live · kamu di sini",
    href: "https://www.dmardin.id/", hrefLabel: "Live site", hrefLabelId: "Situs live",
  },
];
