/* Kandidat 1 Prestasi pilihan user 31 Des 2026 — dinding bukti:
   sertifikat dan foto prestasi asli dipajang visual besar di panel
   hitam, aksen biru elektrik terbatas selaras Karya 1.
   Isi hanya prestasi berbukti aset yang ketemu; tidak ada karangan. */
import { PRESTASI_IMG } from "./prestasi-images";

const KARTU = [
  {
    img: "piagam-brida",
    tag: "Harapan I · 2026",
    title: "Lomba Inovasi Daerah BRIDA Sulawesi Tengah",
    desc: "Inovasi digitalisasi pembayaran, bersama Claudya Christy Koloay dan Muhammad Naufal Amar. Piagamnya ditandatangani Gubernur Sulawesi Tengah.",
  },
  {
    img: "sertifikat-fuzhou",
    foto: "foto-fuzhou",
    tag: "Research Training · 2026",
    title: "Fuzhou University, Tiongkok",
    desc: "Selesai mengikuti program riset dan pertukaran hasil penelitian di Fuzhou. Sertifikatnya berbahasa Mandarin, fotonya saat penutupan.",
  },
  {
    img: "sertifikat-telkom",
    tag: "Sangat Baik · 2026",
    title: "Magang PT Telkom Indonesia",
    desc: "Praktek kerja lapangan Juli sampai November 2026, selesai dengan hasil Sangat Baik.",
  },
];

export default function PrestasiSection() {
  return (
    <section id="prestasi" className="bg-black px-5 py-16 text-white sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#60a5fa]">Prestasi</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">
          Bukti yang bisa <span className="text-[#60a5fa]">dilihat</span>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-400">
          Bukan daftar klaim. Ini piagam, sertifikat, dan foto momennya,
          dipajang apa adanya.
        </p>

        {/* Unggulan: Duta UNTAD, foto momen + piagam */}
        <article className="group mt-12 grid gap-6 md:grid-cols-12 md:gap-8">
          <div className="overflow-hidden rounded-2xl border border-neutral-800 md:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PRESTASI_IMG["foto-duta"]}
              alt="Dareean memakai selempang Pemenang 3 Putra Duta UNTAD 2026"
              className="aspect-[4/5] h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] md:aspect-auto"
              loading="lazy"
            />
          </div>
          <div className="md:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PRESTASI_IMG["piagam-duta"]}
                alt="Piagam Penghargaan Pemenang 3 Putera Duta Universitas Tadulako Tahun 2026"
                className="aspect-[1.414] w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
            <div className="mt-5 h-[3px] w-10 bg-[#2563eb] transition-all duration-500 group-hover:w-full" />
            <p className="mt-4 text-[11px] font-bold uppercase tracking-widest text-[#60a5fa]">
              Pemenang 3 Putra · 2026
            </p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">
              Duta Universitas Tadulako
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-400 md:text-base">
              Terpilih lewat Pemilihan Duta Kampus Universitas Tadulako
              11–14 Desember 2026. Selempangnya masih terasa baru,
              piagamnya ditandatangani Rektor.
            </p>
          </div>
        </article>

        {/* Dinding bukti: tiga sertifikat lain */}
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {KARTU.map((k) => (
            <article key={k.title} className="group">
              <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PRESTASI_IMG[k.img]}
                  alt={`Sertifikat ${k.title}`}
                  className="aspect-[1.414] w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute left-4 top-4 rounded-full bg-black/85 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                  {k.tag}
                </span>
              </div>
              {k.foto ? (
                <div className="mt-4 overflow-hidden rounded-2xl border border-neutral-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PRESTASI_IMG[k.foto]}
                    alt={`Foto penutupan ${k.title}`}
                    className="aspect-[2/1] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
              ) : null}
              <div className="mt-4 h-[3px] w-10 bg-[#2563eb] transition-all duration-500 group-hover:w-full" />
              <h3 className="mt-3 text-xl font-extrabold tracking-tight">{k.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-neutral-400">{k.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
