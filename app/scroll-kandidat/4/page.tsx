import PortfolioHero from "@/components/PortfolioHero";
import IdCardSection from "@/components/IdCardSection";
import Kandidat4 from "@/components/scroll-kandidat/Kandidat4";

export default function Page() {
  return (
    <main className="min-h-screen bg-white [overflow-x:clip]">
      <style>{`html,body{overflow-x:clip !important}`}</style>
      <PortfolioHero />
      <Kandidat4 />
      <IdCardSection />
      <footer className="bg-white px-6 py-10 text-center text-sm text-neutral-500">Dareean — dmardin.id</footer>
    </main>
  );
}
