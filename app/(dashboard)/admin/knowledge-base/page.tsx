"use client";

import { AdminCollectionManager, type FieldConfig } from "@/app/components/admin/AdminCollectionManager";
import { contentImages } from "@/app/components/admin/assets";
import { XrayImage } from "@/app/components/ui/XrayImage";
import { kbRegions, knowledgeTypes, type KnowledgeArticle } from "@/lib/content/knowledge-base";
import { KbLastImport, KbSpreadsheetImport } from "@/app/components/admin/KbSpreadsheetImport";

function Thumb({ src, label }: { src: string; label: string }) {
  return <div className="relative h-12 w-20 overflow-hidden rounded bg-black"><XrayImage src={src || undefined} alt={label} label="No image" sizes="80px" fit="cover" compact /></div>;
}

const internal = " (internal — never shown to students)";

const fields: FieldConfig[] = [
  { key: "kbId", label: "KB ID", type: "text", required: true, unique: true, lockAfterCreate: true, help: "Permanent identifier, e.g. KB-AGE-012. It can't be changed after the article is created." },
  { key: "title", label: "Article title", type: "text", required: true },
  { key: "cardTitle", label: "Short title (cards and links)", type: "text", required: true },
  { key: "category", label: "Category", type: "text", required: true, help: "For example: Anatomy & Alignment, Reporting Skills, Trauma." },
  { key: "subcategory", label: "Subcategory", type: "text" },
  { key: "region", label: "Region", type: "select", options: kbRegions },
  { key: "knowledgeType", label: "Knowledge Type", type: "select", options: knowledgeTypes },
  { key: "examRelevance", label: "Exam relevance", type: "select", options: ["High", "Medium", "Low"] },
  { key: "summary", label: "Short learning description (cards)", type: "text", required: true },
  { key: "description", label: "Introduction", type: "textarea", required: true },
  { key: "readTime", label: "Read time", type: "text", help: "For example: 6 min read" },
  { key: "image", label: "Article image", type: "image" },
  { key: "imageAlt", label: "Image description", type: "text" },
  { key: "keywords", label: "Keywords (search)", type: "list" },
  { key: "keyTerms", label: "Key terms", type: "list" },
  { key: "learningObjective", label: "Learning Objective", type: "list", required: true, help: "One objective per line." },
  { key: "coreConcept", label: "Core Concept", type: "textarea", required: true },
  { key: "definition", label: "Definition", type: "textarea" },
  { key: "causes.intro", label: "What Causes the Changes? — introduction", type: "textarea" },
  { key: "causes.points", label: "What Causes the Changes? — points", type: "list" },
  { key: "normalAppearance", label: "Normal Radiographic Appearance", type: "list" },
  { key: "regionInfo", label: "Region-Specific Information", type: "rows", columns: ["region", "points"], help: "One region per line: Region | point; point; point" },
  { key: "comparison.title", label: "Comparison — title", type: "text", help: "For example: Normal ageing vs pathology. Leave the rows empty to hide the section." },
  { key: "comparison.leftLabel", label: "Comparison — left column heading", type: "text" },
  { key: "comparison.rightLabel", label: "Comparison — right column heading", type: "text" },
  { key: "comparison.rows", label: "Comparison — rows", type: "rows", columns: ["feature", "left", "right"], help: "One row per line: Feature | Left text | Right text" },
  { key: "assessment", label: "Radiographic Assessment (steps)", type: "rows", columns: ["title", "detail"], help: "One step per line: Step title | Detail" },
  { key: "reportingExamples", label: "Professional Reporting Examples", type: "rows", columns: ["label", "text"], help: "One example per line: Label | Example wording" },
  { key: "keyPoints", label: "Key Concepts — key points", type: "list", help: "Shown under “Key Concepts”. One point per line." },
  { key: "sections", label: "Key Concepts — concept cards", type: "rows", columns: ["title", "description", "example", "takeaway"], help: "One card per line: Title | Description | Example | Key point" },
  { key: "commonErrors", label: "Common Student Errors", type: "list" },
  { key: "pearl", label: "Radiographic Pearl", type: "textarea" },
  { key: "practice", label: "Put This Into Practice", type: "textarea" },
  { key: "relatedCases", label: "Related Cases (case IDs)", type: "list", help: "One case ID per line, e.g. knee-002. Shown with a Practise This Case link." },
  { key: "relatedArticles", label: "Related articles (slugs)", type: "list", help: "One article slug or KB ID per line." },
  { key: "relatedGlossary", label: "Related Glossary terms (slugs)", type: "list", help: "One glossary slug per line, e.g. osteophyte." },
  { key: "references", label: "Evidence & Further Reading", type: "rows", columns: ["title", "author", "year", "url"], help: "One source per line: Title | Author or organisation | Year | https://link (leave parts empty if unknown)." },
  { key: "ai.teachingFocus", label: `AI Teaching Focus${internal}`, type: "textarea" },
  { key: "ai.feedbackTemplate", label: `AI Feedback Template${internal}`, type: "textarea" },
  { key: "ai.reviewNotes", label: `Review Notes${internal}`, type: "textarea" },
];

/** An empty article with every field present (new articles and spreadsheet imports start from this). */
const blankArticle = (): KnowledgeArticle => ({
        kbId: "KB-NEW-000", slug: "", title: "", cardTitle: "", category: "Reporting Skills", subcategory: "", region: "General", knowledgeType: "Concept", examRelevance: "Medium",
        summary: "", description: "", readTime: "5 min read", image: contentImages[0], imageAlt: "", keywords: [], keyTerms: [], keyPoints: [], sections: [], learningObjective: [], coreConcept: "", definition: "",
        causes: { intro: "", points: [] }, normalAppearance: [], regionInfo: [], comparison: { title: "", leftLabel: "", rightLabel: "", rows: [] }, assessment: [], reportingExamples: [],
        commonErrors: [], pearl: "", practice: "", relatedCases: [], relatedArticles: [], relatedGlossary: [], references: [],
        ai: { teachingFocus: "", feedbackTemplate: "", reviewNotes: "" },
      });

export default function AdminKnowledgeBasePage() {
  return (
    <AdminCollectionManager
      collection="articles"
      title="Knowledge Base Management"
      description="Write and maintain the educational articles students are pointed to from their feedback. Every article keeps a permanent KB ID. Fields marked internal are for the future AI Coach and are never shown to students."
      itemLabel="Article"
      idField="slug"
      titleField="title"
      fields={fields}
      filters={[
        { label: "Categories", value: (item) => String(item.category ?? "") },
        { label: "Regions", options: kbRegions, value: (item) => String(item.region ?? "") },
        { label: "Types", options: knowledgeTypes, value: (item) => String(item.knowledgeType ?? "") },
      ]}
      previewHref={(item) => `/knowledge-base/${item.slug}`}
      searchText={(item) => `${item.kbId} ${item.title} ${item.category} ${item.region} ${item.summary}`}
      columns={[
        { header: "Image", cell: (item) => <Thumb src={String(item.image ?? "")} label={String(item.title)} /> },
        { header: "Article", cell: (item) => <><p className="text-[11px] font-bold text-brand-300">{String(item.kbId)}</p><p className="font-semibold">{String(item.title)}</p><p className="line-clamp-1 text-[11px] text-white/55">{String(item.summary)}</p></> },
        { header: "Category", cell: (item) => <span className="text-xs text-white/70">{String(item.category)}</span> },
        { header: "Region · Type", cell: (item) => <span className="text-xs text-white/70">{String(item.region)} · {String(item.knowledgeType)}</span> },
      ]}
      createItem={() => ({ ...blankArticle() })}
      headerActions={<KbSpreadsheetImport blank={blankArticle} />}
      headerNote={<KbLastImport />}
    />
  );
}
