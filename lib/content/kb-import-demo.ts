import { kbRegions, knowledgeTypes, type ExamRelevance, type KbRegion, type KnowledgeArticle, type KnowledgeType } from "./knowledge-base";

// DEMO spreadsheet import for the Knowledge Base (Phase 1, frontend only). The chosen file is never
// read: the preview always uses the sample rows below. A real import would parse the uploaded sheet
// (or a synced Google Sheet) into the same SheetRow shape and reuse analyseRows/applyImport.

export interface SheetRow {
  row: number;
  kbId: string;
  title: string;
  category: string;
  region: string;
  knowledgeType: string;
  examRelevance: string;
  readTime: string;
  summary: string;
  learningObjective: string;
}

export const DEMO_SHEET_NAME = "WXR_Knowledge_Base_Master.xlsx";

export const demoSheetColumns = ["KB ID", "Title", "Category", "Region", "Knowledge Type", "Exam Relevance", "Read Time", "Summary", "Learning Objective"];

export const demoSheetRows: SheetRow[] = [
  { row: 2, kbId: "KB-AGE-012", title: "Age-Related Alignment Changes", category: "Anatomy & Alignment", region: "Spine", knowledgeType: "Concept", examRelevance: "High", readTime: "10 min read", summary: "", learningObjective: "Distinguish normal age-related alignment change from pathology." },
  { row: 3, kbId: "KB-REP-007", title: "Objective Description", category: "Reporting Skills", region: "General", knowledgeType: "Reporting Skill", examRelevance: "High", readTime: "6 min read", summary: "", learningObjective: "Describe findings objectively before interpreting them." },
  { row: 4, kbId: "KB-IMG-009", title: "Radiographic Image Assessment", category: "Image Quality", region: "General", knowledgeType: "Image Assessment", examRelevance: "Medium", readTime: "6 min read", summary: "", learningObjective: "Assess projection, positioning and exposure before reporting." },
  { row: 5, kbId: "KB-TRA-003", title: "Identifying Traumatic Changes", category: "Trauma", region: "General", knowledgeType: "Pathology", examRelevance: "High", readTime: "8 min read", summary: "", learningObjective: "Recognise the radiographic signs of acute trauma." },
  { row: 6, kbId: "KB-UPL-013", title: "Scaphoid Fracture Assessment", category: "Trauma", region: "Upper Limb", knowledgeType: "Pathology", examRelevance: "High", readTime: "7 min read", summary: "Recognise subtle scaphoid waist fractures and know when dedicated scaphoid views are needed.", learningObjective: "Identify scaphoid fractures and recommend appropriate follow-up imaging." },
  { row: 7, kbId: "KB-LWL-014", title: "Ankle Mortise Evaluation", category: "Anatomy & Alignment", region: "Lower Limb", knowledgeType: "Image Assessment", examRelevance: "Medium", readTime: "6 min read", summary: "Assess the medial, superior and lateral clear spaces to detect mortise widening after injury.", learningObjective: "Measure and report ankle mortise congruity." },
  { row: 8, kbId: "KB-PEL-015", title: "Hip Joint Space Assessment", category: "Anatomy & Alignment", region: "Pelvis & Hip", knowledgeType: "Anatomy", examRelevance: "Medium", readTime: "5 min read", summary: "A systematic approach to hip joint space width, congruity and early degenerative change.", learningObjective: "Describe hip joint space using precise, comparative language." },
  { row: 9, kbId: "KB-CHE-016", title: "Pneumothorax Signs", category: "Chest", region: "Chest", knowledgeType: "Pathology", examRelevance: "High", readTime: "6 min read", summary: "Visceral pleural line, absent lung markings and the deep sulcus sign.", learningObjective: "" },
  { row: 10, kbId: "KB-SPN-017", title: "Cervical Spine Contour Lines", category: "Anatomy & Alignment", region: "Neck", knowledgeType: "Anatomy", examRelevance: "High", readTime: "7 min read", summary: "The four contour lines of the lateral cervical spine.", learningObjective: "Trace the cervical contour lines on a lateral radiograph." },
];

export type RowStatus = "new" | "update" | "unchanged" | "error";

export interface RowChange { field: string; from: string; to: string }

export interface AnalysedRow extends SheetRow {
  status: RowStatus;
  changes: RowChange[];
  error?: string;
}

const compared: Array<{ key: keyof SheetRow & keyof KnowledgeArticle; label: string }> = [
  { key: "title", label: "Title" },
  { key: "category", label: "Category" },
  { key: "region", label: "Region" },
  { key: "knowledgeType", label: "Knowledge type" },
  { key: "examRelevance", label: "Exam relevance" },
  { key: "readTime", label: "Read time" },
];

function validate(row: SheetRow) {
  if (!row.kbId.trim()) return "KB ID is required.";
  if (!row.title.trim()) return "Title is required.";
  if (!kbRegions.includes(row.region as KbRegion)) return `Region “${row.region}” isn't a Knowledge Base region.`;
  if (!knowledgeTypes.includes(row.knowledgeType as KnowledgeType)) return `Knowledge type “${row.knowledgeType}” isn't recognised.`;
  if (!["High", "Medium", "Low"].includes(row.examRelevance)) return "Exam relevance must be High, Medium or Low.";
  if (!row.learningObjective.trim()) return "Learning Objective is required.";
  return undefined;
}

/** Compares each sheet row with the current Knowledge Base by its permanent KB ID. */
export function analyseRows(rows: SheetRow[], articles: KnowledgeArticle[]): AnalysedRow[] {
  return rows.map((row) => {
    const error = validate(row);
    if (error) return { ...row, status: "error", changes: [], error };
    const existing = articles.find((article) => article.kbId.toLowerCase() === row.kbId.toLowerCase());
    if (!existing) return { ...row, status: "new", changes: [] };
    const changes = compared
      .filter(({ key }) => String(existing[key] ?? "") !== row[key])
      .map(({ key, label }) => ({ field: label, from: String(existing[key] ?? ""), to: row[key] }));
    return { ...row, status: changes.length ? "update" : "unchanged", changes };
  });
}

/** Returns the Knowledge Base with new rows added (as drafts if requested) and changed fields updated. */
export function applyImport(articles: KnowledgeArticle[], rows: AnalysedRow[], blank: () => KnowledgeArticle, asDrafts: boolean, slugify: (value: string) => string) {
  const next = articles.map((article) => {
    const row = rows.find((item) => item.status === "update" && item.kbId.toLowerCase() === article.kbId.toLowerCase());
    if (!row) return article;
    return { ...article, title: row.title, category: row.category, region: row.region as KbRegion, knowledgeType: row.knowledgeType as KnowledgeType, examRelevance: row.examRelevance as ExamRelevance, readTime: row.readTime };
  });
  const created = rows.filter((row) => row.status === "new").map((row) => {
    let slug = slugify(row.title);
    while (next.some((article) => article.slug === slug)) slug = `${slug}-${row.kbId.toLowerCase()}`;
    return {
      ...blank(), kbId: row.kbId, slug, title: row.title, cardTitle: row.title, category: row.category, region: row.region as KbRegion,
      knowledgeType: row.knowledgeType as KnowledgeType, examRelevance: row.examRelevance as ExamRelevance, readTime: row.readTime,
      summary: row.summary, description: row.summary, learningObjective: [row.learningObjective], coreConcept: row.summary,
      status: asDrafts ? ("draft" as const) : ("published" as const),
    };
  });
  return [...created, ...next];
}
