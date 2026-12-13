"use client";

import { useHasSession } from "@/lib/auth/store";
import { getQueryData, invalidate, setQueryData, useQuery } from "@/lib/api/query";
import { meApi } from "@/lib/api/services";
import type { LearningEventView, LearningStateResponse } from "@/lib/api/types";

// Personal learning state: saved Knowledge Base articles / Glossary entries and recent learning
// activity (GET /me/learning). Public browsing works without it; saving needs a session.

export type SavedKind = "article" | "glossary";
export type LearningEvent = LearningEventView;
export type LearningState = LearningStateResponse;

const KEY = "me/learning";
const EMPTY: LearningState = { savedArticles: [], savedGlossary: [], activity: [] };

export function useLearningQuery() {
  const hasSession = useHasSession();
  return useQuery<LearningState>(hasSession ? KEY : null, meApi.learning);
}

export function useLearning(userId?: string): LearningState {
  void userId;
  return useLearningQuery().data ?? EMPTY;
}

/** Saves or unsaves an item (optimistically) and returns the new saved state. */
export async function toggleSaved(kind: SavedKind, slug: string) {
  const field = kind === "article" ? "savedArticles" : "savedGlossary";
  const previous = getQueryData<LearningState>(KEY) ?? EMPTY;
  const wasSaved = previous[field].includes(slug);
  setQueryData<LearningState>(KEY, { ...previous, [field]: wasSaved ? previous[field].filter((item) => item !== slug) : [slug, ...previous[field]] });
  try {
    const result = wasSaved ? await meApi.unsave(kind, slug) : await meApi.save(kind, slug);
    return result.saved;
  } catch (error) {
    setQueryData<LearningState>(KEY, previous);
    throw error;
  }
}

/** Records that a resource was opened (the backend de-duplicates and keeps the latest 30). */
export function recordLearning(event: Omit<LearningEvent, "at">) {
  meApi.recordLearning(event).then(() => invalidate(KEY), () => undefined);
}
