"use client";

import Link from "next/link";
import { use } from "react";
import { ArrowRight } from "lucide-react";
import { usePublishedCaseQuery } from "@/lib/store/content";
import { errorMessage, isApiError } from "@/lib/api/errors";
import { useSessionUser } from "@/app/components/SessionProvider";
import { CoachWorkspace } from "./CoachWorkspace";
import { ExamWorkspace } from "./ExamWorkspace";
import "./workspace.css";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

export default function WorkspacePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ mode?: string; draft?: string; new?: string; attempt?: string }>;
}) {
  const { id } = use(params);
  const query = use(searchParams);
  const user = useSessionUser();
  const caseQuery = usePublishedCaseQuery(id);
  const caseData = caseQuery.data;
  const mode = query.mode === "exam" ? "exam" : "coach";

  if (caseQuery.loading) return <div className={`wk-page ${mode === "exam" ? "wk-exam" : "wk-coach"} grid place-items-center`}><BrandLoader label="Loading case" /></div>;
  if (!caseData && caseQuery.error && !isApiError(caseQuery.error, "NOT_FOUND")) {
    return (
      <div className="wk-page wk-coach grid place-items-center">
        <div className="wk-card max-w-md text-center">
          <h1 className="text-xl font-bold">Case unavailable</h1>
          <p className="wk-hint mt-2">{errorMessage(caseQuery.error, "We couldn't load this case. Please try again.")}</p>
          <button type="button" onClick={() => caseQuery.refetch()} className="wk-submit mt-5" style={{ minWidth: 0 }}>Try again</button>
        </div>
      </div>
    );
  }
  if (!caseData) {
    return (
      <div className="wk-page wk-coach grid place-items-center">
        <div className="wk-card max-w-md text-center">
          <h1 className="text-xl font-bold">Case not available</h1>
          <p className="wk-hint mt-2">This case has been removed or is not yet published.</p>
          <Link href="/cases" className="wk-submit mt-5" style={{ minWidth: 0 }}>Browse cases <ArrowRight size={16} /></Link>
        </div>
      </div>
    );
  }

  // Examiner Mode never starts from a URL alone: without an active attempt it shows the confirmation gate.
  if (mode === "exam") return <ExamWorkspace caseData={caseData} user={user} attemptParam={query.attempt} />;
  // Keyed so switching drafts or starting a fresh attempt resets the editor.
  return <CoachWorkspace key={`${caseData.id}:${query.draft ?? ""}:${query.new ?? ""}`} caseData={caseData} user={user} draftParam={query.draft} fresh={query.new === "1"} />;
}
