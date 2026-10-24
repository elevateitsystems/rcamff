"use client";

import { sampleLearning } from "@/lib/seed";
import { readValue, useStoredValue, writeValue } from "./local";
import { userPrefix } from "./reports";

// Personal learning state: saved Knowledge Base articles / Glossary entries and recent
// learning activity. Public browsing works without it; saving needs a (demo) session.

export type SavedKind = "article" | "glossary";

export interface LearningEvent {
  kind: SavedKind | "toolkit";
  ref: string;
  label: string;
  at: string;
  sample?: boolean;
}

export interface LearningState {
  savedArticles: string[];
  savedGlossary: string[];
  activity: LearningEvent[];
}

const learningKey = (userId: string) => `${userPrefix(userId)}learning`;

export function useLearning(userId: string): LearningState {
  return useStoredValue(learningKey(userId), sampleLearning(userId));
}

function readLearning(userId: string) {
  return readValue(learningKey(userId), sampleLearning(userId));
}

export function toggleSaved(userId: string, kind: SavedKind, slug: string) {
  const state = readLearning(userId);
  const field = kind === "article" ? "savedArticles" : "savedGlossary";
  const saved = state[field].includes(slug);
  writeValue(learningKey(userId), { ...state, [field]: saved ? state[field].filter((item) => item !== slug) : [slug, ...state[field]] });
  return !saved;
}

/** Records that a resource was opened (de-duplicated so revisits move it to the top). */
export function recordLearning(userId: string, event: Omit<LearningEvent, "at">) {
  const state = readLearning(userId);
  if (state.activity[0]?.kind === event.kind && state.activity[0]?.ref === event.ref) return;
  const activity = [{ ...event, at: new Date().toISOString() }, ...state.activity.filter((item) => !(item.kind === event.kind && item.ref === event.ref))].slice(0, 30);
  writeValue(learningKey(userId), { ...state, activity });
}
