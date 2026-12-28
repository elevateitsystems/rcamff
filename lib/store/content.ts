"use client";

import { useHasSession } from "@/lib/auth/store";
import { useQuery, type QueryState } from "@/lib/api/query";
import { adminApi, contentApi, type AdminCase, type AdminCollection } from "@/lib/api/services";
import type { GlossaryTerm, KnowledgeArticle, PublishStatus, StudentCase, Testimonial, ToolkitResource } from "@/lib/api/types";

// Content from the backend. Students and visitors only ever receive published items (and cases
// without hidden fields such as the pathology, Gold Standard and rubric); admins get every item.

export type ContentStatus = PublishStatus;

export interface PublishedCollections {
  cases: StudentCase[];
  articles: KnowledgeArticle[];
  glossary: GlossaryTerm[];
  toolkit: ToolkitResource[];
  testimonials: Testimonial[];
}
export type CollectionName = keyof PublishedCollections;

export interface AdminCollections {
  cases: AdminCase[];
  articles: Array<KnowledgeArticle & { status?: PublishStatus; updatedAt?: string }>;
  glossary: Array<GlossaryTerm & { status?: PublishStatus; updatedAt?: string }>;
  toolkit: Array<ToolkitResource & { status?: PublishStatus; updatedAt?: string }>;
  testimonials: Array<Testimonial & { updatedAt?: string }>;
}

const fetchers: { [N in CollectionName]: () => Promise<PublishedCollections[N]> } = {
  cases: contentApi.cases,
  articles: contentApi.articles,
  glossary: contentApi.glossary,
  toolkit: contentApi.toolkit,
  testimonials: contentApi.testimonials,
};

const EMPTY: never[] = [];

/** Cases need a signed-in member; the learning resources and testimonials are public. */
export function usePublishedQuery<N extends CollectionName>(name: N): QueryState<PublishedCollections[N]> {
  const hasSession = useHasSession();
  const enabled = name !== "cases" || hasSession;
  return useQuery<PublishedCollections[N]>(enabled ? `content/${name}` : null, fetchers[name]);
}

/** Published items (an empty list while loading or unavailable). */
export function usePublished<N extends CollectionName>(name: N): PublishedCollections[N] {
  return (usePublishedQuery(name).data ?? EMPTY) as PublishedCollections[N];
}

/** One published case (student-safe, with contributor and reviewer attribution). */
export function usePublishedCaseQuery(id: string) {
  const hasSession = useHasSession();
  return useQuery<StudentCase>(hasSession && id ? `content/case/${id}` : null, () => contentApi.case(id));
}

export function usePublishedCase(id: string): StudentCase | undefined {
  return usePublishedCaseQuery(id).data;
}

export function isPublished(item: { status?: ContentStatus }) {
  return item.status !== "draft";
}

/** Every item including drafts and hidden fields (admin views). */
export function useAdminCollection<N extends AdminCollection>(name: N): QueryState<AdminCollections[N]> {
  return useQuery<AdminCollections[N]>(`admin/${name}`, () => adminApi.list<AdminCollections[N][number]>(name) as Promise<AdminCollections[N]>);
}

/** Identifier used in admin URLs: cases/toolkit/testimonials by id, articles/glossary by slug. */
export function itemId(name: CollectionName, item: { id?: string; slug?: string }): string {
  return (name === "articles" || name === "glossary" ? item.slug : item.id) ?? "";
}
