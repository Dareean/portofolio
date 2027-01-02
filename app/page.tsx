import AndreasSection from "@/components/andreas/AndreasSection";
import IdCardSection from "@/components/IdCardSection";
import AboutBento from "@/components/AboutBento";
import Kandidat4 from "@/components/scroll-kandidat/Kandidat4";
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
          tile berkumpul, Decision Log transisi Awan Blocky
          Melayang (kandidat 12). Bagian Perjalanan sudah dihapus. */}
      <AndreasSection />

      {/* Sisa halaman di atas hero fixed Andreas (z-0) */}
      <div className="relative z-10 bg-white">

      {/* Karya — transisi typography zoom kandidat 4 ala @kopp sebagai
          pembuka, lalu Work varian 4 Lengan L Pixel pilihan user
          (2 Jan 2027): cover seragam, pixel sudut hover, burst klik,
          tanpa efek senter */}
      <Kandidat4 titleOnly />
      <WorkSection />

      {/* Prestasi kandidat 1 pilihan user (31 Des 2026): dinding bukti
          sertifikat dan foto prestasi asli, panel hitam aksen biru */}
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
