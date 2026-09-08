import { Hero } from "./components/Hero";
import { FaqSection } from "./faq/components/FaqSection";
import { SupportSection } from "./components/SupportSection";
import { SocialProofMembershipSection } from "./components/SocialProofMembershipSection";
import { ExamEliteSection } from "./components/ExamEliteSection";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12">
      <Hero />
      <SocialProofMembershipSection />
      <ExamEliteSection />
      <FaqSection />
      <SupportSection />
    </main>
  );
}
