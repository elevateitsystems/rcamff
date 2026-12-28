import { practiceApi } from "@/lib/api/services";
import type { CoachKind as ApiCoachKind, CoachMessageView } from "@/lib/api/types";
import type { ReportDomain } from "@/lib/feedback/engine";

// Radiographic Coach (Coach Mode). Every response comes from the backend (POST /coach/respond): AI
// coaching with a guide-content fallback. It never receives or reveals the diagnosis, Gold Standard
// or rubric, and never writes the report.

export type CoachKind = ApiCoachKind;

export interface CoachLink {
  label: string;
  href: string;
}

export interface CoachMessage {
  id: string;
  role: "student" | "coach";
  domain: ReportDomain;
  kind: CoachKind;
  title?: string;
  text: string;
  bullets?: string[];
  links?: CoachLink[];
  source?: CoachMessageView["source"];
}

/** The progressive assistance ladder for each section. */
export const coachStages = ["Question", "Hint", "Explanation", "Knowledge Base"] as const;

export const coachSuggestedQuestions: Record<ReportDomain, string[]> = {
  adequacy: ["What should I include in adequacy?", "Which terms describe image quality?"],
  alignment: ["Which lines should I check?", "How do I describe normal alignment?"],
  bones: ["How should I search the bones?", "What words describe a fracture?"],
  cartilage: ["How do I assess the joint spaces?", "How do I report a normal joint?"],
  softTissues: ["Which soft tissues matter here?", "What terms describe soft-tissue signs?"],
  impression: ["How do I write a good impression?", "Should I add a recommendation?"],
};

/** Short descriptions shown on each step of the assistance ladder before it is revealed. */
export const coachStageIntros: Record<(typeof coachStages)[number], { lead: string; action: string; loading: string }> = {
  Question: { lead: "Start here. A guiding question points you in the right direction without giving the answer away.", action: "Show guiding question", loading: "Preparing a guiding question…" },
  Hint: { lead: "Still stuck after the question? A hint narrows down where to look on these images.", action: "Reveal hint", loading: "Finding a hint for this case…" },
  Explanation: { lead: "Get the method explained, with a checklist of what to look at for this region.", action: "Explain the method", loading: "Writing an explanation…" },
  "Knowledge Base": { lead: "Recommended Knowledge Base articles that teach this section in more depth.", action: "Recommend reading", loading: "Choosing articles for you…" },
};

let counter = 0;
const nextId = () => `student-${Date.now().toString(36)}-${(counter += 1)}`;

/** One coaching step from the backend (`stage` = how many steps of the ladder were already shown). */
export const coachEngine = {
  stage: (caseId: string, domain: ReportDomain, stage: number): Promise<CoachMessage> => practiceApi.coach({ caseId, domain, kind: "stage", stage }),
  terminology: (caseId: string, domain: ReportDomain): Promise<CoachMessage> => practiceApi.coach({ caseId, domain, kind: "terminology" }),
  check: (caseId: string, domain: ReportDomain, text: string): Promise<CoachMessage> => practiceApi.coach({ caseId, domain, kind: "check", sectionText: text.slice(0, 700) }),
  reply: (caseId: string, domain: ReportDomain, question: string, text?: string): Promise<CoachMessage> => practiceApi.coach({ caseId, domain, kind: "reply", question: question.slice(0, 240), sectionText: text?.trim() ? text.slice(0, 700) : undefined }),
};

export function studentMessage(domain: ReportDomain, text: string): CoachMessage {
  return { id: nextId(), role: "student", domain, kind: "question", text };
}
