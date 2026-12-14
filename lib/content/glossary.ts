export type GlossaryCategory =
  | "Anatomy"
  | "Pathology"
  | "Measurements"
  | "Lines of Mensuration"
  | "Reporting Terms"
  | "Imaging Technique"
  | "Positioning"
  | "Descriptive Terminology";

export type GlossaryRegion = "Axial" | "Upper Limb" | "Lower Limb" | "Spine" | "Pelvis" | "Paediatric" | "General";

export const glossaryCategories: GlossaryCategory[] = ["Anatomy", "Pathology", "Measurements", "Lines of Mensuration", "Reporting Terms", "Imaging Technique", "Positioning", "Descriptive Terminology"];
export const glossaryRegions: GlossaryRegion[] = ["Axial", "Upper Limb", "Lower Limb", "Spine", "Pelvis", "Paediatric"];

// Glossary term shape (GET /glossary) and the search / browse helpers shared by the Glossary page and Coach Mode Quick Search.

export interface GlossaryTerm {
  slug: string;
  term: string;
  category: GlossaryCategory;
  bodyRegion: GlossaryRegion;
  definition: string;
  reportingExample: string;
  /** Wording to use in a report. */
  preferredAlternatives: string[];
  /** Wording to avoid in a report. */
  avoidUsing: string[];
  /** Slugs of related terms. */
  relatedTerms: string[];
  clinicalPearl: string;
  /** Other names students may search for. Used by search only; not prominently displayed. */
  searchSynonyms: string[];
  status?: "published" | "draft";
}

export function getGlossaryTerm(terms: GlossaryTerm[], slug: string) {
  return terms.find((term) => term.slug === slug);
}

// ---- Search and browse helpers (shared by the Glossary page and Coach Mode Quick Search) ----

const collator = new Intl.Collator("en", { sensitivity: "base" });

/** Alphabetical (A–Z) copy of the terms. */
export function sortAlphabetically<T extends { term: string }>(terms: T[]): T[] {
  return [...terms].sort((a, b) => collator.compare(a.term, b.term));
}

const normalise = (value: string) => value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "").replace(/[–—-]/g, " ").replace(/\s+/g, " ").trim();

/**
 * Case-insensitive partial search. By default it matches the term and its search synonyms; with
 * `deep` it also matches the definition, reporting example and preferred wording (used by the
 * Coach Mode quick search so students can search by a reporting word). Results are A–Z.
 */
export function searchGlossary(terms: GlossaryTerm[], query: string, options: { deep?: boolean } = {}): GlossaryTerm[] {
  const needle = normalise(query);
  if (!needle) return sortAlphabetically(terms);
  const parts = needle.split(" ");
  const matches = terms.filter((entry) => {
    const direct = normalise([entry.term, ...entry.searchSynonyms].join(" | "));
    const haystack = options.deep ? `${direct} ${normalise([entry.definition, entry.reportingExample, ...entry.preferredAlternatives].join(" | "))}` : direct;
    return parts.every((part) => haystack.includes(part));
  });
  return sortAlphabetically(matches);
}

export const filterByCategory = (terms: GlossaryTerm[], category: GlossaryCategory) => sortAlphabetically(terms.filter((entry) => entry.category === category));
export const filterByBodyRegion = (terms: GlossaryTerm[], region: GlossaryRegion) => sortAlphabetically(terms.filter((entry) => entry.bodyRegion === region));
