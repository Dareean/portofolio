import LeewardHero from "@/components/leeward/LeewardHero";
import ScrollRevealStatement from "@/components/ScrollRevealStatement";
import WorkList from "@/components/WorkList";
import AboutBento from "@/components/AboutBento";
import JourneyTimeline from "@/components/JourneyTimeline";
import WritingFeed from "@/components/WritingFeed";
import Footer from "@/components/Footer";
import GsapRevealSection from "@/components/GsapRevealSection";
import { getCMSData } from "@/lib/cms";
import { Project } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const cmsData = await getCMSData();

  const featuredProjects: Project[] = (cmsData.projects || [])
    .filter((p) => p.featured)
    .map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      category: p.category,
      year: String(p.year),
      image: p.image,
      link: p.link,
      featured: p.featured,
      // Metrik persen di CMS belum terverifikasi, jadi tidak ditampilkan.
      description: (p.description || "").replace(/[^.]*\d+\s*%[^.]*\.?/g, "").trim(),
      technologies: p.technologies,
      metrics: [],
    }));

  return (
    <main className="min-h-screen relative overflow-x-hidden">
      {/* Hero Leeward: loading logo, kolase karya, ubin, transisi kotak-kotak */}
      <LeewardHero />

      {/* Bagian original portfolio, disambung lewat transisi kotak hero */}
      <div className="lwCover">
        <GsapRevealSection yOffset={24} duration={0.7}>
          <ScrollRevealStatement narrativeData={cmsData.narrative} />
        </GsapRevealSection>

        <div className="section-divider mx-auto max-w-5xl" />

        <GsapRevealSection id="work" yOffset={30} duration={0.8} className="py-section-sm md:py-section">
          <WorkList projects={featuredProjects} />
        </GsapRevealSection>

        <div className="section-divider mx-auto max-w-5xl" />

        <GsapRevealSection yOffset={30} duration={0.8}>
          <AboutBento aboutData={cmsData.about} />
        </GsapRevealSection>

        <div className="section-divider mx-auto max-w-5xl" />

        <GsapRevealSection id="perjalanan" yOffset={30} duration={0.8}>
          <JourneyTimeline />
        </GsapRevealSection>

        <div className="section-divider mx-auto max-w-5xl" />

        <GsapRevealSection yOffset={30} duration={0.8}>
          <WritingFeed storiesData={cmsData.stories} blogsData={cmsData.blogs} />
        </GsapRevealSection>

        <div className="section-divider mx-auto max-w-5xl" />

        <div id="kontak">
          <Footer siteData={cmsData.site} />
        </div>
      </div>
    </main>
  );
}
