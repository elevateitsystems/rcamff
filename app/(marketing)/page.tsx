import { Hero } from "@/app/components/Hero";
import { FeatureGrid } from "@/app/components/FeatureGrid";
import { RecentReportsSection } from "@/app/components/RecentReportsSection";
import { FaqSection } from "@/app/components/FaqSection";
import { SupportSection } from "@/app/components/SupportSection";
import { Footer } from "@/app/components/Footer";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-16 lg:py-20">
      <Hero />
      <FeatureGrid />
      <RecentReportsSection />
      <FaqSection />
      <SupportSection />
      <Footer />
    </main>
  );
}
