// Knowledge Base content model. Every article has a permanent KB ID (e.g. KB-AGE-012) that the
// future backend, the AI Coach/Examiner and the Related Cases/Learning links all key on. Fields under
// `ai` are internal metadata for future AI integration and are NEVER shown to students.
// Articles themselves come from the backend (GET /knowledge-base).

export type KnowledgeType = "Concept" | "Anatomy" | "Reporting Skill" | "Image Assessment" | "Pathology" | "Pitfall";
export type KbRegion = "Spine" | "Chest" | "Upper Limb" | "Lower Limb" | "Pelvis & Hip" | "General";
export type ExamRelevance = "High" | "Medium" | "Low";

export const knowledgeTypes: KnowledgeType[] = ["Concept", "Anatomy", "Reporting Skill", "Image Assessment", "Pathology", "Pitfall"];
export const kbRegions: KbRegion[] = ["Spine", "Chest", "Upper Limb", "Lower Limb", "Pelvis & Hip", "General"];

export interface KbRegionInfo { region: string; points: string[] }
export interface KbComparisonRow { feature: string; left: string; right: string }
export interface KbComparison { title: string; leftLabel: string; rightLabel: string; rows: KbComparisonRow[] }
export interface KbStep { title: string; detail: string }
export interface KbExample { label: string; text: string }
export interface KbReference { title: string; author?: string; year?: string; url?: string; example?: boolean }
/** Generic content block (used by articles migrated from the earlier KB format). */
export interface KbSection { title: string; description: string; example: string; takeaway: string }

/** Internal metadata for the future AI Coach and AI Examiner. Never rendered to students. */
export interface KbAiMetadata {
  teachingFocus: string;
  feedbackTemplate: string;
  reviewNotes: string;
}

export interface KnowledgeArticle {
  /** Permanent identifier — never changes, even if the title or slug does. */
  kbId: string;
  slug: string;
  title: string;
  cardTitle: string;
  category: string;
  subcategory: string;
  region: KbRegion;
  knowledgeType: KnowledgeType;
  /** Short learning description shown on cards. */
  summary: string;
  /** Introduction shown under the title. */
  description: string;
  readTime: string;
  image: string;
  imageAlt: string;
  keywords: string[];
  keyTerms: string[];
  examRelevance: ExamRelevance;
  learningObjective: string[];
  coreConcept: string;
  definition?: string;
  causes?: { intro: string; points: string[] };
  normalAppearance?: string[];
  regionInfo?: KbRegionInfo[];
  comparison?: KbComparison;
  assessment?: KbStep[];
  reportingExamples?: KbExample[];
  commonErrors?: string[];
  pearl?: string;
  practice?: string;
  keyPoints?: string[];
  sections?: KbSection[];
  /** Case ids from the Case Library. */
  relatedCases: string[];
  /** Article slugs. */
  relatedArticles: string[];
  /** Glossary term slugs. */
  relatedGlossary: string[];
  references: KbReference[];
  ai: KbAiMetadata;
  /** True for placeholder content that has not been supplied or approved by the client. */
  demo?: boolean;
  status?: "published" | "draft";
}

/** Finds an article by slug or by its permanent KB ID (case-insensitive). */
export function getKnowledgeArticle(slugOrId: string, articles: KnowledgeArticle[]) {
  const key = slugOrId.toLowerCase();
  return articles.find((article) => article.slug === slugOrId || article.kbId.toLowerCase() === key);
}

/** Text searched by the Knowledge Base search box. AI metadata is deliberately excluded. */
export function searchableText(article: KnowledgeArticle) {
  return [
    article.title, article.kbId, article.category, article.subcategory, article.region, article.knowledgeType, article.summary, article.description,
    article.keywords.join(" "), article.keyTerms.join(" "), article.learningObjective.join(" "), article.coreConcept, article.definition ?? "",
    article.causes?.points.join(" ") ?? "", (article.normalAppearance ?? []).join(" "), (article.regionInfo ?? []).map((item) => `${item.region} ${item.points.join(" ")}`).join(" "),
    (article.assessment ?? []).map((step) => `${step.title} ${step.detail}`).join(" "), (article.commonErrors ?? []).join(" "), article.pearl ?? "",
    (article.keyPoints ?? []).join(" "), (article.sections ?? []).map((section) => `${section.title} ${section.description}`).join(" "),
  ].join(" ").toLowerCase();
}
