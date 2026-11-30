import type { BodyRegion, CaseItem } from "@/lib/demo-data";
import { coachHint, domainArticles, domainTips, domainTitle, type ReportDomain } from "@/lib/feedback/engine";

// Frontend-only DEMO coach. Every response is predefined educational content selected by simple
// rules — there is no AI model. The coach teaches a method and directs attention; it never
// writes the report or states the case diagnosis.

export type CoachKind = "question" | "hint" | "explain" | "resource" | "terminology" | "check" | "refusal" | "answer" | "done";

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
}

/** The progressive assistance ladder for each section. */
export const coachStages = ["Question", "Hint", "Explanation", "Knowledge Base"] as const;

const guidingQuestions: Record<ReportDomain, string> = {
  adequacy: "Before you describe any finding: what projections do you have, and is each one good enough to answer the clinical question?",
  alignment: "What normal relationships should exist between these bones or structures — and are they maintained on every view?",
  bones: "Have you traced every cortex from one end to the other, on every projection, in the same order each time?",
  cartilage: "If you compare each joint space with its neighbour or the other side, is it uniform and are the surfaces congruent?",
  softTissues: "Which soft-tissue structures can hint at an injury you can't see in the bone?",
  impression: "If the referrer read only your impression, would they know the answer to their question and what to do next?",
};

const explanations: Record<ReportDomain, string> = {
  adequacy: "Adequacy tells the reader how much confidence to place in your report. Name the projections, then comment on positioning (including rotation), exposure and any limitation. A limited study should be described as limited — not over-interpreted.",
  alignment: "Alignment describes the relationships between structures. Use reference lines or relationships where they exist, describe any displacement by direction and degree, and state clearly when alignment is normal.",
  bones: "A systematic bone review prevents satisfaction of search. Trace cortices in a fixed order, then assess the trabecular pattern and density. Describe any abnormality by bone, location, pattern and extent.",
  cartilage: "On plain radiographs, cartilage is assessed indirectly through joint space width and the articular surfaces. Compare compartments, comment on congruity and look for erosions or subchondral change.",
  softTissues: "Soft tissues often carry the clue to an occult injury. Look for swelling, displaced fat pads or planes, effusions, gas and calcification — and report relevant negatives.",
  impression: "The impression is a conclusion, not a repeat of the findings. Lead with the most clinically important finding, answer the referral question, and add a recommendation only when it changes management.",
};

const terminology: Record<ReportDomain, string[]> = {
  adequacy: ["Projection", "Rotation", "Exposure", "Collimation", "Inspiration", "Limitation"],
  alignment: ["Displacement", "Angulation", "Subluxation", "Dislocation", "Congruent", "Translation"],
  bones: ["Cortex", "Trabecular pattern", "Lucency", "Sclerosis", "Periosteal reaction", "Comminuted"],
  cartilage: ["Joint space narrowing", "Articular surface", "Congruity", "Erosion", "Subchondral", "Effusion"],
  softTissues: ["Soft-tissue swelling", "Fat pad", "Fat plane", "Effusion", "Calcification", "Opacity"],
  impression: ["In keeping with", "Consistent with", "Suspicious for", "No acute bony injury", "Recommend", "Clinical correlation"],
};

const regionChecklist: Record<BodyRegion, Record<ReportDomain, string[]>> = {
  Elbow: {
    adequacy: ["AP and lateral projections", "True lateral: elbow flexed ~90°, condyles superimposed", "Exposure adequate for bone and fat pads"],
    alignment: ["Anterior humeral line on the lateral", "Radiocapitellar line on every view", "Ulnohumeral congruity"],
    bones: ["Distal humerus and epicondyles", "Radial head and neck", "Olecranon and coronoid"],
    cartilage: ["Ulnohumeral and radiocapitellar joint spaces", "Articular surfaces"],
    softTissues: ["Anterior and posterior fat pads", "Supinator fat line", "Soft-tissue swelling"],
    impression: ["Answer the trauma question", "Mention occult-injury signs and follow-up if relevant"],
  },
  Knee: {
    adequacy: ["Weight-bearing status", "AP and lateral (± skyline)", "Rotation and exposure"],
    alignment: ["Varus / valgus", "Patellar position", "Tibiofemoral subluxation"],
    bones: ["Femoral condyles and tibial plateau", "Patella", "Fibular head", "Bone density"],
    cartilage: ["Medial, lateral and patellofemoral compartments separately", "Osteophytes and subchondral change"],
    softTissues: ["Suprapatellar effusion", "Fat-fluid level on horizontal-beam views", "Calcification"],
    impression: ["Summarise by compartment or injury", "State whether acute abnormality is present"],
  },
  Wrist: {
    adequacy: ["PA and true lateral", "Scaphoid views if clinically indicated", "Positioning and exposure"],
    alignment: ["Radial inclination and tilt", "Carpal arcs", "Scapholunate interval"],
    bones: ["Distal radius and ulna including styloids", "Every carpal bone, especially scaphoid", "Metacarpal bases"],
    cartilage: ["Radiocarpal joint", "Distal radioulnar joint", "Intercarpal spaces"],
    softTissues: ["Pronator quadratus fat plane", "Scaphoid fat stripe", "Swelling"],
    impression: ["Location, pattern, articular involvement, displacement", "Associated injuries and recommendation"],
  },
  Chest: {
    adequacy: ["Projection (PA/AP, erect/supine)", "Inspiration (rib count)", "Rotation", "Exposure"],
    alignment: ["Trachea position", "Mediastinal contour and shift", "Signs of volume loss"],
    bones: ["Ribs, clavicles, scapulae", "Visible spine", "Bone density"],
    cartilage: ["Costophrenic angles", "Visible shoulder joints"],
    softTissues: ["Lungs zone by zone, left vs right", "Heart borders and hemidiaphragms", "Pleura, hila, heart size", "Below the diaphragm"],
    impression: ["Localise the abnormality", "Link to the clinical question", "Follow-up if appropriate"],
  },
  Ankle: {
    adequacy: ["AP, mortise and lateral", "Mortise shows the joint space all around", "Exposure"],
    alignment: ["Talus centred under the plafond", "Medial clear space", "Tibiofibular overlap"],
    bones: ["Medial, lateral and posterior malleoli", "Talar dome", "Base of fifth metatarsal and calcaneus"],
    cartilage: ["Tibiotalar joint space uniformity", "Talar dome articular surface"],
    softTissues: ["Swelling — medial or lateral?", "Anterior effusion on the lateral"],
    impression: ["Injury and mortise congruity", "Stability considerations"],
  },
  Shoulder: {
    adequacy: ["Two orthogonal projections (AP + Y or axial)", "Positioning limitations", "Exposure"],
    alignment: ["Humeral head relative to the glenoid on each view", "Acromioclavicular joint", "Acromiohumeral interval"],
    bones: ["Humeral head contour", "Glenoid rim", "Clavicle, acromion, coracoid, scapula"],
    cartilage: ["Glenohumeral joint congruity", "AC joint space"],
    softTissues: ["Swelling", "Calcific tendinopathy", "Visible lung apex"],
    impression: ["Alignment and any associated bony injury", "Appropriate post-treatment imaging"],
  },
};

const regionLines: Record<BodyRegion, string[]> = {
  Elbow: ["Anterior humeral line — should pass through the middle third of the capitellum on a true lateral.", "Radiocapitellar line — should pass through the capitellum on every projection."],
  Knee: ["Compare joint space width in each compartment on the weight-bearing AP.", "Patellar height (e.g. Insall–Salvati ratio) on the lateral."],
  Wrist: ["Radial inclination on the PA.", "Volar (palmar) tilt of the distal radial articular surface on the lateral.", "Scapholunate interval."],
  Chest: ["Cardiothoracic ratio — valid on a PA projection.", "Count posterior ribs above the diaphragm to judge inspiration.", "Clavicular heads equidistant from the spinous processes for rotation."],
  Ankle: ["Medial clear space compared with the superior clear space on the mortise.", "Tibiofibular overlap and clear space."],
  Shoulder: ["On the scapular Y view, the humeral head should sit over the centre of the 'Y'.", "Acromiohumeral interval."],
};

let counter = 0;
const nextId = () => `coach-${Date.now().toString(36)}-${(counter += 1)}`;

function articleLinks(caseItem: CaseItem, domain: ReportDomain, titleFor: (slug: string) => string | undefined): CoachLink[] {
  const slugs = [...new Set([domainArticles[domain], ...caseItem.relatedArticles])].slice(0, 3);
  return slugs.map((slug) => ({ label: titleFor(slug) ?? slug, href: `/knowledge-base/${slug}` })).filter((link) => link.label);
}

function terminologyLinks(domain: ReportDomain): CoachLink[] {
  return terminology[domain].map((term) => ({ label: term, href: `/glossary?q=${encodeURIComponent(term)}` }));
}

/** The next step on the progressive assistance ladder for a section (stage = how many steps already shown). */
export function coachAssist(caseItem: CaseItem, domain: ReportDomain, stage: number, titleFor: (slug: string) => string | undefined): CoachMessage {
  const hints = caseItem.coachHints[domain] ?? [];
  const title = domainTitle(domain);
  if (stage <= 0) return { id: nextId(), role: "coach", domain, kind: "question", title: `${coachStages[0]} · ${title}`, text: guidingQuestions[domain] };
  if (stage === 1) return { id: nextId(), role: "coach", domain, kind: "hint", title: `${coachStages[1]} · ${title}`, text: hints[0] ?? domainTips[domain] };
  if (stage === 2) {
    return {
      id: nextId(), role: "coach", domain, kind: "explain", title: `${coachStages[2]} · ${title}`, text: explanations[domain],
      bullets: [...(hints[1] ? [`Look again: ${hints[1]}`] : []), ...regionChecklist[caseItem.region][domain].map((item) => `Check: ${item}`)],
    };
  }
  if (stage === 3) {
    return { id: nextId(), role: "coach", domain, kind: "resource", title: `${coachStages[3]} · ${title}`, text: "These resources explain the method in more depth. Read one, then return to the images and write this section in your own words.", links: articleLinks(caseItem, domain, titleFor) };
  }
  return { id: nextId(), role: "coach", domain, kind: "done", text: "You've worked through every level of help for this section. Write it in your own words, then use “Check my section” — your full feedback arrives after you submit." };
}

export function coachTerminology(domain: ReportDomain): CoachMessage {
  return { id: nextId(), role: "coach", domain, kind: "terminology", title: `Terminology · ${domainTitle(domain)}`, text: "Precise, accepted terms make a report clear and unambiguous. Open any term for its definition and a reporting example.", links: terminologyLinks(domain) };
}

export function coachCheck(domain: ReportDomain, text: string): CoachMessage {
  const result = coachHint(domain, text);
  return {
    id: nextId(), role: "coach", domain, kind: "check", title: `Section check · ${domainTitle(domain)}`,
    text: result ? result.message : "This section is empty. Start with what you can see, using the checklist approach — the coach can give you a guiding question first.",
  };
}

const diagnosisPattern = /\b(diagnos\w*|answer|what('?s| is) (it|wrong|the (finding|abnormality|pathology|problem|injury))|tell me|is (there|it) (a|an|any)\b|is this (a|an|normal)|what does (it|this) show|give me)\b/i;

/** Responds to a free-text question with predefined educational guidance. */
export function coachAnswer(caseItem: CaseItem, domain: ReportDomain, question: string, titleFor: (slug: string) => string | undefined): CoachMessage[] {
  const asked: CoachMessage = { id: nextId(), role: "student", domain, kind: "question", text: question };
  const lower = question.toLowerCase();
  const region = caseItem.region;
  let reply: CoachMessage;

  if (diagnosisPattern.test(lower)) {
    reply = { id: nextId(), role: "coach", domain, kind: "refusal", title: "I can't give you the answer", text: "Deciding what the images show is the skill you're practising, so I won't confirm findings or the diagnosis. Here is how to check for yourself:", bullets: [guidingQuestions[domain], ...regionChecklist[region][domain].map((item) => `Check: ${item}`)] };
  } else if (/\b(term|terms|word|words|phrase|wording|vocab\w*|call it|language)\b/.test(lower)) {
    reply = coachTerminology(domain);
  } else if (/\b(line|lines|angle|measur\w*|ratio|interval|space|clear space)\b/.test(lower)) {
    reply = { id: nextId(), role: "coach", domain, kind: "answer", title: `Lines and measurements · ${region}`, text: "These reference lines and measurements are commonly used for this region. Apply each one to the images and describe what you find:", bullets: regionLines[region] };
  } else if (/\b(normal|negative|nothing|unremarkable)\b/.test(lower)) {
    reply = { id: nextId(), role: "coach", domain, kind: "answer", title: "Reporting normal findings", text: "Normal findings still belong in a systematic report. State them briefly and specifically — e.g. “Joint spaces are preserved” rather than “looks fine”. Relevant negatives show the reader you checked.", links: [{ label: titleFor("precise-language") ?? "Using precise language", href: "/knowledge-base/precise-language" }] };
  } else if (domain === "impression" || /\b(impression|conclu\w*|summar\w*|recommend\w*)\b/.test(lower)) {
    reply = { id: nextId(), role: "coach", domain, kind: "answer", title: "Writing the impression", text: explanations.impression, bullets: regionChecklist[region].impression, links: [{ label: titleFor("clear-impression") ?? "Writing a clear impression", href: "/knowledge-base/clear-impression" }] };
  } else {
    reply = { id: nextId(), role: "coach", domain, kind: "answer", title: `${domainTitle(domain)} · ${region} checklist`, text: `${domainTips[domain]} For a ${region.toLowerCase()} study, work through:`, bullets: regionChecklist[region][domain] };
  }
  return [asked, reply];
}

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

/**
 * Coach engine boundary. In Phase 1 every call resolves predefined demo content after a short
 * simulated delay. The future AI engine replaces these functions with API calls — the inputs and
 * the CoachMessage result stay the same, so the Coach Mode UI does not change.
 */
const DEMO_LATENCY_MS = 700;
const demoResponse = <T,>(value: T) => new Promise<T>((resolve) => window.setTimeout(() => resolve(value), DEMO_LATENCY_MS));

export const coachEngine = {
  stage: (caseItem: CaseItem, domain: ReportDomain, stage: number, titleFor: (slug: string) => string | undefined) => demoResponse(coachAssist(caseItem, domain, stage, titleFor)),
  terminology: (domain: ReportDomain) => demoResponse(coachTerminology(domain)),
  check: (domain: ReportDomain, text: string) => demoResponse(coachCheck(domain, text)),
  reply: (caseItem: CaseItem, domain: ReportDomain, question: string, titleFor: (slug: string) => string | undefined) => demoResponse(coachAnswer(caseItem, domain, question, titleFor)[1]),
};

export function studentMessage(domain: ReportDomain, text: string): CoachMessage {
  return { id: nextId(), role: "student", domain, kind: "question", text };
}
