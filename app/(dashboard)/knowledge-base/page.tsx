import { PhasePage, PageCard } from "@/app/components/PhasePage";

export default function KnowledgeBasePage() {
  return (
    <PhasePage eyebrow="Learn · Knowledge Base" title="Build deeper reporting knowledge" description="Explore detailed educational articles connected to common feedback and reporting weaknesses." userQuestion="What do I need to understand more deeply?" width="wide">
      <div className="grid gap-4 md:grid-cols-3">
        <PageCard title="Anatomy · The silhouette sign" description="Localise chest pathology by recognising which anatomical border is obscured." href="/knowledge-base/silhouette-sign" />
        <PageCard title="Professional reporting · Clear impressions" description="Turn observations into a concise, clinically useful conclusion." href="/knowledge-base/clear-impression" />
        <PageCard title="Clinical reasoning · Systematic chest review" description="Reduce missed findings with a repeatable interpretation sequence." href="/knowledge-base/systematic-chest-review" />
        <PageCard title="Image quality · Technical adequacy" description="Assess projection, exposure, rotation, inspiration and coverage before interpreting." href="/knowledge-base/technical-adequacy" />
        <PageCard title="Pathology · Airspace opacity" description="Differentiate consolidation, collapse and other causes of increased lung opacity." href="/knowledge-base/airspace-opacity" />
        <PageCard title="Terminology · Precise language" description="Replace vague descriptions with accepted professional radiographic terms." href="/knowledge-base/precise-language" />
      </div>
    </PhasePage>
  );
}
