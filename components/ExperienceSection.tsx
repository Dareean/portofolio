"use client";
/* Experience sebelum Work (keputusan user 2 Jan 2027 malam):
   kandidat 2 natural — teks mengalir asimetri tanpa card, blocky
   santai sebagai gugus pixel kecil, urut terbaru dulu, visual
   dokumentasi asli + tautan media/bukti resmi per entri, Fuzhou
   eksplisit tanpa menonjolkan angka responden. Jabatan, lomba,
   SEED masuk; sertifikat tetap di Achievements. RINOYA tidak
   ditampilkan. Hero tidak disentuh. */
import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { PRESTASI_IMG } from "@/components/prestasi-images";
import { banua_dashboard, ifest_puncak, gg_site, saudagro_logo } from "@/components/experience-images";

const BLUES = ["#1d4ed8","#2563eb","#3b82f6","#60a5fa","#93c5fd"];

type Cat = "lead" | "build" | "recog";
type Item = { cat: Cat; when: string; whenId: string; role: string; roleId: string; org: string; note: string; noteId: string; tag: string; tagId: string };

const ITEMS: Item[] = [
  { cat:"lead", when:"2026 · peak 3 Dec 2026", whenId:"2026 · puncak 3 Des 2026", role:"PIC / Project Lead", roleId:"PIC / Project Lead", org:"I-FEST · HMTI UNTAD", note:"Led the festival year: roadshow, Arena Kompetisi Digital, and Hari Puncak.", noteId:"Memimpin tahun festival: roadshow, Arena Kompetisi Digital, dan Hari Puncak.", tag:"Leadership", tagId:"Kepemimpinan" },
  { cat:"build", when:"Jun 2026—now", whenId:"Jun 2026—sekarang", role:"Co-founder & Technology Officer", roleId:"Co-founder & Technology Officer", org:"Saudagro Palu", note:"Building the product side of a fairer local food supply chain.", noteId:"Membangun sisi produk rantai pasok pangan lokal yang lebih adil.", tag:"Venture", tagId:"Venture" },
  { cat:"build", when:"2026 · demo 22 Dec 2026", whenId:"2026 · demo 22 Des 2026", role:"Tim Kasubi · SEED incubator", roleId:"Tim Kasubi · inkubator SEED", org:"BanuaManu", note:"Co-built the web and beginner flow for smart-coop farmers.", noteId:"Ikut membangun web dan flow pemula untuk peternak smart coop.", tag:"SEED", tagId:"SEED" },
  { cat:"build", when:"May 2026—now", whenId:"Mei 2026—sekarang", role:"Front-End Developer", roleId:"Front-End Developer", org:"HMTI UNTAD", note:"Building and maintaining student-association web surfaces.", noteId:"Membangun dan merawat permukaan web himpunan.", tag:"Engineering", tagId:"Engineering" },
  { cat:"lead", when:"2026", whenId:"2026", role:"Media & Information Coordinator", roleId:"Koordinator Media & Informasi", org:"Green Generation Sulawesi Tengah", note:"Runs the chapter's public information and built its showcase site.", noteId:"Mengurus informasi publik chapter dan membangun situs etalasenya.", tag:"Community", tagId:"Komunitas" },
  { cat:"build", when:"Jul—Nov 2026", whenId:"Jul—Nov 2026", role:"Intern · Excellent", roleId:"Magang · Sangat Baik", org:"PT Telkom Indonesia", note:"Field-work internship, closed with an Excellent result.", noteId:"Praktek kerja lapangan, ditutup dengan hasil Sangat Baik.", tag:"Internship", tagId:"Magang" },
  { cat:"recog", when:"Aug 2026", whenId:"Agu 2026", role:"Harapan I · Regional Innovation Competition", roleId:"Harapan I · Lomba Inovasi Daerah", org:"BRIDA · Buras Team / LARAS", note:"Digital-payment innovation with Claudya and Naufal.", noteId:"Inovasi digitalisasi pembayaran bersama Claudya dan Naufal.", tag:"Competition", tagId:"Lomba" },
  { cat:"recog", when:"2026", whenId:"2026", role:"3rd Winner, Putra", roleId:"Pemenang 3 Putra", org:"Duta UNTAD", note:"University ambassador; proker “Mimpi adalah Kunci”.", noteId:"Duta universitas; proker “Mimpi adalah Kunci”.", tag:"Ambassador", tagId:"Duta" },
  { cat:"recog", when:"Nov 2026", whenId:"Nov 2026", role:"Research Training", roleId:"Research Training", org:"Fuzhou University, China", note:"One of five UNTAD student delegates. With Farrel, I ran a bilingual survey on how students use AI to learn, then presented the paper at the Fuzhou University lab.", noteId:"Satu dari lima delegasi mahasiswa UNTAD. Bersama Farrel, aku menjalankan survei dwibahasa tentang cara mahasiswa memakai AI untuk belajar, lalu mempresentasikan makalahnya di lab Fuzhou University.", tag:"Research", tagId:"Riset" },
  { cat:"lead", when:"2025—2026", whenId:"2025—2026", role:"Front-end contributor & mentor", roleId:"Kontributor front-end & mentor", org:"HammerCode Palu · Programming Tadulako", note:"Community building, Medicflow work, and mentoring new programmers.", noteId:"Membangun komunitas, karya Medicflow, dan membimbing programmer baru.", tag:"Community", tagId:"Komunitas" },
];

function Head() {
  const { pick } = useLang();
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#2563eb]">{pick("Experience","Pengalaman")}</p>
      <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-black md:text-6xl">
        {pick("Roles I have ","Peran yang sudah ")}<span className="text-[#2563eb]">{pick("carried","kupegang")}</span>
      </h2>
      <p className="mt-4 max-w-xl text-[15px] font-medium leading-relaxed text-neutral-600">
        {pick("Leadership, building, competitions, and field experience — before the work itself. Certificates live below in Achievements.","Kepemimpinan, membangun produk, lomba, dan pengalaman lapangan — sebelum karyanya. Sertifikatnya ada di bawah, di Achievements.")}
      </p>
    </div>
  );
}
function Meta({ k }: { k: Item }) {
  const { pick } = useLang();
  return <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#2563eb]"><span className="h-2.5 w-2.5 rounded-[2px] bg-[#2563eb]" aria-hidden />{pick(k.tag,k.tagId)} · {pick(k.when,k.whenId)}</span>;
}
const STORY: Record<string, { size: "big"|"normal"|"aside"; note: string; noteId: string }> = {
  "I-FEST · HMTI UNTAD": { size:"big", note:"A year of other people's schedules. Roadshow to 18 points, Arena Kompetisi Digital with five branches, then one peak day where my job was mostly to stay out of the committee's way.", noteId:"Setahun mengurus jadwal orang lain. Roadshow ke 18 titik, Arena Kompetisi Digital lima cabang, lalu satu hari puncak di mana tugasku kebanyakan minggir dari jalan panitia." },
  "Saudagro Palu": { size:"big", note:"Still being built, on purpose slowly. Corn farmers on one side, layer farmers on the other, and me on the product side trying not to promise what the field has not proven yet.", noteId:"Masih dibangun, sengaja pelan. Petani jagung di satu sisi, peternak ayam petelur di sisi lain, aku di sisi produk sambil berusaha tidak menjanjikan yang belum dibuktikan lapangan." },
  "BanuaManu": { size:"normal", note:"Smart-coop tooling with Tim Kasubi in the SEED incubator. My rule for the beginner flow was simple: nobody types an IP address.", noteId:"Alat smart coop bareng Tim Kasubi di inkubator SEED. Aturanku untuk flow pemula sederhana: tidak ada yang mengetik alamat IP." },
  "HMTI UNTAD": { size:"normal", note:"The unglamorous side of the association: pages that have to load, links that have to work, before anyone talks about design.", noteId:"Sisi himpunan yang tidak glamor: halaman harus termuat, tautan harus jalan, sebelum ada yang bicara soal desain." },
  "Green Generation Sulawesi Tengah": { size:"normal", note:"I run the chapter's public information, which mostly means checking facts before posting them. The showcase site came out of that same habit.", noteId:"Aku mengurus informasi publik chapter-nya, yang kebanyakan berarti mengecek fakta sebelum memposting. Situs etalasenya lahir dari kebiasaan yang sama." },
  "PT Telkom Indonesia": { size:"normal", note:"Four months of field work, closed Excellent. What I can say publicly stays general; what I learned about how big systems actually run does not fit in a label anyway.", noteId:"Empat bulan praktek kerja lapangan, ditutup Sangat Baik. Yang bisa kuceritakan publik tetap umum; yang kupelajari soal cara sistem besar benar-benar berjalan memang tidak muat dalam label." },
  "BRIDA · Buras Team / LARAS": { size:"aside", note:"Harapan I for digital-payment innovation, with Claudya and Naufal. The certificate is below; the argument about what to build first is the part I remember.", noteId:"Harapan I inovasi digitalisasi pembayaran, bersama Claudya dan Naufal. Sertifikatnya di bawah; perdebatan soal apa yang dibangun duluan adalah bagian yang kuingat." },
  "Duta UNTAD": { size:"aside", note:"3rd Winner Putra. My proker is “Mimpi adalah Kunci” — small, monthly, and built so the next Duta can continue it without me.", noteId:"Pemenang 3 Putra. Prokerku “Mimpi adalah Kunci” — kecil, bulanan, dan dibuat supaya Duta berikutnya bisa melanjutkannya tanpaku." },
  "Fuzhou University, China": { size:"normal", note:"One of five UNTAD student delegates at the Student Research Training, 8–16 Nov 2026. With Farrel, I built a bilingual English–Indonesian survey on how students use AI to learn, gathered answers from Fuzhou University and UNTAD Informatics students, and presented the paper at the lab on 15 Nov. The difference was not only the tools people reached for, but how platform access and subscription cost shaped the habit. First time my Japanese and half-finished Mandarin had to work in the same week.", noteId:"Satu dari lima delegasi mahasiswa UNTAD di Student Research Training, 8–16 Nov 2026. Bersama Farrel, aku membuat survei dwibahasa Inggris–Indonesia tentang cara mahasiswa memakai AI untuk belajar, mengumpulkan jawaban dari mahasiswa Fuzhou University dan Teknik Informatika UNTAD, lalu mempresentasikan makalahnya di lab pada 15 Nov. Bedanya bukan cuma alat yang dipilih, tapi juga bagaimana akses platform dan biaya langganan membentuk kebiasaannya. Pertama kali bahasa Jepangku dan Mandarin yang belum selesai harus bekerja di minggu yang sama." },
  "HammerCode Palu · Programming Tadulako": { size:"aside", note:"Where a lot of this started: community front-end work, Medicflow, and mentoring people who were where I was a year earlier.", noteId:"Di sinilah banyak hal ini mulai: kerja front-end komunitas, Medicflow, dan membimbing orang yang setahun lalu ada di posisiku." },
};

/* V2 dilonggarkan lagi 2 Jan 2027: user bilang card-cardnya AI slop,
   konsep blocky santai saja. Tidak ada kotak, bingkai, bayangan, atau
   tulang timeline kaku. Teks mengalir seperti cerita: lebar dan geser
   tiap entri beda-beda, jeda vertikal tidak seragam, pixel hanya
   muncul sebagai gugus kecil santai di sela teks. */
const FLOW = [
  { shift:"md:ml-0",    width:"max-w-2xl", gap:"pb-16 md:pb-24", px:5 },
  { shift:"md:ml-[22%]",width:"max-w-xl",  gap:"pb-10 md:pb-14", px:3 },
  { shift:"md:ml-[8%]", width:"max-w-lg",  gap:"pb-12 md:pb-20", px:2 },
  { shift:"md:ml-[34%]",width:"max-w-md",  gap:"pb-8 md:pb-12",  px:4 },
  { shift:"md:ml-[14%]",width:"max-w-xl",  gap:"pb-14 md:pb-20", px:2 },
  { shift:"md:ml-[40%]",width:"max-w-md",  gap:"pb-10 md:pb-16", px:3 },
  { shift:"md:ml-[6%]", width:"max-w-md",  gap:"pb-8 md:pb-10",  px:2 },
  { shift:"md:ml-[28%]",width:"max-w-md",  gap:"pb-12 md:pb-16", px:3 },
  { shift:"md:ml-[12%]",width:"max-w-md",  gap:"pb-8 md:pb-12",  px:2 },
  { shift:"md:ml-[24%]",width:"max-w-lg",  gap:"pb-4",           px:4 },
];

function PixelCluster({ n, seed }: { n: number; seed: number }) {
  return (
    <span className="mb-3 flex items-end gap-1.5" aria-hidden>
      {Array.from({ length: n }).map((_, j) => (
        <span key={j} className="block rounded-[2px]"
          style={{ background: BLUES[(seed + j) % 5], width: 8 + ((seed + j * 3) % 3) * 4, height: 8 + ((seed + j * 3) % 3) * 4, opacity: 1 - j * 0.16 }} />
      ))}
    </span>
  );
}

/* Urutan V2: terbaru dulu (keputusan user 2 Jan 2027 malam), berdasarkan
   tonggak terakhir tiap peran — demo BanuaManu 22 Des, Duta Des (foto
   selempang 18 Des, bulan resmi belum terkonfirmasi), puncak I-FEST 3 Des,
   Fuzhou Nov, Telkom selesai Nov, BRIDA Agu, lalu peran berjalan Saudagro
   (Jun—sekarang) dan HMTI (Mei—sekarang), Green Generation 2026 (bulan
   mulai belum terverifikasi), HammerCode 2025—2026 paling lama. */
const V2_ORDER = [
  "BanuaManu",
  "Duta UNTAD",
  "I-FEST · HMTI UNTAD",
  "Fuzhou University, China",
  "PT Telkom Indonesia",
  "BRIDA · Buras Team / LARAS",
  "Saudagro Palu",
  "HMTI UNTAD",
  "Green Generation Sulawesi Tengah",
  "HammerCode Palu · Programming Tadulako",
];

/* Visual + tautan media/bukti per entri (permintaan user 2 Jan 2027 malam):
   foto dokumentasi asli yang sudah ada di repo, mengalir di teks tanpa
   card/bingkai. Tautan hanya yang resmi dan sudah tercatat (situs live,
   halaman bukti, sertifikat di Achievements) — tidak ada link karangan.
   HMTI tidak punya foto dokumentasi di repo, jadi tautan saja. Screenshot
   Green Generation dipotong di atas angka yang belum terverifikasi. */
type Media = { src?: string; alt: string; altId: string; cap: string; capId: string; w: string; links: { href: string; label: string; labelId: string }[] };
const MEDIA: Record<string, Media> = {
  "BanuaManu": { src:banua_dashboard, alt:"BanuaManu smart-coop dashboard", altId:"Dashboard smart coop BanuaManu", cap:"The dashboard farmers actually open.", capId:"Dashboard yang benar-benar dibuka peternak.", w:"max-w-md",
    links:[{href:"https://banuamanu.id",label:"banuamanu.id",labelId:"banuamanu.id"},{href:"/case-study#banuamanu",label:"Case study",labelId:"Case study"}] },
  "Duta UNTAD": { src:PRESTASI_IMG["foto-duta"], alt:"Dareean wearing the Duta UNTAD 2026 sash", altId:"Dareean memakai selempang Duta UNTAD 2026", cap:"Sash on, December 2026.", capId:"Selempang terpasang, Desember 2026.", w:"max-w-[220px]",
    links:[{href:"/#prestasi",label:"Certificate in Achievements",labelId:"Sertifikat di Achievements"}] },
  "I-FEST · HMTI UNTAD": { src:ifest_puncak, alt:"Hari Puncak I-FEST 2026 at Auditorium UNTAD", altId:"Hari Puncak I-FEST 2026 di Auditorium UNTAD", cap:"Hari Puncak, 3 Dec 2026 — the day the year pointed at.", capId:"Hari Puncak, 3 Des 2026 — hari yang dituju setahun penuh.", w:"max-w-lg",
    links:[{href:"https://ifestuntad.my.id/",label:"ifestuntad.my.id",labelId:"ifestuntad.my.id"},{href:"https://ifestuntad.my.id/roadshow",label:"Roadshow",labelId:"Roadshow"},{href:"https://ifestuntad.my.id/hari-puncak",label:"Hari Puncak",labelId:"Hari Puncak"},{href:"/case-study#ifest",label:"Case study",labelId:"Case study"}] },
  "Fuzhou University, China": { src:PRESTASI_IMG["foto-fuzhou"], alt:"UNTAD cohort closing photo in Fuzhou", altId:"Foto penutupan rombongan UNTAD di Fuzhou", cap:"Closing day in Fuzhou — presentation and certificate, 15 Nov 2026.", capId:"Hari penutupan di Fuzhou — presentasi dan sertifikat, 15 Nov 2026.", w:"max-w-md",
    links:[{href:"https://untad.ac.id/en/2026/11/tim-mahasiswa-universitas-tadulako-ikuti-student-research-training-2026-di-fuzhou-university-tiongkok/",label:"UNTAD coverage",labelId:"Liputan UNTAD"},{href:"https://spsdlab.fzu.edu.cn/info/1069/1326.htm",label:"Fuzhou University coverage",labelId:"Liputan Fuzhou University"},{href:"/#prestasi",label:"Certificate in Achievements",labelId:"Sertifikat di Achievements"}] },
  "PT Telkom Indonesia": { src:PRESTASI_IMG["sertifikat-telkom"], alt:"Telkom internship certificate, Excellent", altId:"Sertifikat magang Telkom, Sangat Baik", cap:"The paper version of four months.", capId:"Versi kertas dari empat bulan itu.", w:"max-w-sm",
    links:[{href:"/#prestasi",label:"In Achievements",labelId:"Di Achievements"}] },
  "BRIDA · Buras Team / LARAS": { src:PRESTASI_IMG["piagam-brida"], alt:"BRIDA Harapan I award certificate", altId:"Piagam Harapan I BRIDA", cap:"Harapan I, with Claudya and Naufal's names on the same page.", capId:"Harapan I, nama Claudya dan Naufal di halaman yang sama.", w:"max-w-sm",
    links:[{href:"/#prestasi",label:"In Achievements",labelId:"Di Achievements"}] },
  "Saudagro Palu": { src:saudagro_logo, alt:"Saudagro Palu logo", altId:"Logo Saudagro Palu", cap:"Still the logo we argue about least.", capId:"Masih logo yang paling jarang kami perdebatkan.", w:"max-w-[200px]",
    links:[{href:"https://saudagro.vercel.app",label:"saudagro.vercel.app",labelId:"saudagro.vercel.app"},{href:"https://www.instagram.com/saudagro.plw/",label:"@saudagro.plw",labelId:"@saudagro.plw"}] },
  "HMTI UNTAD": { alt:"", altId:"", cap:"", capId:"", w:"",
    links:[{href:"https://hmti-untad.com",label:"hmti-untad.com",labelId:"hmti-untad.com"}] },
  "Green Generation Sulawesi Tengah": { src:gg_site, alt:"Green Generation Sulawesi Tengah website", altId:"Situs Green Generation Sulawesi Tengah", cap:"The chapter's showcase site.", capId:"Situs etalase chapter-nya.", w:"max-w-md",
    links:[{href:"https://green-generation-sulteng-omega.vercel.app",label:"Live site",labelId:"Situs live"},{href:"https://www.instagram.com/greengnsulteng/",label:"@greengnsulteng",labelId:"@greengnsulteng"}] },
  "HammerCode Palu · Programming Tadulako": { src:"/assets/medicflow-showcase.png", alt:"Medicflow showcase", altId:"Showcase Medicflow", cap:"Medicflow, from the community days.", capId:"Medicflow, dari masa komunitas.", w:"max-w-md",
    links:[{href:"https://github.com/Dareean/Medical-Record",label:"GitHub",labelId:"GitHub"}] },
};

function Flow() {
  const { pick } = useLang(); const reduce = useReducedMotion();
  return (
    <div className="relative mt-12">
      <p className="mb-14 max-w-md font-serif text-xl italic leading-relaxed text-neutral-500 md:ml-[18%]">
        {pick("One single pixel at a time — each role below placed one.","One single pixel at a time — tiap peran di bawah memasang satu.")}
      </p>
      {V2_ORDER.map((org,i)=>{
        const k = ITEMS.find(x=>x.org===org)!;
        const st = STORY[k.org] ?? { size:"normal" as const, note:k.note, noteId:k.noteId };
        const f = FLOW[i % FLOW.length];
        const aside = st.size === "aside";
        return (
        <motion.article key={k.role+k.org} initial={reduce?false:{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-40px"}} transition={{duration:.5}}
          className={`${f.shift} ${f.width} ${f.gap}`}>
          <PixelCluster n={f.px} seed={i} />
          <Meta k={k} />
          <h3 className={`mt-2 font-extrabold tracking-tight text-neutral-900 ${st.size==="big"?"text-3xl leading-tight md:text-[2.6rem] md:leading-[1.1]":aside?"text-lg":"text-xl md:text-2xl"}`}>
            {pick(k.role,k.roleId)} <span className="font-bold text-neutral-400">· {k.org}</span>
          </h3>
          <p className={`mt-2 leading-relaxed text-neutral-600 ${st.size==="big"?"text-base md:text-lg":aside?"font-serif text-[15px] italic":"text-[15px] font-medium"}`}>
            {pick(st.note,st.noteId)}
          </p>
          {MEDIA[k.org]?.src && (
            <figure className={`mt-5 ${MEDIA[k.org].w}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={MEDIA[k.org].src} alt={pick(MEDIA[k.org].alt,MEDIA[k.org].altId)} loading="lazy" decoding="async" className="w-full rounded-[4px]" />
              <figcaption className="mt-2 font-serif text-sm italic text-neutral-500">{pick(MEDIA[k.org].cap,MEDIA[k.org].capId)}</figcaption>
            </figure>
          )}
          {MEDIA[k.org] && (
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold">
              {MEDIA[k.org].links.map(l=>(
                <a key={l.href} href={l.href} {...(l.href.startsWith("http")?{target:"_blank",rel:"noopener noreferrer"}:{})}
                  className="text-[#2563eb] underline-offset-4 outline-none hover:underline focus-visible:underline">
                  {pick(l.label,l.labelId)}{l.href.startsWith("http")?" ↗":" →"}
                </a>
              ))}
            </p>
          )}
        </motion.article>
      );})}
    </div>
  );
}


export default function ExperienceSection() {
  const { pick } = useLang();
  return (
    <section data-experience-natural className="bg-white px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Head />
        <Flow />
        <div className="mt-16 border-t-2 border-dashed border-neutral-300 pt-6 text-sm font-bold uppercase tracking-[0.22em] text-neutral-400">
          ↓ {pick("Then: My Work","Lalu: Karya Saya")}
        </div>
      </div>
    </section>
  );
}
