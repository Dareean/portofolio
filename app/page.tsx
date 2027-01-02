import AndreasSection from "@/components/andreas/AndreasSection";
import IdCardSection from "@/components/IdCardSection";
import AboutBento from "@/components/AboutBento";
import ExperienceSection from "@/components/ExperienceSection";
import WorkSection from "@/components/WorkSection";
import PrestasiSection from "@/components/PrestasiSection";
import WritingFeed from "@/components/WritingFeed";
import Footer from "@/components/Footer";
import GsapRevealSection from "@/components/GsapRevealSection";
import { getCMSData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function Home() {
  const cmsData = await getCMSData();

  return (
    <main className="min-h-screen relative bg-white [overflow-x:clip]">
      {/* overflow-x clip (bukan hidden) supaya sticky Kandidat4 tidak patah */}
      <style>{`html,body{overflow-x:clip !important}`}</style>
      {/* Pembuka konsep Andreas pilihan user (2 Jan 2027): hero
          langit blocky, slogan scroll typing tersinkron dengan
          tile berkumpul, transisi Awan Blocky Melayang
          (kandidat 12) langsung membuka Work. Decision Log dan
          Perjalanan sudah dihapus. */}
      <AndreasSection />

      {/* Sisa halaman di atas hero fixed Andreas (z-0) */}
      <div className="relative z-10 bg-white">

      {/* Experience khusus sebelum Work: gabungan Panggung Langit +
          Indeks pilihan user 2 Jan 2027 malam, tiga jalur organisasi/
          startup/lomba, panel langit lengket berisi indeks. */}
      <ExperienceSection />

      {/* Karya — pembukanya transisi awan blocky di atas, lalu Work
          varian 4 Lengan L Pixel pilihan user (2 Jan 2027): cover
          seragam, pixel sudut hover, burst klik, tanpa senter */}
      <WorkSection />

      {/* Case study I-FEST + BanuaManu pindah ke halaman sendiri
          /case-study (keputusan user 2 Jan 2027). Homepage cukup
          tautan dari kartu Work. Hero tidak disentuh. */}

      {/* Achievements konsep 1 pilihan user (2 Jan 2027): Museum Wall
          + Lightbox, sertifikat asli berbingkai, klik membuka besar */}
      <PrestasiSection />

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-5xl" />

      {/* About & Tech Bento Grid — dynamic portrait, bio, community & tech stack */}
      <GsapRevealSection yOffset={30} duration={0.8}>
        <AboutBento aboutData={cmsData.about} />
      </GsapRevealSection>

      {/* Kartu ID gantung Lightswind — tambahan di atas konsep awal */}
      <IdCardSection />

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-5xl" />

      {/* Writing & Publications Feed — dynamic blog posts */}
      <GsapRevealSection yOffset={30} duration={0.8}>
        <WritingFeed storiesData={cmsData.stories} blogsData={cmsData.blogs} />
      </GsapRevealSection>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-5xl" />

      {/* Footer */}
      <Footer siteData={cmsData.site} />
      </div>
    </main>
  );
}
