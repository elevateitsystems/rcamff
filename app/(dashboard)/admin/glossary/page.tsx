"use client";

import { AdminCollectionManager, type FieldConfig } from "@/app/components/admin/AdminCollectionManager";
import { glossaryCategories, glossaryRegions } from "@/lib/content/glossary";

const fields: FieldConfig[] = [
  { key: "term", label: "Term", type: "text", required: true },
  { key: "category", label: "Category", type: "select", options: glossaryCategories },
  { key: "region", label: "Body region", type: "select", options: [...glossaryRegions, "General"] },
  { key: "definition", label: "Definition", type: "textarea", required: true },
  { key: "reportingExample", label: "Reporting example", type: "textarea", help: "Use a new line for each example sentence." },
  { key: "alternatives", label: "Synonyms / preferred alternatives", type: "list" },
  { key: "pearl", label: "Clinical pearl", type: "textarea" },
  { key: "related", label: "Related term slugs", type: "list", help: "One slug per line, e.g. cortical-breach." },
];

export default function AdminGlossaryPage() {
  return (
    <AdminCollectionManager
      collection="glossary"
      title="Glossary Management"
      description="Maintain terminology, synonyms and accepted reporting language. Terms are searchable in the Glossary and from the reporting workspace."
      itemLabel="Term"
      idField="slug"
      titleField="term"
      fields={fields}
      previewHref={(item) => `/glossary/${item.slug}`}
      searchText={(item) => `${item.term} ${item.category} ${item.definition}`}
      columns={[
        { header: "Term", cell: (item) => <><p className="font-semibold">{String(item.term)}</p><p className="line-clamp-1 text-[11px] text-white/55">{String(item.definition)}</p></> },
        { header: "Category", cell: (item) => <span className="text-xs text-white/70">{String(item.category)}</span> },
        { header: "Region", cell: (item) => <span className="text-xs text-white/70">{String(item.region)}</span> },
      ]}
      createItem={() => ({ term: "", category: "Reporting Terms", region: "General", definition: "", reportingExample: "", alternatives: [], pearl: "", related: [] })}
    />
  );
}
