import { demoKnowledgeArticles } from "./knowledge-base-demo";

// Knowledge Base content model. Every article has a permanent KB ID (e.g. KB-AGE-012) that the
// future backend, the AI Coach/Examiner and the Related Cases/Learning links all key on. Fields under
// `ai` are internal metadata for future AI integration and are NEVER shown to students.
// Replace the demonstration articles with the client's KB documents by supplying the same shape.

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

// ---- Articles from the earlier KB format, adapted to the current model ----
interface LegacyArticle {
  slug: string;
  category: string;
  title: string;
  cardTitle: string;
  summary: string;
  description: string;
  readTime: string;
  image: string;
  imageAlt: string;
  concept: string;
  overview: string[];
  keyPoints: string[];
  sections: KbSection[];
  examples: string[];
}

const legacyArticles: LegacyArticle[] = [
  {
    slug: "mechanisms-of-injury",
    category: "Clinical concepts",
    title: "Mechanisms of Injury",
    cardTitle: "Mechanisms of injury",
    summary: "Understand how physical forces produce predictable patterns of injury.",
    description:
      "Understanding how injuries occur helps you predict likely findings, identify associated injuries and interpret radiographs in the clinical context.",
    readTime: "7 min read",
    image: "/assets/students at study table.png",
    imageAlt: "Radiography student reviewing musculoskeletal imaging",
    concept:
      "Always consider the mechanism of injury with the clinical history and radiographic findings.",
    overview: [
      "The mechanism of injury describes the physical forces involved in an event that lead to tissue damage. Correctly identifying the mechanism is essential for predicting the pattern of injury and ensuring no associated injuries are missed.",
    ],
    keyPoints: [
      "The mechanism helps predict the pattern and severity of injury.",
      "High-energy mechanisms can carry a higher risk of multiple injuries.",
      "Always consider associated injuries based on the mechanism.",
      "Correlate the mechanism with clinical and radiographic findings.",
    ],
    sections: [
      {
        title: "Direct impact",
        description: "Force is applied directly to a body part.",
        example: "Motor-vehicle collision, fall onto an object or assault.",
        takeaway: "Fractures, contusions and internal organ injury.",
      },
      {
        title: "Compression",
        description: "A force squeezes or crushes a body part.",
        example: "Axial load to the spine or a crush injury.",
        takeaway: "Vertebral compression fractures and rib fractures.",
      },
      {
        title: "Shear",
        description: "Parallel forces act in opposite directions, causing tissues to slide.",
        example: "Seat-belt injury or traumatic dislocation.",
        takeaway: "Ligament tears and avulsion fractures.",
      },
      {
        title: "Torsion",
        description: "Rotational force causes twisting of a body part.",
        example: "Sports injury or motor-vehicle collision.",
        takeaway: "Meniscal tears and spiral fractures.",
      },
      {
        title: "Tension",
        description: "Force acts to pull tissues apart.",
        example: "Avulsion injury or excessive stretching.",
        takeaway: "Tendon avulsions and ligament tears.",
      },
    ],
    examples: [
      "Rib fracture — direct impact",
      "Calcaneal fracture — axial load",
      "Spiral fracture — torsion",
      "Avulsion fracture — tension",
    ],
  },
  {
    slug: "silhouette-sign",
    category: "Chest anatomy",
    title: "Understanding the silhouette sign",
    cardTitle: "The silhouette sign",
    summary: "Use border loss to localise adjacent chest pathology.",
    description:
      "Learn how an obscured thoracic border can help you localise airspace disease and describe it confidently in a radiographic report.",
    readTime: "6 min read",
    image: "/assets/chest_xray1.png",
    imageAlt: "Chest radiograph used to study the silhouette sign",
    concept:
      "The silhouette sign occurs when two structures of similar radiographic density touch, causing their shared border to disappear.",
    overview: [
      "On a well-exposed chest radiograph, interfaces between air-filled lung and soft-tissue structures create visible borders. Loss of one of these borders is a localisation clue rather than a diagnosis on its own.",
      "The most useful approach is to identify exactly which border has disappeared, then match that border with the adjacent lobe or segment.",
    ],
    keyPoints: [
      "Border loss helps localise, but does not diagnose, pathology.",
      "Compare both heart borders and both hemidiaphragms.",
      "Confirm the finding on a second projection whenever available.",
      "Describe the opacity before offering an impression.",
    ],
    sections: [
      {
        title: "Right heart border",
        description:
          "The right middle lobe lies directly beside the right heart border on the frontal projection.",
        example: "Loss of the right heart border with adjacent opacity.",
        takeaway: "Think right middle lobe airspace disease or collapse.",
      },
      {
        title: "Left heart border",
        description:
          "The lingula contacts the left cardiac contour and can obscure it when affected.",
        example: "Ill-defined left cardiac border with lingular opacity.",
        takeaway: "Localise the process to the lingula.",
      },
      {
        title: "Hemidiaphragms",
        description:
          "Lower-lobe disease may erase part of a hemidiaphragm while the adjacent heart border remains visible.",
        example: "Posterior basal opacity obscuring the right hemidiaphragm.",
        takeaway: "Assess the lower lobes and costophrenic angles carefully.",
      },
      {
        title: "Confirming localisation",
        description:
          "A lateral radiograph can show whether the opacity sits anteriorly or posteriorly and may reveal volume loss.",
        example: "Triangular anterior opacity on the lateral view.",
        takeaway: "Use all available projections before finalising the report.",
      },
    ],
    examples: [
      "Right middle lobe consolidation",
      "Lingular airspace opacity",
      "Lower-lobe collapse",
    ],
  },
  {
    slug: "clear-impression",
    category: "Professional reporting",
    title: "Writing a clear impression",
    cardTitle: "Clear impressions",
    summary: "Turn observations into a concise, clinically useful conclusion.",
    description:
      "Build an impression that prioritises the important finding, answers the clinical question and communicates the right level of certainty.",
    readTime: "5 min read",
    image: "/assets/students at study table.png",
    imageAlt: "Radiography student reviewing a report",
    concept:
      "A strong impression synthesises the findings; it does not simply repeat the body of the report.",
    overview: [
      "The impression is often the first part of a report a referrer reads. It should make the most important result immediately clear and relate that result to the clinical question.",
      "Use a short, ordered structure: major positive finding, important associated finding, then a recommendation only when it will change management.",
    ],
    keyPoints: [
      "Lead with the most clinically important conclusion.",
      "Answer the referral question directly.",
      "Match diagnostic certainty to the available evidence.",
      "Avoid repeating every observation from the findings.",
    ],
    sections: [
      {
        title: "Prioritise the finding",
        description: "Order the impression by clinical importance rather than by the order used to inspect the image.",
        example: "Focal right lower-lobe airspace opacity, suspicious for pneumonia.",
        takeaway: "Make the main conclusion the first sentence.",
      },
      {
        title: "Use calibrated language",
        description: "Words such as consistent with, suspicious for and may represent communicate different levels of confidence.",
        example: "Findings are suspicious for a small pleural effusion.",
        takeaway: "Do not overstate certainty when appearances are non-specific.",
      },
      {
        title: "Include useful negatives",
        description: "A relevant negative can be valuable when it directly addresses the reason for imaging.",
        example: "No focal airspace opacity or pleural effusion.",
        takeaway: "Include negatives selectively, not as a checklist.",
      },
      {
        title: "Recommend with purpose",
        description: "A recommendation should be specific, justified by the finding and appropriate to the clinical context.",
        example: "Follow-up chest radiograph after treatment is suggested to document resolution.",
        takeaway: "Recommend only when the next step is supported and actionable.",
      },
    ],
    examples: ["Suspected pneumonia", "No acute osseous injury", "Interval follow-up advice"],
  },
  {
    slug: "systematic-chest-review",
    category: "Clinical reasoning",
    title: "A systematic chest review",
    cardTitle: "Systematic chest review",
    summary: "Reduce missed findings with a repeatable interpretation sequence.",
    description:
      "Use a consistent search pattern that covers image quality, lungs, pleura, mediastinum, bones and soft tissues every time.",
    readTime: "8 min read",
    image: "/assets/chest_xray.png",
    imageAlt: "Chest radiograph for systematic review",
    concept:
      "A reliable search pattern protects attention: it reduces the chance that one obvious abnormality hides a second important finding.",
    overview: [
      "There is no single perfect review sequence. The best sequence is one that covers every region, works on both normal and abnormal studies, and is repeated consistently.",
      "Begin with technical adequacy because projection, rotation, inspiration and exposure can change the apparent size or density of anatomy.",
    ],
    keyPoints: [
      "Confirm identity, date, projection and prior imaging first.",
      "Assess technical adequacy before pathology.",
      "Review the hidden areas deliberately.",
      "Perform a final check after identifying an abnormality.",
    ],
    sections: [
      {
        title: "Technical review",
        description: "Check projection, rotation, inspiration, exposure and anatomical coverage before interpreting appearances.",
        example: "Low-volume AP image with mild patient rotation.",
        takeaway: "Recognise when technique may mimic disease.",
      },
      {
        title: "Airways and lungs",
        description: "Trace the trachea, compare lung volumes and inspect each lung zone side by side.",
        example: "Focal opacity in the left lower zone.",
        takeaway: "Compare equivalent regions rather than scanning one lung at a time.",
      },
      {
        title: "Pleura and mediastinum",
        description: "Check the apices and costophrenic angles, then assess hila, mediastinal contours and heart size.",
        example: "Small blunting of the right costophrenic angle.",
        takeaway: "Give the edges and central structures their own review pass.",
      },
      {
        title: "Bones and final check",
        description: "Review ribs, clavicles, shoulders, spine and visible soft tissues before returning to the clinical question.",
        example: "Healing posterolateral rib fracture seen on the final review.",
        takeaway: "A deliberate last look helps prevent satisfaction-of-search errors.",
      },
    ],
    examples: ["Hidden apical lesion", "Small pleural effusion", "Incidental rib fracture"],
  },
  {
    slug: "technical-adequacy",
    category: "Image quality",
    title: "Assessing technical adequacy",
    cardTitle: "Technical adequacy",
    summary: "Judge image quality before deciding whether an apparent finding is real.",
    description:
      "Recognise how projection, rotation, inspiration, exposure and coverage affect the appearance of a chest radiograph.",
    readTime: "7 min read",
    image: "/assets/xray_black.png",
    imageAlt: "Radiographic image representing technical image assessment",
    concept:
      "Technical quality is part of interpretation because image acquisition can create, conceal or exaggerate apparent pathology.",
    overview: [
      "A technically limited radiograph may still be diagnostic, but its limitations must be recognised before normal and abnormal appearances are judged.",
      "Describe limitations when they materially affect the interpretation, and avoid attributing a technical artefact to disease.",
    ],
    keyPoints: [
      "Identify AP, PA and lateral projections.",
      "Check rotation using consistent anatomical landmarks.",
      "Relate lung volume to apparent cardiac and basal density.",
      "State limitations that affect confidence.",
    ],
    sections: [
      {
        title: "Projection",
        description: "AP projection magnifies the heart and often accompanies lower inspiration or supine positioning.",
        example: "Portable AP chest radiograph with apparent cardiac enlargement.",
        takeaway: "Account for projection before judging heart size.",
      },
      {
        title: "Rotation",
        description: "Compare the medial clavicles with the spinous processes and assess symmetry of the thorax.",
        example: "Rotation producing asymmetric hilar prominence.",
        takeaway: "Do not mistake positional asymmetry for pathology.",
      },
      {
        title: "Inspiration",
        description: "Low lung volumes crowd basal markings and can make the cardiomediastinal silhouette appear larger.",
        example: "Bibasal crowding on a low-volume film.",
        takeaway: "Consider volume before calling basal airspace change.",
      },
      {
        title: "Exposure and coverage",
        description: "Ensure the thorax is included and that density allows meaningful assessment of lung and mediastinal structures.",
        example: "Clipped costophrenic angle limiting evaluation for effusion.",
        takeaway: "Name the anatomy that cannot be assessed confidently.",
      },
    ],
    examples: ["AP cardiac magnification", "Rotational asymmetry", "Low-volume basal crowding"],
  },
  {
    slug: "airspace-opacity",
    category: "Pathology",
    title: "Understanding airspace opacity",
    cardTitle: "Airspace opacity",
    summary: "Differentiate consolidation, collapse and other causes of increased lung opacity.",
    description:
      "Use distribution, air bronchograms, volume change and associated signs to reason through increased pulmonary density.",
    readTime: "9 min read",
    image: "/assets/chest_xray1.png",
    imageAlt: "Chest radiograph used to study airspace opacity",
    concept:
      "Airspace opacity is a radiographic pattern with several possible causes; distribution and associated signs narrow the differential.",
    overview: [
      "Airspace filling replaces normally aerated lung and increases radiographic density. The appearance may be focal, multifocal or diffuse and may contain air bronchograms.",
      "Always assess for volume loss, pleural fluid, vascular change and the silhouette sign before suggesting a cause.",
    ],
    keyPoints: [
      "Describe pattern and distribution before diagnosis.",
      "Look for air bronchograms and silhouette signs.",
      "Volume loss supports collapse rather than simple consolidation.",
      "Integrate imaging with the clinical history.",
    ],
    sections: [
      {
        title: "Distribution",
        description: "Decide whether the opacity is lobar, segmental, patchy, perihilar or diffuse.",
        example: "Confluent right lower-zone airspace opacity.",
        takeaway: "A precise location makes the report more useful.",
      },
      {
        title: "Air bronchograms",
        description: "Visible air-filled bronchi within opacity support an airspace process but are not specific to infection.",
        example: "Air bronchograms within left perihilar opacity.",
        takeaway: "Treat air bronchograms as a pattern clue, not a diagnosis.",
      },
      {
        title: "Volume change",
        description: "Fissural displacement, hilar shift and elevation of a hemidiaphragm indicate loss of volume.",
        example: "Triangular opacity with upward fissural displacement.",
        takeaway: "Volume loss raises collapse in the differential.",
      },
      {
        title: "Clinical integration",
        description: "Symptoms, time course and prior imaging help distinguish infection, oedema, haemorrhage and atelectasis.",
        example: "New focal opacity in a patient with fever and cough.",
        takeaway: "Use cautious diagnostic language when the pattern is non-specific.",
      },
    ],
    examples: ["Lobar consolidation", "Segmental collapse", "Pulmonary oedema pattern"],
  },
  {
    slug: "precise-language",
    category: "Terminology",
    title: "Using precise reporting language",
    cardTitle: "Precise language",
    summary: "Replace vague descriptions with accepted professional radiographic terms.",
    description:
      "Describe density, location, distribution and morphology clearly while separating observed evidence from diagnostic interpretation.",
    readTime: "5 min read",
    image: "/assets/students at study table.png",
    imageAlt: "Student developing professional radiographic reporting language",
    concept:
      "Precise language lets another clinician understand what you observed, where it is and how confident you are without seeing the image.",
    overview: [
      "A useful finding is specific enough to be reproducible. Terms such as opacity, lucency, displaced and obscured describe visible evidence more clearly than vague words such as shadow.",
      "Keep the findings observational. Reserve diagnostic synthesis and certainty statements for the impression.",
    ],
    keyPoints: [
      "Name the finding and its exact location.",
      "Describe morphology and distribution when relevant.",
      "Avoid vague or conversational terminology.",
      "Separate observation from interpretation.",
    ],
    sections: [
      {
        title: "Describe the evidence",
        description: "Start with what is visibly different in density, contour, alignment or position.",
        example: "Patchy airspace opacity in the right lower zone.",
        takeaway: "Use observable features before naming a disease.",
      },
      {
        title: "Localise precisely",
        description: "Use side, zone, bone, segment or anatomical relationship to remove ambiguity.",
        example: "Transverse lucency through the distal radial metaphysis.",
        takeaway: "Avoid location words that another reader could interpret differently.",
      },
      {
        title: "Qualify morphology",
        description: "Size, margin, orientation and distribution can materially change the interpretation.",
        example: "Well-defined 8 mm rounded nodular opacity.",
        takeaway: "Include qualifiers that affect the differential.",
      },
      {
        title: "Calibrate certainty",
        description: "Make clear whether the diagnosis is definite, likely, possible or unsupported.",
        example: "Appearance is suspicious for a non-displaced fracture.",
        takeaway: "Let the strength of the evidence determine the wording.",
      },
    ],
    examples: ["Specific fracture description", "Measured focal opacity", "Calibrated diagnostic impression"],
  },
];

const legacyMeta: Record<string, { kbId: string; subcategory: string; region: KbRegion; knowledgeType: KnowledgeType; relatedCases: string[]; relatedArticles: string[]; relatedGlossary: string[]; keywords: string[] }> = {
  "mechanisms-of-injury": { kbId: "KB-TRA-001", subcategory: "Mechanism of injury", region: "General", knowledgeType: "Concept", relatedCases: ["elbow-001", "wrist-003", "ankle-005"], relatedArticles: ["identifying-traumatic-changes", "precise-language"], relatedGlossary: ["avulsion-fracture", "cortical-breach"], keywords: ["trauma", "fracture", "force", "mechanism"] },
  "silhouette-sign": { kbId: "KB-CHE-002", subcategory: "Airspace disease", region: "Chest", knowledgeType: "Image Assessment", relatedCases: ["chest-004"], relatedArticles: ["airspace-opacity", "systematic-chest-review"], relatedGlossary: ["silhouette-sign", "consolidation"], keywords: ["silhouette", "heart border", "consolidation", "chest"] },
  "clear-impression": { kbId: "KB-REP-005", subcategory: "Clinical impression", region: "General", knowledgeType: "Reporting Skill", relatedCases: ["elbow-001", "knee-002"], relatedArticles: ["objective-description", "precise-language"], relatedGlossary: [], keywords: ["impression", "conclusion", "report"] },
  "systematic-chest-review": { kbId: "KB-CHE-006", subcategory: "Search pattern", region: "Chest", knowledgeType: "Image Assessment", relatedCases: ["chest-004", "chest-007"], relatedArticles: ["silhouette-sign", "radiographic-image-assessment"], relatedGlossary: ["costophrenic-angle", "cardiothoracic-ratio"], keywords: ["chest", "search pattern", "review areas"] },
  "technical-adequacy": { kbId: "KB-IMG-008", subcategory: "Technical adequacy", region: "General", knowledgeType: "Image Assessment", relatedCases: ["chest-004", "elbow-001"], relatedArticles: ["radiographic-image-assessment"], relatedGlossary: ["projection", "rotation"], keywords: ["adequacy", "exposure", "positioning", "rotation"] },
  "airspace-opacity": { kbId: "KB-CHE-010", subcategory: "Airspace disease", region: "Chest", knowledgeType: "Pathology", relatedCases: ["chest-004"], relatedArticles: ["silhouette-sign"], relatedGlossary: ["consolidation", "air-bronchogram"], keywords: ["opacity", "consolidation", "air bronchogram"] },
  "precise-language": { kbId: "KB-REP-011", subcategory: "Terminology", region: "General", knowledgeType: "Reporting Skill", relatedCases: ["knee-002", "wrist-003"], relatedArticles: ["objective-description", "clear-impression"], relatedGlossary: ["osteophyte", "joint-space-narrowing"], keywords: ["terminology", "wording", "language"] },
};

function adaptLegacy(article: LegacyArticle): KnowledgeArticle {
  const meta = legacyMeta[article.slug];
  return {
    kbId: meta.kbId, slug: article.slug, title: article.title, cardTitle: article.cardTitle, category: article.category, subcategory: meta.subcategory,
    region: meta.region, knowledgeType: meta.knowledgeType, summary: article.summary, description: article.description, readTime: article.readTime,
    image: article.image, imageAlt: article.imageAlt, keywords: meta.keywords, keyTerms: [], examRelevance: "Medium",
    learningObjective: article.overview, coreConcept: article.concept, keyPoints: article.keyPoints, sections: article.sections,
    reportingExamples: article.examples.map((text, index) => ({ label: `Example ${index + 1}`, text })),
    relatedCases: meta.relatedCases, relatedArticles: meta.relatedArticles, relatedGlossary: meta.relatedGlossary, references: [],
    ai: { teachingFocus: "", feedbackTemplate: "", reviewNotes: "Migrated from the earlier Knowledge Base format; AI metadata pending." },
  };
}

export const knowledgeArticles: KnowledgeArticle[] = [...demoKnowledgeArticles, ...legacyArticles.map(adaptLegacy)];

/** Finds an article by slug or by its permanent KB ID (case-insensitive). */
export function getKnowledgeArticle(slugOrId: string, articles: KnowledgeArticle[] = knowledgeArticles) {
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
