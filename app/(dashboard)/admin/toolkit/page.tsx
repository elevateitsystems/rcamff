"use client";

import { AdminCollectionManager, type FieldConfig } from "@/app/components/admin/AdminCollectionManager";
import { contentImages } from "@/app/components/admin/assets";
import { XrayImage } from "@/app/components/ui/XrayImage";

function Thumb({ src, label }: { src: string; label: string }) {
  return <div className="relative h-12 w-20 overflow-hidden rounded bg-black"><XrayImage src={src || undefined} alt={label} label="No image" sizes="80px" fit="cover" compact /></div>;
}
import { toolkitCategories } from "@/lib/content/toolkit";

const fields: FieldConfig[] = [
  { key: "title", label: "Resource title", type: "text", required: true },
  { key: "category", label: "Category", type: "select", options: toolkitCategories },
  { key: "copy", label: "Description", type: "textarea", required: true },
  { key: "image", label: "Card image", type: "image" },
  { key: "region", label: "Body region", type: "text", required: true },
  { key: "tips", label: "Reporting tips", type: "list", help: "One tip per line." },
];

export default function AdminToolkitPage() {
  return (
    <AdminCollectionManager
      collection="toolkit"
      title="Reporting Toolkit Management"
      description="Manage the quick-reference checklists shown in the Reporting Toolkit."
      itemLabel="Resource"
      idField="id"
      titleField="title"
      fields={fields}
      previewHref={() => "/toolkit"}
      searchText={(item) => `${item.title} ${item.category} ${item.copy}`}
      columns={[
        { header: "Image", cell: (item) => <Thumb src={String(item.image ?? "")} label={String(item.title)} /> },
        { header: "Resource", cell: (item) => <><p className="font-semibold">{String(item.title)}</p><p className="text-[11px] text-white/55">{String(item.copy)}</p></> },
        { header: "Category", cell: (item) => <span className="text-xs text-white/70">{String(item.category)}</span> },
        { header: "Checklist", cell: (item) => <span className="text-xs text-white/70">{Array.isArray(item.checklist) ? item.checklist.length : 0} sections</span> },
      ]}
      createItem={() => ({ title: "", region: "", category: "Axial", copy: "", image: contentImages[0], checklist: [], tips: [] })}
    />
  );
}
