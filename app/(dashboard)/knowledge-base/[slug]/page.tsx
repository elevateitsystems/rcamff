import { notFound } from "next/navigation";
import { PhasePage } from "@/app/components/PhasePage";

const articles = {
  "silhouette-sign": { title: "Understanding the silhouette sign", summary: "Use border loss to localise adjacent chest pathology.", sections: ["Compare both cardiac borders and hemidiaphragms.", "Match the obscured border to the anatomical lobe beside it.", "Describe the sign and the likely location in precise language."] },
  "clear-impression": { title: "Writing a clear impression", summary: "Convert findings into a concise conclusion that answers the clinical question.", sections: ["Lead with the most important positive finding.", "State a likely diagnosis only when supported by the findings.", "Include urgent negatives or a recommendation when clinically relevant."] },
  "systematic-chest-review": { title: "A systematic chest review", summary: "Use the same review sequence every time to reduce missed findings.", sections: ["Assess projection, rotation, inspiration and exposure.", "Review lungs, pleura, hila, mediastinum and heart.", "Finish with bones, soft tissues and a deliberate final check."] },
  "technical-adequacy": { title: "Assessing technical adequacy", summary: "Judge image quality before deciding whether an apparent finding is real.", sections: ["Confirm the projection and anatomical coverage.", "Assess rotation, inspiration and exposure.", "State limitations that materially affect interpretation."] },
  "airspace-opacity": { title: "Understanding airspace opacity", summary: "Use distribution, volume and associated signs to reason through increased lung density.", sections: ["Identify the distribution and whether air bronchograms are present.", "Look for volume loss, fissural displacement or a silhouette sign.", "Integrate the radiographic pattern with the clinical history."] },
  "precise-language": { title: "Using precise reporting language", summary: "Choose accepted terminology that describes evidence without overstating certainty.", sections: ["Describe density, location, distribution and morphology.", "Avoid vague terms such as shadow when a precise alternative exists.", "Separate observed findings from the diagnostic impression."] },
} as const;

export default async function KnowledgeBaseArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles[slug as keyof typeof articles];
  if (!article) notFound();
  return (
    <PhasePage eyebrow="Knowledge Base Article" title={article.title} description={article.summary} primaryAction={{ label: "Practise what you learned", href: "/cases" }} secondaryAction={{ label: "Back to knowledge base", href: "/knowledge-base" }}>
      <ol className="space-y-3">{article.sections.map((section, index) => <li key={section} className="rounded-xl border border-white/10 bg-surface p-4 text-sm text-white/70"><strong className="mr-3 text-teal-300">{index + 1}.</strong>{section}</li>)}</ol>
    </PhasePage>
  );
}
