"use client";

import { AdminCollectionManager, type FieldConfig } from "@/app/components/admin/AdminCollectionManager";

const fields: FieldConfig[] = [
  { key: "quote", label: "Testimonial", type: "textarea", required: true },
  { key: "name", label: "Name (as displayed)", type: "text", required: true, help: "Use first name and initial only, with the student's permission." },
  { key: "course", label: "Course or profession", type: "text" },
  { key: "rating", label: "Rating (1–5)", type: "number" },
];

export default function AdminTestimonialsPage() {
  return (
    <AdminCollectionManager
      collection="testimonials"
      title="Testimonial Management"
      description="Review submissions and publish approved testimonials. Only published testimonials appear on the home page."
      itemLabel="Testimonial"
      idField="id"
      titleField="name"
      fields={fields}
      previewHref={() => "/"}
      searchText={(item) => `${item.quote} ${item.name} ${item.course}`}
      columns={[
        { header: "Testimonial", cell: (item) => <p className="max-w-md text-xs leading-5 text-white/80">“{String(item.quote)}”</p> },
        { header: "From", cell: (item) => <><p className="text-xs font-semibold">{String(item.name)}</p><p className="text-[11px] text-white/55">{String(item.course)}</p></> },
        { header: "Rating", cell: (item) => <span className="text-xs text-amber-300">{"★".repeat(Number(item.rating) || 0)}</span> },
      ]}
      createItem={() => ({ quote: "", name: "", course: "Bachelor of Radiography", rating: 5 })}
    />
  );
}
