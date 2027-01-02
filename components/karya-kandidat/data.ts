/* Karya dengan screenshot dokumentasi nyata dari public/assets.
   I-FEST, BanuaManu, Saudagro, LARAS belum punya screenshot di aset,
   jadi tidak dipasangi gambar proyek lain. */
import { GGST_CROPPED } from "@/components/andreas/ggst-image";

export const KARYA = [
  {
    title: "Green Generation Sulteng",
    tag: "Organization Website",
    tagId: "Web Organisasi",
    desc: "A showcase for a Central Sulawesi environmental organization: activities, board members, and partners.",
    descId: "Etalase organisasi lingkungan Sulawesi Tengah, kegiatan, pengurus, dan mitra.",
    img: GGST_CROPPED, /* dipotong: angka 500+/50+/10K+ belum terverifikasi */
  },
  {
    title: "Medicflow",
    tag: "Clinical Platform",
    tagId: "Platform Klinis",
    desc: "Medical records and patient schedules in one clinical workflow.",
    descId: "Rekam medis dan jadwal pasien dalam satu alur kerja klinis.",
    img: "/assets/medicflow-showcase2.png",
    pos: "left top",
  },
  {
    title: "DreamPOS",
    tag: "Inventory Dashboard",
    tagId: "Dashboard Inventaris",
    desc: "Inventory and point-of-sale system keeping products, categories, and brands in view.",
    descId: "Sistem inventaris dan kasir, produk, kategori, dan merek terpantau.",
    img: "/assets/dreampos_showcase.jpeg",
    pos: "left top",
  },
  {
    title: "JasaKita",
    tag: "Local Marketplace",
    tagId: "Marketplace Lokal",
    desc: "Find services nearby, so local providers meet the customers closest to them.",
    descId: "Cari jasa di sekitar, penyedia lokal ketemu pelanggan terdekat.",
    img: "/assets/jasakita_showcase.png",
  },
  {
    title: "Sorot",
    tag: "Geospatial Reporting",
    tagId: "Pelaporan Geospasial",
    desc: "Citizen environmental reports mapped, so problem spots show up on the map.",
    descId: "Laporan lingkungan warga dipetakan, titik masalah terlihat di peta.",
    img: "/assets/sorot-dummy_showcase.png",
  },
  {
    title: "Personal Portfolio",
    titleId: "Portfolio Pribadi",
    tag: "Personal Site",
    tagId: "Situs Pribadi",
    desc: "A black-and-white personal site: work, writing, and an identity card.",
    descId: "Situs pribadi hitam putih, karya, tulisan, dan kartu identitas.",
    img: "/assets/dareean_web.png",
  },
];
