"use client";

import { useMemo } from "react";
import { useQuery } from "@/lib/api/query";
import { contentApi } from "@/lib/api/services";
import type { RegionInfo, ReportSectionInfo } from "@/lib/api/types";
import { reportDomains } from "@/lib/feedback/engine";

const NONE: RegionInfo[] = [];

/** Every body region, in display order (public endpoint, cached like the other content). */
export function useRegions(): RegionInfo[] {
  return useQuery<RegionInfo[]>("content/regions", contentApi.regions).data ?? NONE;
}

/**
 * The six report sections with the headings for one region. `tone` and the order stay local.
 * Falls back to the built-in headings while loading or if the backend is older.
 */
export function mergeSections(fromApi?: ReportSectionInfo[]) {
  return reportDomains.map((domain) => ({ ...domain, ...fromApi?.find((section) => section.key === domain.key) }));
}

export function useSections(item?: { reportSections?: ReportSectionInfo[] }) {
  const sections = item?.reportSections;
  return useMemo(() => mergeSections(sections), [sections]);
}
