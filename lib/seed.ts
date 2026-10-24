import { demoCases } from "@/lib/demo-data";
import { assessReport, type ReportContent } from "@/lib/feedback/engine";
import type { DraftRecord, ReportRecord } from "@/lib/store/reports";
import type { AccountState } from "@/lib/store/account";
import type { LearningState } from "@/lib/store/learning";

// Sample history for the built-in demo student accounts, so the dashboard, progress and billing
// screens have realistic content. Every sample record is flagged `sample: true` and labelled in
// the UI. Scores are produced by the same demo marking engine students use, so all figures agree.
// New sign-ups start empty. "Reset demo data" restores this state.

const DEMO_STUDENT_IDS = new Set(["demo-student-writexray-edu-au", "demo-chiro-writexray-edu-au", "demo-podiatry-writexray-edu-au"]);

export function isDemoAccount(userId: string) {
  return DEMO_STUDENT_IDS.has(userId);
}

function sampleReport(id: string, caseId: string, submittedAt: string, content: ReportContent, attemptId?: string): ReportRecord {
  const caseItem = demoCases.find((item) => item.id === caseId)!;
  return {
    id, caseId, caseCode: caseItem.code, caseTitle: caseItem.title, region: caseItem.region, mode: content.mode,
    sections: content.sections, text: content.text, impression: content.impression,
    attemptId, submittedAt, feedback: assessReport(caseItem, content), sample: true,
  };
}

const SAMPLE_REPORTS: ReportRecord[] = [
  sampleReport("rpt-sample-7", "chest-004", "2026-10-19T09:40:00.000Z", {
    mode: "exam",
    text: "Adequacy: PA and lateral chest radiographs with adequate inspiration.\nAlignment: Trachea central.\nBones: No rib fracture.\nJoints: Costophrenic angles sharp.\nSoft tissues: Airspace opacity in the right mid zone with air bronchograms, obscuring the right heart border. Heart size normal. No pleural effusion or pneumothorax.",
    impression: "Right middle lobe consolidation, consistent with pneumonia.",
  }, "att-sample-2"),
  sampleReport("rpt-sample-6", "elbow-001", "2026-10-07T04:15:00.000Z", {
    mode: "coach",
    sections: {
      adequacy: "AP and lateral projections of the right elbow. The lateral is a true lateral with the elbow flexed to 90 degrees. Adequate exposure.",
      alignment: "The anterior humeral line intersects the capitellum and the radiocapitellar line is maintained on both views. No dislocation.",
      bones: "Subtle cortical step at the radial neck, suspicious for a radial head fracture. No other fracture.",
      cartilage: "Joint spaces preserved and articular surfaces congruent.",
      softTissues: "Elevated anterior fat pad and a visible posterior fat pad, indicating a joint effusion.",
      impression: "Non-displaced radial head fracture with a joint effusion.",
    },
  }),
  sampleReport("rpt-sample-5", "shoulder-006", "2026-09-20T07:30:00.000Z", {
    mode: "coach",
    sections: {
      adequacy: "AP and scapular Y projections of the right shoulder. Positioning limited by pain but diagnostic exposure.",
      alignment: "The humeral head is displaced anterior and inferior to the glenoid, in keeping with an anterior glenohumeral dislocation. AC joint aligned.",
      bones: "No fracture of the proximal humerus seen.",
      cartilage: "The glenohumeral joint is incongruent.",
      softTissues: "Soft tissue swelling around the shoulder.",
      impression: "Anterior shoulder dislocation. Recommend post-reduction radiographs.",
    },
  }),
  sampleReport("rpt-sample-4", "wrist-003", "2026-09-06T02:10:00.000Z", {
    mode: "exam",
    text: "PA and lateral views of the right wrist. There is a fracture of the distal radius with dorsal angulation of the distal fragment. Soft tissue swelling around the wrist. Carpal bones appear normal.",
    impression: "Distal radius fracture, likely Colles type. Orthopaedic review.",
  }, "att-sample-1"),
  sampleReport("rpt-sample-3", "chest-004", "2026-08-26T05:45:00.000Z", {
    mode: "coach",
    sections: {
      adequacy: "PA and lateral chest. Adequate inspiration.",
      alignment: "Trachea is central.",
      bones: "No rib fracture seen.",
      cartilage: "Costophrenic angles are clear.",
      softTissues: "There is an area of increased density in the right lung mid zone. Heart size normal. No pleural effusion.",
      impression: "Right sided pneumonia. Recommend clinical correlation.",
    },
  }),
  sampleReport("rpt-sample-2", "knee-002", "2026-08-12T03:20:00.000Z", {
    mode: "coach",
    sections: {
      adequacy: "Weight-bearing AP and lateral projections of the left knee. Positioning and exposure are adequate.",
      alignment: "Mild varus alignment of the knee. No subluxation.",
      bones: "Osteophytes at the medial joint margins. No fracture. Bone density normal for age.",
      cartilage: "Narrowing of the medial joint space. Lateral compartment preserved.",
      softTissues: "No joint effusion.",
      impression: "Osteoarthritis of the medial compartment. No acute bony abnormality.",
    },
  }),
  sampleReport("rpt-sample-1", "elbow-001", "2026-08-04T06:00:00.000Z", {
    mode: "coach",
    sections: {
      adequacy: "AP and lateral views of the right elbow. Exposure looks ok.",
      alignment: "Alignment is normal, no dislocation.",
      bones: "No obvious fracture seen. Bones look normal.",
      cartilage: "Joint spaces normal.",
      softTissues: "Some soft tissue swelling.",
      impression: "No fracture. Soft tissue injury.",
    },
  }),
];

const SAMPLE_DRAFTS: DraftRecord[] = [
  {
    id: "drf-sample-1", caseId: "ankle-005", mode: "coach", createdAt: "2026-10-22T08:05:00.000Z", updatedAt: "2026-10-22T08:20:00.000Z", sample: true,
    sections: { adequacy: "AP, mortise and lateral projections of the left ankle. Adequate positioning.", alignment: "The mortise appears congruent." },
  },
];

const SAMPLE_ACCOUNT: AccountState = {
  payments: [
    { id: "pay-sample-2", receipt: "DEMO-TU0901", item: "Examiner Top-Up · 1 attempt", amountAud: 29, createdAt: "2026-09-01T01:00:00.000Z", sample: true },
    { id: "pay-sample-1", receipt: "DEMO-SP0716", item: "Semester Pass", amountAud: 99, createdAt: "2026-07-16T00:30:00.000Z", sample: true },
  ],
  grants: [
    { id: "grt-sample-2", source: "referral", amount: 3, label: "Study Buddy reward — Priya S. joined", createdAt: "2026-09-15T03:00:00.000Z", sample: true },
    { id: "grt-sample-1", source: "top-up", amount: 1, label: "Examiner Top-Up · 1 attempt", createdAt: "2026-09-01T01:00:00.000Z", sample: true },
  ],
  attempts: [
    { id: "att-sample-2", caseId: "chest-004", startedAt: "2026-10-19T09:29:00.000Z", durationSeconds: 720, status: "submitted", text: "", impression: "", reportId: "rpt-sample-7", submittedAt: "2026-10-19T09:40:00.000Z", sample: true },
    { id: "att-sample-1", caseId: "wrist-003", startedAt: "2026-09-06T02:00:00.000Z", durationSeconds: 720, status: "submitted", text: "", impression: "", reportId: "rpt-sample-4", submittedAt: "2026-09-06T02:10:00.000Z", sample: true },
  ],
  referrals: [
    { id: "ref-sample-2", name: "Tom W.", email: "tom.w@example.edu", status: "invited", createdAt: "2026-10-12T05:00:00.000Z", sample: true },
    { id: "ref-sample-1", name: "Priya S.", email: "priya.s@example.edu", status: "joined", plan: "semester", createdAt: "2026-09-10T05:00:00.000Z", joinedAt: "2026-09-15T03:00:00.000Z", sample: true },
  ],
};

const SAMPLE_LEARNING: LearningState = {
  savedArticles: ["silhouette-sign", "clear-impression"],
  savedGlossary: ["osteophyte", "air-bronchogram"],
  activity: [
    { kind: "article", ref: "clear-impression", label: "Writing a Clear Impression", at: "2026-10-20T10:00:00.000Z", sample: true },
    { kind: "glossary", ref: "silhouette-sign", label: "Silhouette Sign", at: "2026-10-18T09:00:00.000Z", sample: true },
    { kind: "toolkit", ref: "knee-checklist", label: "Knee Reporting Checklist", at: "2026-10-11T08:00:00.000Z", sample: true },
    { kind: "article", ref: "technical-adequacy", label: "Technical Adequacy", at: "2026-09-29T08:00:00.000Z", sample: true },
  ],
};

const NO_REPORTS: ReportRecord[] = [];
const NO_DRAFTS: DraftRecord[] = [];
const EMPTY_ACCOUNT: AccountState = { payments: [], grants: [], attempts: [], referrals: [] };
const EMPTY_LEARNING: LearningState = { savedArticles: [], savedGlossary: [], activity: [] };

// Each returns a stable reference so it can be used as a reactive-store fallback.
export const sampleReports = (userId: string) => (isDemoAccount(userId) ? SAMPLE_REPORTS : NO_REPORTS);
export const sampleDrafts = (userId: string) => (isDemoAccount(userId) ? SAMPLE_DRAFTS : NO_DRAFTS);
export const sampleAccount = (userId: string) => (isDemoAccount(userId) ? SAMPLE_ACCOUNT : EMPTY_ACCOUNT);
export const sampleLearning = (userId: string) => (isDemoAccount(userId) ? SAMPLE_LEARNING : EMPTY_LEARNING);
