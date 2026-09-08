import { notFound } from "next/navigation";
import { PhasePage, PageCard } from "@/app/components/PhasePage";
import { demoCases } from "@/lib/demo-data";

export default async function GoldStandardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const caseData = demoCases.find((item) => item.id === id);
  if (!caseData) notFound();

  return (
    <PhasePage eyebrow="Gold Standard Report" title={caseData.title} description="Review an expert exemplar after completing your own report." userQuestion="What does an excellent report look like?" primaryAction={{ label: "Practise another case", href: "/cases" }} secondaryAction={{ label: "Review my feedback", href: `/workspace/${caseData.id}/feedback` }}>
      <div className="space-y-4">
        <PageCard title="Clinical details" description={caseData.goldStandard.clinicalDetails} />
        <PageCard title="Technique" description={caseData.goldStandard.technique} />
        <PageCard title="Findings" description={caseData.goldStandard.findings} />
        <PageCard title="Impression" description={caseData.goldStandard.impression} />
        <p className="text-xs text-white/50">Authored by {caseData.goldStandard.author}</p>
      </div>
    </PhasePage>
  );
}
