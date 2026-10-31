"use client";

import { AdminCollectionManager, type FieldConfig } from "@/app/components/admin/AdminCollectionManager";
import { XrayImage } from "@/app/components/ui/XrayImage";
import { toolkitCategories, TOOLKIT_PDF_FOLDER } from "@/lib/content/toolkit";

const fields: FieldConfig[] = [
  { key: "title", label: "Checklist title", type: "text", required: true },
  { key: "category", label: "Category", type: "select", options: toolkitCategories },
  { key: "pdf", label: "PDF path or URL", type: "text", required: true, help: `Where the client's PDF lives, e.g. ${TOOLKIT_PDF_FOLDER}/chest-reporting-checklist.pdf or a full https:// link.` },
  { key: "pdfStatus", label: "PDF status", type: "select", options: ["placeholder", "ready"], help: "Set to “ready” once the client's real PDF is available at the path above." },
  { key: "thumbnail", label: "PDF thumbnail (optional)", type: "image" },
];

export default function AdminToolkitPage() {
  return (
    <AdminCollectionManager
      collection="toolkit"
      title="Reporting Toolkit Management"
      description="Manage the PDF checklists in the Reporting Toolkit library. Each checklist links to a PDF supplied by the client; the PDF files themselves are never edited here."
      itemLabel="Checklist"
      idField="id"
      titleField="title"
      fields={fields}
      previewHref={() => "/toolkit"}
      searchText={(item) => `${item.title} ${item.category}`}
      columns={[
        { header: "Preview", cell: (item) => <div className="relative h-12 w-20 overflow-hidden rounded bg-surface"><XrayImage src={typeof item.thumbnail === "string" && item.thumbnail ? item.thumbnail : undefined} alt={String(item.title)} label="PDF" sizes="80px" fit="cover" compact /></div> },
        { header: "Checklist", cell: (item) => <><p className="font-semibold">{String(item.title)}</p><p className="text-[11px] text-white/55">{String(item.pdf)}</p></> },
        { header: "Category", cell: (item) => <span className="text-xs text-white/70">{String(item.category)}</span> },
        { header: "PDF", cell: (item) => <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${item.pdfStatus === "ready" ? "bg-brand-400/15 text-brand-300" : "bg-amber-400/15 text-amber-200"}`}>{item.pdfStatus === "ready" ? "Ready" : "Placeholder"}</span> },
      ]}
      createItem={() => ({ title: "", category: "Axial", pdf: `${TOOLKIT_PDF_FOLDER}/new-checklist.pdf`, pdfStatus: "placeholder" })}
    />
  );
}
