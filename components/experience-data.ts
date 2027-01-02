/* Data Experience tiga jalur (produksi, 2 Jan 2027 malam).
   Organisasi, startup, lomba/riset/pengakuan — di dalam jalur urut
   terbaru dulu. Judul/tanggal diselaraskan audit LinkedIn di titik
   yang tidak bertabrakan fakta. RINOYA tidak ditampilkan. */
import { PRESTASI_IMG } from "@/components/prestasi-images";
import { banua_dashboard, ifest_puncak, gg_site, saudagro_logo } from "@/components/experience-images";

export type LaneId = "org" | "build" | "recog";
export type Entry = {
  lane: LaneId; when: string; whenId: string; role: string; roleId: string;
  org: string; note: string; noteId: string; img?: string; alt?: string;
  links?: { href: string; label: string }[];
};
export const LANES: { id: LaneId; no: string; name: string; nameId: string; desc: string; descId: string }[] = [
  { id: "org", no: "01", name: "Organisation & leadership", nameId: "Organisasi & kepemimpinan",
    desc: "People and agendas I was trusted to carry.", descId: "Orang dan agenda yang dipercayakan kepadaku." },
  { id: "build", no: "02", name: "Startup & building", nameId: "Startup & membangun",
    desc: "Products and systems that had to work for real users.", descId: "Produk dan sistem yang harus jalan untuk pengguna nyata." },
  { id: "recog", no: "03", name: "Competitions, research & recognition", nameId: "Lomba, riset & pengakuan",
    desc: "Work that was judged, presented, or awarded.", descId: "Karya yang dinilai, dipresentasikan, atau diberi penghargaan." },
];
export const ENTRIES: Entry[] = [
  { lane: "org", when: "Oct 2025 · peak 3 Dec 2026", whenId: "Okt 2025 · puncak 3 Des 2026",
    role: "PIC / Project Lead", roleId: "PIC / Project Lead", org: "I-FEST · HMTI UNTAD",
    note: "A year of other people's schedules: roadshow to 18 points, Arena Kompetisi Digital with five branches, then Hari Puncak at Auditorium UNTAD.",
    noteId: "Setahun mengurus jadwal orang lain: roadshow ke 18 titik, Arena Kompetisi Digital lima cabang, lalu Hari Puncak di Auditorium UNTAD.",
    img: ifest_puncak, alt: "Hari Puncak I-FEST 2026",
    links: [{ href: "https://ifestuntad.my.id/", label: "ifestuntad.my.id" }, { href: "/case-study#ifest", label: "Case study" }] },
  { lane: "org", when: "2026", whenId: "2026",
    role: "Media & Information Coordinator", roleId: "Koordinator Media & Informasi", org: "Green Generation Sulawesi Tengah",
    note: "Runs the chapter's public information — mostly checking facts before posting — and built its showcase site.",
    noteId: "Mengurus informasi publik chapter-nya — kebanyakan mengecek fakta sebelum posting — dan membangun situs etalasenya.",
    img: gg_site, alt: "Green Generation Sulawesi Tengah website",
    links: [{ href: "https://green-generation-sulteng-omega.vercel.app", label: "Live site" }, { href: "https://www.instagram.com/greengnsulteng/", label: "@greengnsulteng" }] },
  { lane: "org", when: "Jan–Jun 2026", whenId: "Jan–Jun 2026",
    role: "Lead Mentor", roleId: "Lead Mentor", org: "Programming Tadulako · HammerCode Palu",
    note: "Where a lot of this started: mentoring new programmers, community front-end work, Medicflow.",
    noteId: "Di sinilah banyak hal ini mulai: membimbing programmer baru, kerja front-end komunitas, Medicflow.",
    img: "/assets/medicflow-showcase.png", alt: "Medicflow showcase",
    links: [{ href: "https://github.com/Dareean/Medical-Record", label: "GitHub" }] },
  { lane: "build", when: "22 Dec 2026 demo", whenId: "demo 22 Des 2026",
    role: "Tim Kasubi · SEED incubator", roleId: "Tim Kasubi · inkubator SEED", org: "BanuaManu",
    note: "Smart-coop tooling for layer farmers. My rule for the beginner flow: nobody types an IP address.",
    noteId: "Alat smart coop untuk peternak ayam petelur. Aturanku untuk flow pemula: tidak ada yang mengetik alamat IP.",
    img: banua_dashboard, alt: "BanuaManu dashboard",
    links: [{ href: "https://banuamanu.id", label: "banuamanu.id" }, { href: "/case-study#banuamanu", label: "Case study" }] },
  { lane: "build", when: "Jun 2026—now", whenId: "Jun 2026—sekarang",
    role: "Co-founder & Technology Officer", roleId: "Co-founder & Technology Officer", org: "Saudagro Palu",
    note: "Still being built, on purpose slowly: corn farmers one side, layer farmers the other, me on product.",
    noteId: "Masih dibangun, sengaja pelan: petani jagung di satu sisi, peternak di sisi lain, aku di sisi produk.",
    img: saudagro_logo, alt: "Saudagro Palu logo",
    links: [{ href: "https://saudagro.vercel.app", label: "saudagro.vercel.app" }, { href: "https://www.instagram.com/saudagro.plw/", label: "@saudagro.plw" }] },
  { lane: "build", when: "Jul–Nov 2026", whenId: "Jul–Nov 2026",
    role: "Business Services Intern · Excellent", roleId: "Business Services Intern · Sangat Baik", org: "PT Telkom Indonesia",
    note: "Four months of field work. What I can say publicly stays general; how big systems actually run does not fit in a label.",
    noteId: "Empat bulan praktek kerja lapangan. Yang bisa kuceritakan publik tetap umum; cara sistem besar berjalan memang tidak muat dalam label.",
    img: PRESTASI_IMG["sertifikat-telkom"], alt: "Telkom internship certificate",
    links: [{ href: "/#prestasi", label: "Certificate" }] },
  { lane: "build", when: "Jun–Oct 2026", whenId: "Jun–Okt 2026",
    role: "Lead Front-End Developer", roleId: "Lead Front-End Developer", org: "I-FEST · HMTI UNTAD",
    note: "Before that, Front-End & UI/UX May–Jul 2026. The unglamorous side: pages that load, links that work.",
    noteId: "Sebelumnya Front-End & UI/UX Mei–Jul 2026. Sisi tidak glamornya: halaman termuat, tautan jalan.",
    links: [{ href: "https://hmti-untad.com", label: "hmti-untad.com" }] },
  { lane: "build", when: "Feb–Sep 2023", whenId: "Feb–Sep 2023",
    role: "Web Development Intern", roleId: "Web Development Intern", org: "Gamelab Indonesia",
    note: "The earliest line here — first time building web things for someone else's deadline.",
    noteId: "Baris paling awal di sini — pertama kali membangun web untuk tenggat orang lain." },
  { lane: "recog", when: "Dec 2026", whenId: "Des 2026",
    role: "3rd Winner, Putra", roleId: "Pemenang 3 Putra", org: "Duta UNTAD",
    note: "University ambassador. Proker “Mimpi adalah Kunci” — small, monthly, continuable by the next Duta.",
    noteId: "Duta universitas. Proker “Mimpi adalah Kunci” — kecil, bulanan, bisa dilanjutkan Duta berikutnya.",
    img: PRESTASI_IMG["foto-duta"], alt: "Duta UNTAD sash",
    links: [{ href: "/#prestasi", label: "Certificate" }] },
  { lane: "recog", when: "8–16 Nov 2026", whenId: "8–16 Nov 2026",
    role: "Research Trainee", roleId: "Research Trainee", org: "Fuzhou University, China",
    note: "One of five UNTAD delegates. With Farrel, a bilingual survey on how students use AI to learn, presented at the lab on 15 Nov.",
    noteId: "Satu dari lima delegasi UNTAD. Bersama Farrel, survei dwibahasa cara mahasiswa memakai AI untuk belajar, dipresentasikan di lab 15 Nov.",
    img: PRESTASI_IMG["foto-fuzhou"], alt: "Fuzhou closing photo",
    links: [{ href: "https://untad.ac.id/en/2026/11/tim-mahasiswa-universitas-tadulako-ikuti-student-research-training-2026-di-fuzhou-university-tiongkok/", label: "UNTAD coverage" },
            { href: "https://spsdlab.fzu.edu.cn/info/1069/1326.htm", label: "Fuzhou University" }] },
  { lane: "recog", when: "Aug 2026", whenId: "Agu 2026",
    role: "DIGICAKRA · Top 10 & Harapan I", roleId: "DIGICAKRA · Top 10 & Harapan I", org: "Lomba Inovasi Daerah BRIDA · Buras Team",
    note: "Digital-payment innovation with Claudya and Naufal. The argument about what to build first is the part I remember.",
    noteId: "Inovasi digitalisasi pembayaran bersama Claudya dan Naufal. Perdebatan apa yang dibangun duluan adalah bagian yang kuingat.",
    img: PRESTASI_IMG["piagam-brida"], alt: "BRIDA Harapan I certificate",
    links: [{ href: "/#prestasi", label: "Certificate" }] },
];
export const byLane = (id: LaneId) => ENTRIES.filter((e) => e.lane === id);

