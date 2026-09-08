import { PhasePage, PageCard } from "@/app/components/PhasePage";

export default function ToolkitPage() {
  return (
    <PhasePage eyebrow="Learn · Reporting Toolkit" title="Quick-reference reporting resources" description="Use concise checklists and frameworks during study, then return to practice." userQuestion="What quick-reference resource will help me?" primaryAction={{ label: "Practise a case", href: "/cases" }} width="wide">
      <div className="grid gap-4 md:grid-cols-3">
        <PageCard title="Chest X-ray checklist" description="Review quality, lungs, pleura, mediastinum, heart and bones systematically." />
        <PageCard title="Structured report framework" description="Move from clinical details and technique to findings and impression." />
        <PageCard title="OSCE time plan" description="Allocate time to review, report, check and submit with confidence." />
      </div>
    </PhasePage>
  );
}
