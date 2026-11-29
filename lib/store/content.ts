"use client";

import { useMemo } from "react";
import { demoCases, type CaseItem } from "@/lib/demo-data";
import { knowledgeArticles, type KnowledgeArticle } from "@/lib/content/knowledge-base";
import { glossaryTerms, type GlossaryTerm } from "@/lib/content/glossary";
import { toolkitResources, type ToolkitResource } from "@/lib/content/toolkit";
import { testimonialSubmissions, type Testimonial } from "@/lib/content/testimonials";
import { removeValue, useStoredValue, writeValue } from "./local";

// Admin-managed content. Seeds ship with the app; the first admin edit stores the full
// collection so students see published changes (draft items stay hidden from them).

export type ContentStatus = "published" | "draft";
export type ManagedCase = CaseItem & { status?: ContentStatus };

export interface ContentCollections {
  cases: ManagedCase[];
  articles: KnowledgeArticle[];
  glossary: GlossaryTerm[];
  toolkit: ToolkitResource[];
  testimonials: Testimonial[];
}

export type CollectionName = keyof ContentCollections;

const seeds: ContentCollections = {
  cases: demoCases,
  articles: knowledgeArticles,
  glossary: glossaryTerms,
  toolkit: toolkitResources,
  testimonials: testimonialSubmissions,
};

// v2: the case, toolkit and feedback structures changed in Phase 1; older local copies are ignored.
export const contentPrefix = "wxr:content:v2:";
// The Knowledge Base and Glossary data models changed, so they use their own newer keys.
const storageKey = (name: CollectionName) => (name === "articles" ? `${contentPrefix}articles:v2` : name === "glossary" ? `${contentPrefix}glossary:v2` : name === "toolkit" ? `${contentPrefix}toolkit:v2` : `${contentPrefix}${name}`);

export function itemId(name: CollectionName, item: ContentCollections[CollectionName][number]): string {
  if (name === "articles" || name === "glossary") return (item as KnowledgeArticle | GlossaryTerm).slug;
  return (item as { id: string }).id;
}

export function isPublished(item: { status?: ContentStatus }) {
  return item.status !== "draft";
}

/** Every item, including drafts (admin views). */
export function useCollection<N extends CollectionName>(name: N): ContentCollections[N] {
  const stored = useStoredValue(storageKey(name), seeds[name]);
  return useMemo(() => (name === "cases" ? (withAttribution(stored as ManagedCase[]) as ContentCollections[N]) : stored), [name, stored]);
}

/**
 * Cases saved before contributor/reviewer attribution existed take it from the built-in case.
 * An explicit empty value (attribution removed by an admin) is kept.
 */
function withAttribution(cases: ManagedCase[]) {
  if (cases.every((item) => item.contributorId !== undefined && item.reviewerId !== undefined)) return cases;
  return cases.map((item) => {
    const seed = demoCases.find((entry) => entry.id === item.id);
    if (!seed) return item;
    return { ...item, contributorId: item.contributorId ?? seed.contributorId, reviewerId: item.reviewerId ?? seed.reviewerId };
  });
}

/** Published items only (student-facing views). */
export function usePublished<N extends CollectionName>(name: N): ContentCollections[N] {
  const items = useCollection(name);
  return useMemo(() => items.filter(isPublished) as ContentCollections[N], [items]);
}

/** Returns false when the browser couldn't store the collection (e.g. uploaded images are too large). */
export function saveCollection<N extends CollectionName>(name: N, items: ContentCollections[N]) {
  return writeValue(storageKey(name), items);
}

export function resetCollection(name: CollectionName) {
  removeValue(storageKey(name));
}

export function usePublishedCase(id: string): ManagedCase | undefined {
  const cases = usePublished("cases");
  return useMemo(() => cases.find((item) => item.id === id), [cases, id]);
}
