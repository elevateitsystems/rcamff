"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, BookOpen, Check, CircleHelp, ClipboardCheck, ExternalLink, GraduationCap, Languages, Lightbulb, Search, Send } from "lucide-react";
import type { CaseItem } from "@/lib/demo-data";
import { coachAnswer, coachAssist, coachCheck, coachStages, coachSuggestedQuestions, coachTerminology, type CoachMessage } from "@/lib/coach";
import { reportDomains, type ReportDomain, type ReportSections } from "@/lib/feedback/engine";
import { searchGlossary } from "@/lib/content/glossary";
import { usePublished } from "@/lib/store/content";

type Threads = Partial<Record<ReportDomain, CoachMessage[]>>;

interface CoachDockProps {
  caseData: CaseItem;
  activeDomain: ReportDomain;
  sections: ReportSections;
  enabled: boolean;
  onToggle: () => void;
}

/**
 * One tabbed panel for the contextual coach and the Glossary Quick Search. Both panels stay mounted
 * (the inactive one is only hidden) so the coaching conversation survives switching tabs.
 */
export function CoachDock({ caseData, activeDomain, sections, enabled, onToggle }: CoachDockProps) {
  const [tab, setTab] = useState<"coach" | "glossary">("coach");
  return (
    <section className="wkc-card wkc-pad" aria-label="Coach and glossary">
      <div className="wkc-tabs">
        <div className="contents" role="tablist" aria-label="Coach tools">
          <button type="button" role="tab" id="wkc-tab-coach" aria-selected={tab === "coach"} aria-controls="wkc-panel-coach" onClick={() => setTab("coach")} className="wkc-tab"><GraduationCap size={15} /> Contextual Coach</button>
          <button type="button" role="tab" id="wkc-tab-glossary" aria-selected={tab === "glossary"} aria-controls="wkc-panel-glossary" onClick={() => setTab("glossary")} className="wkc-tab"><BookOpen size={15} /> Glossary Quick Search</button>
        </div>
        <button type="button" className="wkc-toggle" aria-pressed={enabled} onClick={onToggle}><i aria-hidden="true" />{enabled ? "Coach on" : "Coach off"}</button>
      </div>
      <div id="wkc-panel-coach" role="tabpanel" aria-labelledby="wkc-tab-coach" hidden={tab !== "coach"}>
        <CoachPanel caseData={caseData} activeDomain={activeDomain} sections={sections} enabled={enabled} />
      </div>
      <div id="wkc-panel-glossary" role="tabpanel" aria-labelledby="wkc-tab-glossary" hidden={tab !== "glossary"}>
        <QuickGlossary />
      </div>
    </section>
  );
}

const messageIcon = (kind: CoachMessage["kind"]) => (kind === "question" ? <CircleHelp size={13} /> : kind === "hint" || kind === "explain" ? <Lightbulb size={13} /> : null);

interface CoachPanelProps {
  caseData: CaseItem;
  activeDomain: ReportDomain;
  sections: ReportSections;
  enabled: boolean;
}

/** Contextual coach for the selected report section: Question → Hint → Explanation → Knowledge Base. */
function CoachPanel({ caseData, activeDomain, sections, enabled }: CoachPanelProps) {
  const articles = usePublished("articles");
  const titleFor = useMemo(() => (slug: string) => articles.find((article) => article.slug === slug)?.title, [articles]);
  const [threads, setThreads] = useState<Threads>({});
  const [stages, setStages] = useState<Partial<Record<ReportDomain, number>>>({});
  const [question, setQuestion] = useState("");
  const threadRef = useRef<HTMLDivElement>(null);
  const stage = stages[activeDomain] ?? 0;
  const thread = threads[activeDomain] ?? [];
  const meta = reportDomains.find((domain) => domain.key === activeDomain)!;

  useEffect(() => {
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight, behavior: "smooth" });
  }, [thread.length, activeDomain]);

  const push = (...messages: CoachMessage[]) => setThreads((current) => ({ ...current, [activeDomain]: [...(current[activeDomain] ?? []), ...messages] }));

  const assist = () => {
    push(coachAssist(caseData, activeDomain, stage, titleFor));
    setStages((current) => ({ ...current, [activeDomain]: stage + 1 }));
  };

  const ask = (text: string) => {
    const value = text.trim();
    if (!value) return;
    push(...coachAnswer(caseData, activeDomain, value, titleFor));
    setQuestion("");
  };

  const nextLabel = stage < coachStages.length ? (stage === 0 ? "Guiding question" : stage === 1 ? "Get a hint" : stage === 2 ? "Explain it" : "Recommend reading") : "All help used";

  if (!enabled) return <p className="wkc-off">The coach is hidden. Turn it on whenever you want guidance — it never fills in your report.</p>;

  return (
    <>
      <p className="wkc-note">Coaching for <b>{meta.title}</b> · Demo coach · predefined educational responses (no live AI)</p>

      <ol className="wkc-ladder" aria-label="Coaching progress for this section">
        {coachStages.map((label, index) => <li key={label} className={index < stage ? "done" : index === stage ? "next" : ""}><span>{index < stage ? <Check size={11} /> : index + 1}</span>{label}</li>)}
      </ol>

      <div ref={threadRef} className="wkc-thread" aria-live="polite">
        {thread.length === 0 ? (
          <p className="wkc-thread-empty">Start with a guiding question, ask your own question, or check what you&apos;ve written so far in <b>{meta.title}</b>.</p>
        ) : thread.map((message) => (
          <div key={message.id} className={`wkc-msg ${message.role} ${message.kind}`}>
            {message.title && <b>{messageIcon(message.kind)}{message.title}</b>}
            <p>{message.text}</p>
            {message.bullets && <ul>{message.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            {message.links && <div className="wkc-msg-links">{message.links.map((link) => <Link key={link.href} href={link.href} target="_blank" rel="noopener">{link.label} <ExternalLink size={11} /></Link>)}</div>}
          </div>
        ))}
      </div>

      <div className="wkc-actions-row">
        <button type="button" onClick={assist} disabled={stage > coachStages.length} className="wkc-btn sm soft"><Lightbulb size={14} /> {nextLabel}</button>
        <button type="button" onClick={() => push(coachTerminology(activeDomain))} className="wkc-btn sm"><Languages size={14} /> Terminology</button>
        <button type="button" onClick={() => push(coachCheck(activeDomain, sections[activeDomain] ?? ""))} className="wkc-btn sm"><ClipboardCheck size={14} /> Check my section</button>
      </div>

      <div className="wkc-suggest">{coachSuggestedQuestions[activeDomain].map((suggestion) => <button key={suggestion} type="button" onClick={() => ask(suggestion)}>{suggestion}</button>)}</div>

      <form className="wkc-ask" onSubmit={(event) => { event.preventDefault(); ask(question); }}>
        <label htmlFor="coach-question" className="sr-only">Ask the coach about the {meta.title} section</label>
        <input id="coach-question" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder={`Ask about ${meta.title.toLowerCase()}…`} maxLength={240} />
        <button type="submit" aria-label="Send question" disabled={!question.trim()}><Send size={15} /></button>
      </form>
    </>
  );
}

/** Compact glossary lookup for Coach Mode. Uses the same dataset and search helper as the Glossary page. */
function QuickGlossary() {
  const terms = usePublished("glossary");
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const suggestions = useMemo(() => (query.trim() ? searchGlossary(terms, query, { deep: true }).slice(0, 5) : []), [query, terms]);
  const selected = selectedSlug ? terms.find((item) => item.slug === selectedSlug) ?? null : null;

  return (
    <>
      <p className="wkc-note">Look up terminology without leaving your report.</p>
      <label className="wkc-gsearch" htmlFor="glossary-search"><Search size={15} /><input id="glossary-search" value={query} onChange={(event) => { setQuery(event.target.value); setSelectedSlug(null); }} placeholder="Search a term, synonym or reporting word…" autoComplete="off" /></label>

      {!selected && suggestions.length > 0 && (
        <ul className="wkc-suggestions" aria-label="Matching glossary terms">
          {suggestions.map((item) => <li key={item.slug}><button type="button" onClick={() => setSelectedSlug(item.slug)}><b>{item.term}</b><small>{item.category}</small></button></li>)}
        </ul>
      )}
      {!selected && query.trim() && suggestions.length === 0 && (
        <div className="wkc-def"><p>No matching term. Try another word or browse the full Glossary.</p><div className="wkc-def-actions"><Link href={`/glossary?q=${encodeURIComponent(query.trim())}`} target="_blank" rel="noopener">Search the Glossary <ExternalLink size={12} /></Link></div></div>
      )}

      {selected && (
        <div className="wkc-def" aria-live="polite">
          <b>{selected.term}</b>
          <p>{selected.definition}</p>
          {selected.preferredAlternatives.length > 0 && <p><strong>Preferred alternatives:</strong> {selected.preferredAlternatives.join(", ")}</p>}
          {selected.reportingExample && <p className="wkc-example"><strong>Reporting example:</strong> {selected.reportingExample}</p>}
          <div className="wkc-def-actions">
            <Link href={`/glossary/${selected.slug}`} target="_blank" rel="noopener">View Full Glossary Entry <ArrowRight size={13} /></Link>
            <button type="button" onClick={() => setSelectedSlug(null)} className="wkc-link-btn">Back to results</button>
          </div>
        </div>
      )}
    </>
  );
}
