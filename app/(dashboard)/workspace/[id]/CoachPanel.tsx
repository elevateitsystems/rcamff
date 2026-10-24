"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, ClipboardCheck, ExternalLink, Eye, EyeOff, GraduationCap, Languages, Lightbulb, Search, Send } from "lucide-react";
import type { CaseItem } from "@/lib/demo-data";
import { coachAnswer, coachAssist, coachCheck, coachStages, coachSuggestedQuestions, coachTerminology, type CoachMessage } from "@/lib/coach";
import { reportDomains, type ReportDomain, type ReportSections } from "@/lib/feedback/engine";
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

export function QuickGlossary() {
  const terms = usePublished("glossary");
  const [query, setQuery] = useState("");
  const matches = useMemo(() => {
    const text = query.trim().toLowerCase();
    if (!text) return [];
    return terms.filter((item) => `${item.term} ${item.alternatives.join(" ")}`.toLowerCase().includes(text)).slice(0, 3);
  }, [query, terms]);

  return (
    <section className="wk-card" aria-label="Quick Glossary">
      <div className="wk-card-title"><BookOpen size={22} /><h2>Quick Glossary</h2></div>
      <label className="wk-search" htmlFor="glossary-search"><Search size={16} /><input id="glossary-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search terms (e.g. osteophyte)" /></label>
      {matches.length ? matches.map((item) => (
        <div key={item.slug} className="wk-definition">
          <b>{item.term}</b>
          <p>{item.definition}</p>
          <Link href={`/glossary/${item.slug}`} target="_blank" rel="noopener" className="wk-inline-link">Open in Glossary <ExternalLink size={11} /></Link>
        </div>
      )) : (
        <div className="wk-definition"><p>{query.trim() ? "No matching term. Try another word or browse the full Glossary." : "Look up terminology without leaving your report."}</p>{query.trim() && <Link href={`/glossary?q=${encodeURIComponent(query.trim())}`} target="_blank" rel="noopener" className="wk-inline-link">Search the Glossary <ExternalLink size={11} /></Link>}</div>
      )}
    </section>
  );
}
