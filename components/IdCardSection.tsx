"use client";

import Image from "next/image";
import { HangingIdCard as LightswindHangingIdCard } from "@/components/lightswind/hanging-id-card";
import { ID_CARD_PHOTO } from "@/components/id-card-photo";
import { useLang } from "@/lib/i18n";

/* Kartu ID gantung: komponen ASLI Lightswind UI, diunduh langsung dari
   sumbernya (github.com/codingstella/Lightswind-UI-Library, registry
   hanging-id-card, MIT, lisensi di components/lightswind/LICENSE).
   Adaptasi hanya palette hitam putih #ffffff / #0a0a0a lewat props dan isi
   kartu. Tanpa aksen warna, info pribadi terbatas, logo kubus apa adanya.
   Ditambahkan 31 Des 2026 di atas konsep portfolio awal (sebelum rombak
   Eka) atas permintaan user: konsep awal + ID card. */
export default function IdCardSection() {
  const { pick } = useLang();
  const role = pick(
    "Informatics Engineering Student · Full-stack Developer",
    "Mahasiswa Teknik Informatika · Full-stack developer"
  );
  return (
    <section
      id="id-card"
      aria-label={pick("Dareean identity card", "Kartu identitas Dareean")}
      style={{
        background: "#0a0a0a",
        padding: "24px 16px 56px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <p
        style={{
          color: "#f7f7f7",
          fontSize: 13,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          fontWeight: 700,
          margin: "8px 0 0",
        }}
      >
        {pick("Pull the card", "Tarik kartunya")}
      </p>
      <LightswindHangingIdCard
        ropeLength={110}
        ropeColor="#ffffff"
        accentColor="#ffffff"
        name="Dareean Ahmad Raffi Mardin"
        role={role}
        badgeId="dmardin.id"
      >
        <div className="flex flex-col h-full">
          <div
            className="px-4 py-3 flex items-center justify-between"
            style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #404040 160%)" }}
          >
            <p className="text-[9px] font-bold tracking-[0.25em] text-white/80 uppercase">
              Dareean · Portfolio
            </p>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-inner overflow-hidden shrink-0">
              <Image
                src="/assets/logo_lambang_dareean.png"
                alt="Logo kubus Dareean"
                width={26}
                height={26}
                draggable={false}
              />
            </div>
          </div>
          <div className="relative w-full overflow-hidden bg-zinc-200" style={{ height: 168 }}>
            <Image
              src={ID_CARD_PHOTO}
              alt={pick("Photo of Dareean Ahmad Raffi Mardin", "Foto Dareean Ahmad Raffi Mardin")}
              fill
              sizes="208px"
              className="object-cover"
              style={{ objectPosition: "50% 18%" }}
              draggable={false}
            />
          </div>
          <div className="bg-white px-4 py-4 flex flex-col items-center gap-2 flex-1">
            <p className="text-sm font-bold text-zinc-900 text-center leading-tight">
              Dareean Ahmad Raffi Mardin
            </p>
            <p className="text-[11px] text-zinc-500 font-medium text-center">
              {role}
            </p>
            <div className="my-2 w-full border-t border-zinc-100" />
            <div className="flex gap-[2px] items-end h-7 px-1" aria-hidden>
              {Array.from({ length: 28 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-zinc-800 rounded-[1px]"
                  style={{ width: i % 3 === 0 ? "3px" : "1.5px", height: `${50 + Math.sin(i * 1.3) * 35}%` }}
                />
              ))}
            </div>
            <p className="text-[10px] font-mono font-bold mt-1 tracking-widest" style={{ color: "#404040" }}>
              dmardin.id
            </p>
            <div
              className="mt-1 px-3 py-0.5 rounded-full text-[9px] font-bold text-white uppercase tracking-widest"
              style={{ background: "#0a0a0a" }}
            >
              {pick("UI/UX · IoT · Community", "UI/UX · IoT · Komunitas")}
            </div>
          </div>
        </div>
      </LightswindHangingIdCard>
    </section>
  );
}
