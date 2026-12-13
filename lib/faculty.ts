// Academic designations for the WriteXrayReports faculty. A member holds at most one designation;
// cases credit a Gold Standard contributor and an independent clinical reviewer.

export type Designation = "gold-standard-contributor" | "senior-clinical-reviewer" | "educational-advisor";

export interface DesignationMeta {
  id: Designation;
  label: string;
  /** Plural form used in the Founding Faculty overview. */
  plural: string;
  description: string;
}

export const designations: DesignationMeta[] = [
  { id: "gold-standard-contributor", label: "Gold Standard Contributor", plural: "Gold Standard Contributors", description: "Reference report development" },
  { id: "senior-clinical-reviewer", label: "Senior Clinical Reviewer", plural: "Senior Clinical Reviewers", description: "Independent clinical quality assurance" },
  { id: "educational-advisor", label: "Educational Advisor", plural: "Educational Advisors", description: "Assessment and curriculum guidance" },
];

export function designationMeta(id: Designation | undefined | null) {
  return designations.find((item) => item.id === id);
}

/** Full title as shown on attributions, e.g. "Founding Gold Standard Contributor". */
export function designationTitle(member: { designation?: Designation | null; founding?: boolean }) {
  const meta = designationMeta(member.designation);
  if (!meta) return "";
  return member.founding ? `Founding ${meta.label}` : meta.label;
}

export function initials(name: string) {
  const parts = name.replace(/^(Dr\.?|Assoc\.? Prof\.?|Prof\.?|Mr\.?|Ms\.?|Mrs\.?)\s+/i, "").split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase() || "?";
}
