"use client";

import { AdminCollectionManager, type FieldConfig } from "@/app/components/admin/AdminCollectionManager";
import { useMemo } from "react";
import { mergeSections, useRegions } from "@/lib/store/regions";
import type { RegionInfo } from "@/lib/api/types";
import { difficulties } from "@/lib/demo-data";
import { reportDomains, type ReportDomain } from "@/lib/feedback/engine";
import { XrayImage } from "@/app/components/ui/XrayImage";
import { useFaculty } from "@/lib/store/users";

/** Contributor and reviewer credited on a case, as shown in the case list. */
function AttributionCell({ contributorId, reviewerId }: { contributorId?: string | null; reviewerId?: string | null }) {
  const faculty = useFaculty().data ?? [];
  const contributor = contributorId ? faculty.find((member) => member.id === contributorId) : undefined;
  const reviewer = reviewerId ? faculty.find((member) => member.id === reviewerId) : undefined;
  if (!contributor && !reviewer) return <span className="text-[11px] text-amber-200/80">Not assigned</span>;
  return (
    <dl className="space-y-1 text-[11px] leading-4">
      {[{ role: "Contributor", member: contributor, dot: "bg-amber-300" }, { role: "Reviewer", member: reviewer, dot: "bg-violet-300" }].map(({ role, member, dot }) => (
        <div key={role} className="flex items-baseline gap-1.5"><span className={`h-1.5 w-1.5 shrink-0 translate-y-[-1px] rounded-full ${member ? dot : "bg-white/20"}`} aria-hidden="true" /><dt className="sr-only">{role}</dt><dd className={`whitespace-nowrap ${member ? "font-semibold text-white/85" : "text-white/40"}`} title={role}>{member?.name ?? `No ${role.toLowerCase()}`}</dd></div>
      ))}
    </dl>
  );
}

/** Photos currently attached to a case; views without a photo show a labelled placeholder. */
function CaseThumbs({ views }: { views: Array<{ label: string; image?: string }> }) {
  const shown = views.slice(0, 3);
  const withPhoto = views.filter((view) => view.image).length;
  return (
    <div className="flex flex-col gap-1">
      <div className="flex gap-1">{shown.map((view, index) => <div key={index} className="relative h-12 w-16 overflow-hidden rounded bg-black"><XrayImage src={view.image} alt={`${view.label} photo`} label={view.label || "View"} sizes="64px" fit="cover" compact /></div>)}</div>
      <span className="text-[11px] text-white/55">{withPhoto ? `${withPhoto} of ${views.length} photo${views.length === 1 ? "" : "s"}` : "No photo yet"}</span>
    </div>
  );
}

/** Section headings depend on the case's region (e.g. Chest: "Airways / Apices"). Only the label changes, never the key. */
const sectionLabel = (regions: RegionInfo[], key: ReportDomain, wrap: (title: string) => string) => (form: Record<string, string>) =>
  wrap(mergeSections(regions.find((item) => item.region === form.region)?.sections).find((section) => section.key === key)?.title ?? key);

const caseFields = (regions: RegionInfo[]): FieldConfig[] => [
  { key: "title", label: "Case title (do not reveal the diagnosis)", type: "text", required: true },
  { key: "subtitle", label: "Presenting complaint (short)", type: "text", required: true },
  { key: "code", label: "Case ID", type: "text", required: true, help: "e.g. WXR-ELB-009" },
  { key: "region", label: "Body region", type: "select", options: regions.map((item) => item.region) },
  { key: "difficulty", label: "Difficulty", type: "select", options: difficulties },
  { key: "views", label: "Images (views)", type: "views", wide: true },
  { key: "contributorId", label: "Contributor Name", type: "member", designation: "gold-standard-contributor", help: "The member who wrote the Gold Standard report. Shown to students on the case and its feedback." },
  { key: "reviewerId", label: "Reviewer Name", type: "member", designation: "senior-clinical-reviewer", help: "The member who independently reviewed the case. Must be a different person from the contributor." },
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
  ...reportDomains.map<FieldConfig>((domain) => ({ key: `goldStandard.sections.${domain.key}`, label: `Gold Standard — ${domain.title}`, labelFor: sectionLabel(regions, domain.key, (title) => `Gold Standard — ${title}`), type: "textarea", required: domain.key === "impression" })),
  ...reportDomains.flatMap<FieldConfig>((domain) => [
    { key: `rubric.${domain.key}.maxPoints`, label: `Rubric — ${domain.title} points`, labelFor: sectionLabel(regions, domain.key, (title) => `Rubric — ${title} points`), type: "number" },
    { key: `rubric.${domain.key}.keyPoints`, label: `Rubric — ${domain.title} key points`, labelFor: sectionLabel(regions, domain.key, (title) => `Rubric — ${title} key points`), type: "list", help: "One expected finding per line." },
  ]),
  { key: "acceptedTerminology", label: "Accepted terminology", type: "list" },
  { key: "whyItMatters.missedFinding", label: "Why it matters — commonly missed finding", type: "text" },
  { key: "whyItMatters.clinicalImpact", label: "Why it matters — clinical impact", type: "textarea" },
  { key: "whyItMatters.remediationTip", label: "Why it matters — tip", type: "textarea" },
];

const emptyDomains = Object.fromEntries(reportDomains.map((domain) => [domain.key, ""]));

export default function AdminCasesPage() {
  const regions = useRegions();
  const fields = useMemo(() => caseFields(regions), [regions]);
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
      validate={(item) => {
        if (item.contributorId && item.contributorId === item.reviewerId) return "Contributor and reviewer must be different members — the review has to be independent.";
        const rubric = (item.rubric ?? {}) as Record<string, { maxPoints?: number }>;
        const total = reportDomains.reduce((sum, domain) => sum + (Number(rubric[domain.key]?.maxPoints) || 0), 0);
        return total === 100 ? null : `Rubric points across the six sections must total 100 (currently ${total}).`;
      }}
      transform={(item) => ({ ...item, contributorId: item.contributorId || null, reviewerId: item.reviewerId || null, caseType: Array.isArray(item.views) && item.views.length > 1 ? "series" : "single" })}
      searchText={(item) => `${item.title} ${item.code} ${item.subtitle} ${item.region} ${item.pathology}`}
      columns={[
        { header: "Photo", cell: (item) => <CaseThumbs views={Array.isArray(item.views) ? (item.views as Array<{ label: string; image?: string }>) : []} /> },
        { header: "Case", cell: (item) => <div className="min-w-[190px]"><p className="font-semibold">{String(item.title)}</p><p className="text-[11px] text-brand-300">{String(item.code)} · {String(item.subtitle)}</p></div> },
        { header: "Contributor / Reviewer", cell: (item) => <AttributionCell contributorId={item.contributorId as string | undefined} reviewerId={item.reviewerId as string | undefined} /> },
        { header: "Details", cell: (item) => <p className="whitespace-nowrap text-xs leading-5 text-white/70">{String(item.region)}<br /><span className="text-white/50">{String(item.difficulty)}</span><br /><span className="capitalize text-white/50">{String(item.access)} case</span></p> },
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
        contributorId: "", reviewerId: "",
      })}
    />
  );
}
