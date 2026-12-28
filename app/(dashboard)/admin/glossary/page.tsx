"use client";

import { AdminCollectionManager, type FieldConfig } from "@/app/components/admin/AdminCollectionManager";
import { glossaryCategories, glossaryRegions } from "@/lib/content/glossary";

const fields: FieldConfig[] = [
  { key: "term", label: "Term", type: "text", required: true, unique: true },
  { key: "category", label: "Category", type: "select", options: glossaryCategories },
  { key: "bodyRegion", label: "Body region", type: "select", options: [...glossaryRegions, "General"] },
  { key: "definition", label: "Definition", type: "textarea", required: true },
  { key: "reportingExample", label: "Reporting example", type: "textarea", help: "Use a new line for each example sentence." },
  { key: "preferredAlternatives", label: "Preferred alternatives (wording to use)", type: "list" },
  { key: "avoidUsing", label: "Avoid using (wording to avoid)", type: "list" },
  { key: "searchSynonyms", label: "Search synonyms (not shown prominently)", type: "list", help: "Other names students may search for." },
  { key: "clinicalPearl", label: "Clinical pearl", type: "textarea" },
  { key: "relatedTerms", label: "Related term slugs", type: "list", help: "One slug per line, e.g. cortical-breach." },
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
      filters={[
        { label: "Categories", options: glossaryCategories, value: (item) => String(item.category ?? "") },
        { label: "Regions", options: [...glossaryRegions, "General"], value: (item) => String(item.bodyRegion ?? "") },
      ]}
      previewHref={(item) => `/glossary/${item.slug}`}
      searchText={(item) => `${item.term} ${item.category} ${item.definition} ${(item.searchSynonyms as string[] | undefined)?.join(" ") ?? ""}`}
      columns={[
        { header: "Term", cell: (item) => <><p className="font-semibold">{String(item.term)}</p><p className="line-clamp-1 text-[11px] text-white/55">{String(item.definition)}</p></> },
        { header: "Use / avoid", cell: (item) => { const use = (item.preferredAlternatives as string[] | undefined) ?? []; const avoid = (item.avoidUsing as string[] | undefined) ?? []; return use.length || avoid.length ? <div className="space-y-0.5 text-[11px]">{use.length > 0 && <p className="line-clamp-1 text-brand-300">Use: {use.join(", ")}</p>}{avoid.length > 0 && <p className="line-clamp-1 text-red-300/80">Avoid: {avoid.join(", ")}</p>}</div> : <span className="text-[11px] text-white/35">—</span>; } },
        { header: "Category", cell: (item) => <span className="text-xs text-white/70">{String(item.category)}</span> },
        { header: "Region", cell: (item) => <span className="text-xs text-white/70">{String(item.bodyRegion)}</span> },
      ]}
      createItem={() => ({ term: "", category: "Reporting Terms", bodyRegion: "General", definition: "", reportingExample: "", preferredAlternatives: [], avoidUsing: [], searchSynonyms: [], clinicalPearl: "", relatedTerms: [] })}
    />
  );
}
