"use client";

import { AdminCollectionManager, type FieldConfig } from "@/app/components/admin/AdminCollectionManager";
import { contentImages } from "@/app/components/admin/assets";
import { XrayImage } from "@/app/components/ui/XrayImage";

function Thumb({ src, label }: { src: string; label: string }) {
  return <div className="relative h-12 w-20 overflow-hidden rounded bg-black"><XrayImage src={src || undefined} alt={label} label="No image" sizes="80px" fit="cover" compact /></div>;
}

const fields: FieldConfig[] = [
  { key: "title", label: "Article title", type: "text", required: true },
  { key: "cardTitle", label: "Short title (cards and links)", type: "text", required: true },
  { key: "category", label: "Category", type: "text", required: true, help: "For example: Clinical concepts, Chest anatomy, Clinical reporting." },
  { key: "summary", label: "Summary (one line)", type: "text", required: true },
  { key: "description", label: "Introduction", type: "textarea", required: true },
  { key: "readTime", label: "Read time", type: "text", help: "For example: 6 min read" },
  { key: "image", label: "Article image", type: "image" },
  { key: "imageAlt", label: "Image description", type: "text" },
  { key: "overview", label: "Learning objective", type: "list", help: "One paragraph per line." },
  { key: "concept", label: "Core concept", type: "textarea", required: true },
  { key: "keyPoints", label: "Key points", type: "list" },
  { key: "sections", label: "Sections", type: "rows", columns: ["title", "description", "example", "takeaway"] },
  { key: "examples", label: "Reporting examples", type: "list" },
];

export default function AdminKnowledgeBasePage() {
  return (
    <AdminCollectionManager
      collection="articles"
      title="Knowledge Base Management"
      description="Write and maintain the educational articles students are pointed to from their feedback."
      itemLabel="Article"
      idField="slug"
      titleField="title"
      fields={fields}
      previewHref={(item) => `/knowledge-base/${item.slug}`}
      searchText={(item) => `${item.title} ${item.category} ${item.summary}`}
      columns={[
        { header: "Image", cell: (item) => <Thumb src={String(item.image ?? "")} label={String(item.title)} /> },
        { header: "Article", cell: (item) => <><p className="font-semibold">{String(item.title)}</p><p className="text-[11px] text-white/55">{String(item.summary)}</p></> },
        { header: "Category", cell: (item) => <span className="text-xs text-white/70">{String(item.category)}</span> },
        { header: "Length", cell: (item) => <span className="text-xs text-white/70">{String(item.readTime)}</span> },
      ]}
      createItem={() => ({ title: "", cardTitle: "", category: "Clinical reporting", summary: "", description: "", readTime: "5 min read", image: contentImages[0], imageAlt: "", concept: "", overview: [], keyPoints: [], sections: [], examples: [] })}
    />
  );
}
