"use client";

import { AdminCollectionManager, type FieldConfig } from "@/app/components/admin/AdminCollectionManager";
import { bodyRegions, difficulties } from "@/lib/demo-data";
import { reportDomains } from "@/lib/feedback/engine";

const fields: FieldConfig[] = [
  { key: "title", label: "Case title (do not reveal the diagnosis)", type: "text", required: true },
  { key: "subtitle", label: "Presenting complaint (short)", type: "text", required: true },
  { key: "code", label: "Case ID", type: "text", required: true, help: "e.g. WXR-ELB-009" },
  { key: "region", label: "Body region", type: "select", options: bodyRegions },
  { key: "difficulty", label: "Difficulty", type: "select", options: difficulties },
  { key: "caseType", label: "Case type", type: "select", options: ["series", "single"] },
  { key: "access", label: "Access", type: "select", options: ["free", "premium"], help: "Free cases are available on Free Access." },
  { key: "examination", label: "Examination", type: "text" },
  { key: "pathology", label: "Pathology (hidden from students until feedback)", type: "text" },
  { key: "averageCompletionMinutes", label: "Estimated minutes", type: "number" },
  { key: "examMinutes", label: "Examiner timer (minutes)", type: "number" },
  { key: "presentingQuestion", label: "Presenting question", type: "textarea", required: true },
  { key: "reportingTask", label: "Reporting task", type: "textarea" },
  { key: "learningObjectives", label: "Learning objectives", type: "list" },
  { key: "patient.clinicalHistory", label: "Clinical history", type: "textarea", required: true, wide: true },
  { key: "patient.indication", label: "Referral indication", type: "text" },
  ...reportDomains.map<FieldConfig>((domain) => ({ key: `goldStandard.sections.${domain.key}`, label: `Gold Standard — ${domain.title}`, type: "textarea", required: domain.key === "impression" })),
  ...reportDomains.flatMap<FieldConfig>((domain) => [
    { key: `rubric.${domain.key}.maxPoints`, label: `Rubric — ${domain.title} points`, type: "number" },
    { key: `rubric.${domain.key}.keyPoints`, label: `Rubric — ${domain.title} key points`, type: "list", help: "One expected finding per line." },
  ]),
  { key: "acceptedTerminology", label: "Accepted terminology", type: "list" },
  { key: "whyItMatters.missedFinding", label: "Why it matters — commonly missed finding", type: "text" },
  { key: "whyItMatters.clinicalImpact", label: "Why it matters — clinical impact", type: "textarea" },
  { key: "whyItMatters.remediationTip", label: "Why it matters — tip", type: "textarea" },
];

const emptyDomains = Object.fromEntries(reportDomains.map((domain) => [domain.key, ""]));

export default function AdminCasesPage() {
  return (
    <AdminCollectionManager
      collection="cases"
      title="Case Management"
      description="Create and edit reporting cases, Gold Standard reports and marking rubrics. Rubric points across the six sections should total 100."
      itemLabel="Case"
      idField="id"
      titleField="title"
      fields={fields}
      previewHref={(item) => `/cases/${item.id}`}
      searchText={(item) => `${item.title} ${item.code} ${item.subtitle} ${item.region} ${item.pathology}`}
      columns={[
        { header: "Case", cell: (item) => <><p className="font-semibold">{String(item.title)}</p><p className="text-[11px] text-brand-300">{String(item.code)} · {String(item.subtitle)}</p></> },
        { header: "Region", cell: (item) => <span className="text-xs text-white/70">{String(item.region)}</span> },
        { header: "Difficulty", cell: (item) => <span className="text-xs text-white/70">{String(item.difficulty)}</span> },
        { header: "Access", cell: (item) => <span className="text-xs capitalize text-white/70">{String(item.access)}</span> },
      ]}
      createItem={() => ({
        code: "WXR-NEW-001", title: "", subtitle: "", modality: "X-Ray", region: "Elbow", examination: "", pathology: "", difficulty: "Beginner",
        caseType: "series", views: [{ label: "AP" }, { label: "Lateral" }], access: "premium", modes: ["coach", "exam"], examMinutes: 12,
        averageCompletionMinutes: 10, targetProfessions: ["Radiography"], presentingQuestion: "", reportingTask: "", learningObjectives: [],
        patient: { age: 40, gender: "Female", clinicalHistory: "", indication: "", referrer: "" },
        goldStandard: { sections: emptyDomains, author: "WriteXrayReports reference report" },
        rubric: Object.fromEntries(reportDomains.map((domain) => [domain.key, { maxPoints: domain.key === "bones" ? 25 : domain.key === "impression" ? 20 : domain.key === "adequacy" ? 10 : 15, keyPoints: [] }])),
        acceptedTerminology: [], coachHints: Object.fromEntries(reportDomains.map((domain) => [domain.key, []])), relatedArticles: [],
        whyItMatters: { missedFinding: "", clinicalImpact: "", remediationTip: "" },
      })}
    />
  );
}
