"use client";

import { AdminCollectionManager, type FieldConfig } from "@/app/components/admin/AdminCollectionManager";
import { FileText } from "lucide-react";
import { XrayImage } from "@/app/components/ui/XrayImage";
import { toolkitCategories, TOOLKIT_PDF_FOLDER } from "@/lib/content/toolkit";

const fields: FieldConfig[] = [
  { key: "title", label: "Checklist title", type: "text", required: true, unique: true },
  { key: "category", label: "Category", type: "select", options: toolkitCategories },
  { key: "pdf", label: "PDF", type: "pdf", required: true, help: `Upload the client's PDF, or enter its path or URL (e.g. ${TOOLKIT_PDF_FOLDER}/chest-reporting-checklist.pdf). Set the status to “ready” to enable downloads.` },
  { key: "pdfStatus", label: "PDF status", type: "select", options: ["placeholder", "ready"], help: "Set to “ready” once the client's real PDF is available at the path above." },
  { key: "thumbnail", label: "PDF thumbnail (optional)", type: "image", upload: "toolkit-thumbnail" },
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
      filters={[
        { label: "Categories", options: toolkitCategories, value: (item) => String(item.category ?? "") },
        { label: "PDF status", options: ["ready", "placeholder"], value: (item) => String(item.pdfStatus ?? "") },
      ]}
      rowActions={(item) => item.pdfStatus === "ready" ? <a href={String(item.pdf)} target="_blank" rel="noreferrer" aria-label={`Open ${String(item.title)} PDF`} title="Open PDF" className="grid h-8 w-8 place-items-center rounded-md text-white/60 hover:bg-white/5 hover:text-white"><FileText className="h-4 w-4" /></a> : null}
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
