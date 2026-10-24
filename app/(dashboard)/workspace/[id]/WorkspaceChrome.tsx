"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { BookOpen, ClipboardList, UserRound } from "lucide-react";
import { caseTypeLabel, type CaseItem } from "@/lib/demo-data";

export function WorkspaceHeader({ caseData, mode, actions, extra }: { caseData: CaseItem; mode: "coach" | "exam"; actions: ReactNode; extra?: ReactNode }) {
  const coach = mode === "coach";
  return (
    <header>
      <div className="wk-top">
        <div className="wk-meta">
          <span className="wk-pill">{coach ? "COACH MODE" : "EXAMINER MODE"}</span>
          <span>Case ID: {caseData.code}</span><i />
          <span>{caseData.region}</span><i />
          <span>Difficulty: {caseData.difficulty}</span><i />
          <span>{caseTypeLabel(caseData)}</span>
          {extra}
        </div>
        <div className="wk-actions">{actions}</div>
      </div>
      <h1 className="wk-title">{caseData.title}</h1>
      <p className="wk-sub">{coach ? "Work through each AABCS section. The coach asks guiding questions and gives hints — it won't write your report or reveal the diagnosis." : "Exam conditions: no prompts, hints or glossary. Write your report and clinical impression independently before the timer ends."}</p>
    </header>
  );
}

export function CaseContextCard({ caseData, showTask = true }: { caseData: CaseItem; showTask?: boolean }) {
  return (
    <section className={`wk-card wk-info ${showTask ? "wk-info-3" : ""}`}>
      <div>
        <div className="wk-card-title"><UserRound size={20} /><h2>Presenting Question</h2></div>
        <p>{caseData.presentingQuestion}</p>
      </div>
      <div>
        <div className="wk-card-title"><BookOpen size={20} /><h2>Patient History</h2></div>
        <p>{caseData.patient.clinicalHistory}</p>
        <p className="wk-hint">{caseData.examination} · Referral: {caseData.patient.indication}</p>
      </div>
      {showTask && (
        <div>
          <div className="wk-card-title"><ClipboardList size={20} /><h2>Reporting Task</h2></div>
          <p>{caseData.reportingTask}</p>
        </div>
      )}
    </section>
  );
}

export function WorkspaceLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="wk-link">{children}</Link>;
}
