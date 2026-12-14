import type { ReportDomain, ReportMode } from "@/lib/feedback/engine";

// Case model shared by the student and admin screens. The cases themselves come from the backend
// (GET /cases for students, GET /admin/cases for admins) — nothing is seeded locally.

export type BodyRegion = "Elbow" | "Knee" | "Wrist" | "Chest" | "Ankle" | "Shoulder";
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export type CaseType = "single" | "series";
export type CaseAccess = "free" | "premium";
export type Profession = "Radiography" | "Chiropractic" | "Podiatry" | "Medical";

export const bodyRegions: BodyRegion[] = ["Elbow", "Knee", "Wrist", "Chest", "Ankle", "Shoulder"];
export const difficulties: Difficulty[] = ["Beginner", "Intermediate", "Advanced"];

export interface CaseView {
  label: string;
  /** Supplied demo image. When absent the viewer shows a labelled placeholder. */
  image?: string;
}

export interface DomainRubric {
  maxPoints: number;
  keyPoints: string[];
}

export interface CaseItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  region: BodyRegion;
  modality: "X-Ray";
  examination: string;
  /** Used for search and admin only — never shown before submission. */
  pathology: string;
  difficulty: Difficulty;
  caseType: CaseType;
  views: CaseView[];
  access: CaseAccess;
  modes: ReportMode[];
  examMinutes: number;
  averageCompletionMinutes: number;
  targetProfessions: Profession[];
  presentingQuestion: string;
  reportingTask: string;
  learningObjectives: string[];
  patient: {
    age: number;
    gender: "Male" | "Female";
    clinicalHistory: string;
    indication: string;
    referrer: string;
  };
  goldStandard: {
    sections: Record<ReportDomain, string>;
    author: string;
  };
  rubric: Record<ReportDomain, DomainRubric>;
  acceptedTerminology: string[];
  /** Progressive, case-aware Coach Mode prompts. They direct attention but never state the finding. */
  coachHints: Record<ReportDomain, string[]>;
  relatedArticles: string[];
  whyItMatters: {
    missedFinding: string;
    clinicalImpact: string;
    remediationTip: string;
  };
  featured?: boolean;
  /** Member id of the Gold Standard contributor credited on this case. */
  contributorId?: string;
  /** Member id of the independent clinical reviewer. */
  reviewerId?: string;
}

/** The first supplied image for a case, if any (thumbnails fall back to a labelled placeholder). */
export function caseThumbnail(caseItem: { views: CaseView[] }) {
  return caseItem.views.find((view) => view.image)?.image;
}

export function caseTypeLabel(caseItem: { caseType?: CaseType; views: CaseView[] }) {
  return caseItem.caseType === "single" ? "Single view" : `Series · ${caseItem.views.length} views`;
}
