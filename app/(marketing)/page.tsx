import { Hero } from "./components/Hero";
import { LearningCycleSection } from "./components/LearningCycleSection";
import { InteractiveReportSnippetDemo } from "./components/InteractiveReportSnippetDemo";
import { FeatureGrid } from "./components/FeatureGrid";
import { RecentReportsSection } from "./components/RecentReportsSection";
import { FaqSection } from "./faq/components/FaqSection";
import { SupportSection } from "./components/SupportSection";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12">
      <Hero />
      <LearningCycleSection />
      <InteractiveReportSnippetDemo />
      <FeatureGrid />
      <RecentReportsSection />
      <FaqSection />
      <SupportSection />
      <Footer />
    </main>
  );
}
