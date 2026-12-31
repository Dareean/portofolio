import PortfolioHero from "@/components/PortfolioHero";
import IdCardSection from "@/components/IdCardSection";
import JourneyTimeline from "@/components/JourneyTimeline";
import ScrollRevealStatement from "@/components/ScrollRevealStatement";
import AboutBento from "@/components/AboutBento";
import Kandidat4 from "@/components/scroll-kandidat/Kandidat4";
import KaryaA from "@/components/karya-kandidat/KaryaA";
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
      {/* Hero Section — dynamic statement & 3 core pillars */}
      <PortfolioHero />

      {/* Scroll Text Reveal Narrative — dynamic narrative ethos */}
      <GsapRevealSection yOffset={24} duration={0.7}>
        <ScrollRevealStatement narrativeData={cmsData.narrative} />
      </GsapRevealSection>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-5xl" />

      {/* Karya — transisi typography zoom kandidat 4 ala @kopp sebagai
          pembuka, lalu kandidat Karya 1 pilihan user (31 Des 2026):
          grid editorial aksen biru elektrik, thumbnail proyek nyata */}
      <Kandidat4 titleOnly />
      <KaryaA />

      {/* Prestasi kandidat 1 pilihan user (31 Des 2026): dinding bukti
          sertifikat dan foto prestasi asli, panel hitam aksen biru */}
      <GsapRevealSection yOffset={30} duration={0.8}>
        <PrestasiSection />
      </GsapRevealSection>

      {/* Section Divider */}
      <div className="section-divider mx-auto max-w-5xl" />

      {/* About & Tech Bento Grid — dynamic portrait, bio, community & tech stack */}
      <GsapRevealSection yOffset={30} duration={0.8}>
        <AboutBento aboutData={cmsData.about} />
      </GsapRevealSection>

      {/* Kartu ID gantung Lightswind — tambahan di atas konsep awal */}
      <IdCardSection />

      {/* Journey timeline */}
      <GsapRevealSection yOffset={30} duration={0.8}>
        <JourneyTimeline />
      </GsapRevealSection>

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
    </main>
  );
}
