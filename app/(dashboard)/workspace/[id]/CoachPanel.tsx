"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, ClipboardCheck, ExternalLink, Eye, EyeOff, GraduationCap, Languages, Lightbulb, Search, Send } from "lucide-react";
import type { CaseItem } from "@/lib/demo-data";
import { coachAnswer, coachAssist, coachCheck, coachStages, coachSuggestedQuestions, coachTerminology, type CoachMessage } from "@/lib/coach";
import { reportDomains, type ReportDomain, type ReportSections } from "@/lib/feedback/engine";
import { searchGlossary } from "@/lib/content/glossary";
import { usePublished } from "@/lib/store/content";

type Threads = Partial<Record<ReportDomain, CoachMessage[]>>;

interface CoachPanelProps {
  caseData: CaseItem;
  activeDomain: ReportDomain;
  onSelectDomain: (domain: ReportDomain) => void;
  sections: ReportSections;
  enabled: boolean;
  onToggle: () => void;
}

/** Contextual coach for the selected report section: Question → Hint → Explanation → Knowledge Base. */
export function CoachPanel({ caseData, activeDomain, onSelectDomain, sections, enabled, onToggle }: CoachPanelProps) {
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

  return (
    <section className="wk-card" aria-label="Contextual coach">
      <div className="wk-head">
        <div className="wk-card-title"><GraduationCap size={22} /><div><h2>Contextual Coach</h2><p>Demo coach · predefined educational responses (no live AI)</p></div></div>
        <button type="button" className="wk-on" aria-pressed={enabled} onClick={onToggle}>{enabled ? <Eye size={14} /> : <EyeOff size={14} />} {enabled ? "On" : "Off"}</button>
      </div>

      {!enabled ? (
        <p className="wk-hint" style={{ marginTop: 12 }}>The coach is hidden. Turn it on whenever you want guidance — it never fills in your report.</p>
      ) : (
        <>
          <div className="wk-domain-row" role="tablist" aria-label="Report section for coaching">
            {reportDomains.map((domain) => (
              <button key={domain.key} type="button" role="tab" aria-selected={domain.key === activeDomain} onClick={() => onSelectDomain(domain.key)} className="wk-domain-chip" title={domain.title}>
                <span className={`wk-letter xs ${domain.tone}`}>{domain.letter}</span><span>{domain.title}</span>
              </button>
            ))}
          </div>

          <ol className="wk-ladder" aria-label="Coaching progress for this section">
            {coachStages.map((label, index) => <li key={label} className={index < stage ? "done" : index === stage ? "next" : ""}>{label}</li>)}
          </ol>

          <div ref={threadRef} className="wk-thread" aria-live="polite">
            {thread.length === 0 ? (
              <p className="wk-thread-empty">Coaching for <b>{meta.title}</b>. Start with a guiding question, ask your own question, or check what you&apos;ve written so far.</p>
            ) : thread.map((message) => (
              <div key={message.id} className={`wk-msg ${message.role} ${message.kind}`}>
                {message.title && <b>{message.title}</b>}
                <p>{message.text}</p>
                {message.bullets && <ul>{message.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                {message.links && <div className="wk-msg-links">{message.links.map((link) => <Link key={link.href} href={link.href} target="_blank" rel="noopener">{link.label} <ExternalLink size={11} /></Link>)}</div>}
              </div>
            ))}
          </div>

          <div className="wk-coach-actions">
            <button type="button" onClick={assist} disabled={stage > coachStages.length} className="wk-coach-btn primary"><Lightbulb size={15} /> {nextLabel}</button>
            <button type="button" onClick={() => push(coachTerminology(activeDomain))} className="wk-coach-btn"><Languages size={15} /> Terminology</button>
            <button type="button" onClick={() => push(coachCheck(activeDomain, sections[activeDomain] ?? ""))} className="wk-coach-btn"><ClipboardCheck size={15} /> Check my section</button>
          </div>

          <div className="wk-suggest">{coachSuggestedQuestions[activeDomain].map((suggestion) => <button key={suggestion} type="button" onClick={() => ask(suggestion)}>{suggestion}</button>)}</div>

          <form className="wk-ask" onSubmit={(event) => { event.preventDefault(); ask(question); }}>
            <label htmlFor="coach-question" className="sr-only">Ask the coach about the {meta.title} section</label>
            <input id="coach-question" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder={`Ask about ${meta.title.toLowerCase()}…`} maxLength={240} />
            <button type="submit" aria-label="Send question" disabled={!question.trim()}><Send size={15} /></button>
          </form>
        </>
      )}
    </section>
  );
}

/** Compact glossary lookup for Coach Mode. Uses the same dataset and search helper as the Glossary page. */
export function QuickGlossary() {
  const terms = usePublished("glossary");
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const suggestions = useMemo(() => (query.trim() ? searchGlossary(terms, query, { deep: true }).slice(0, 5) : []), [query, terms]);
  const selected = selectedSlug ? terms.find((item) => item.slug === selectedSlug) ?? null : null;

  return (
    <section className="wk-card" aria-label="Glossary Quick Search">
      <div className="wk-card-title"><BookOpen size={22} /><h2>Glossary Quick Search</h2></div>
      <label className="wk-search" htmlFor="glossary-search"><Search size={16} /><input id="glossary-search" value={query} onChange={(event) => { setQuery(event.target.value); setSelectedSlug(null); }} placeholder="Search a term, synonym or reporting word…" autoComplete="off" /></label>

      {!selected && suggestions.length > 0 && (
        <ul className="wk-suggestions" aria-label="Matching glossary terms">
          {suggestions.map((item) => <li key={item.slug}><button type="button" onClick={() => setSelectedSlug(item.slug)}><b>{item.term}</b><small>{item.category}</small></button></li>)}
        </ul>
      )}
      {!selected && query.trim() && suggestions.length === 0 && (
        <div className="wk-definition"><p>No matching term. Try another word or browse the full Glossary.</p><Link href={`/glossary?q=${encodeURIComponent(query.trim())}`} target="_blank" rel="noopener" className="wk-inline-link">Search the Glossary <ExternalLink size={11} /></Link></div>
      )}
      {!selected && !query.trim() && <div className="wk-definition"><p>Look up terminology without leaving your report.</p></div>}

      {selected && (
        <div className="wk-definition" aria-live="polite">
          <b>{selected.term}</b>
          <p>{selected.definition}</p>
          {selected.preferredAlternatives.length > 0 && <p><strong>Preferred alternatives:</strong> {selected.preferredAlternatives.join(", ")}</p>}
          {selected.reportingExample && <p className="wk-example"><strong>Reporting example:</strong> {selected.reportingExample}</p>}
          <div className="wk-def-actions">
            <Link href={`/glossary/${selected.slug}`} target="_blank" rel="noopener" className="wk-inline-link">View Full Glossary Entry → <ExternalLink size={11} /></Link>
            <button type="button" onClick={() => setSelectedSlug(null)} className="wk-link-btn">Back to results</button>
          </div>
        </div>
      )}
    </section>
  );
}
