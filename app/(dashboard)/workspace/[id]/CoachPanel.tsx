"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, BookOpen, BookOpenCheck, Check, CircleHelp, ClipboardCheck, ExternalLink, GraduationCap, Languages, LibraryBig, Lightbulb, Search, Send } from "lucide-react";
import type { StudentCase as CaseItem } from "@/lib/api/types";
import { errorMessage } from "@/lib/api/errors";
import { coachEngine, coachStageIntros, coachStages, coachSuggestedQuestions, studentMessage, type CoachMessage } from "@/lib/coach";
import { type ReportDomain, type ReportSections } from "@/lib/feedback/engine";
import { searchGlossary } from "@/lib/content/glossary";
import { useSections } from "@/lib/store/regions";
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

const messageIcon = (kind: CoachMessage["kind"]) => (kind === "question" ? <CircleHelp size={13} /> : kind === "hint" || kind === "explain" ? <Lightbulb size={13} /> : kind === "resource" ? <LibraryBig size={13} /> : kind === "terminology" ? <Languages size={13} /> : kind === "check" ? <ClipboardCheck size={13} /> : null);
const stageIcons = [CircleHelp, Lightbulb, BookOpenCheck, LibraryBig];

type StageResults = Partial<Record<ReportDomain, Partial<Record<number, CoachMessage>>>>;

interface CoachPanelProps {
  caseData: CaseItem;
  activeDomain: ReportDomain;
  sections: ReportSections;
  enabled: boolean;
}

/**
 * Contextual coach for the selected report section. The assistance ladder (Question → Hint →
 * Explanation → Knowledge Base) is a set of tabs: each one can be opened at any time and reveals
 * its help on request. Free-text questions, terminology and section checks form the conversation.
 */
function CoachPanel({ caseData, activeDomain, sections, enabled }: CoachPanelProps) {
  const articles = usePublished("articles");
  const [results, setResults] = useState<StageResults>({});
  const [tabs, setTabs] = useState<Partial<Record<ReportDomain, number>>>({});
  const [loadingStage, setLoadingStage] = useState<{ domain: ReportDomain; stage: number } | null>(null);
  const [stageErrors, setStageErrors] = useState<Record<string, string>>({});
  const [threads, setThreads] = useState<Threads>({});
  const [replying, setReplying] = useState<ReportDomain | null>(null);
  const [question, setQuestion] = useState("");
  const threadRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tab = tabs[activeDomain] ?? 0;
  const thread = threads[activeDomain] ?? [];
  const revealed = results[activeDomain] ?? {};
  const meta = useSections(caseData).find((domain) => domain.key === activeDomain)!;
  const busy = replying === activeDomain;

  useEffect(() => {
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight, behavior: "smooth" });
  }, [thread.length, activeDomain, busy]);

  const selectTab = (index: number, focus = false) => {
    setTabs((current) => ({ ...current, [activeDomain]: index }));
    if (focus) tabRefs.current[index]?.focus();
  };

  // Responses are stored against the section that asked, even if the student moves on meanwhile.
  const reveal = async (stage: number) => {
    const domain = activeDomain;
    const key = `${domain}:${stage}`;
    setLoadingStage({ domain, stage });
    setStageErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
    try {
      const message = await coachEngine.stage(caseData.id, domain, stage);
      setResults((current) => ({ ...current, [domain]: { ...current[domain], [stage]: message } }));
    } catch (error) {
      setStageErrors((current) => ({ ...current, [key]: errorMessage(error, "The coach couldn't respond just now. Please try again.") }));
    } finally {
      setLoadingStage((current) => (current?.domain === domain && current.stage === stage ? null : current));
    }
  };

  const converse = async (request: Promise<CoachMessage>, asked?: string) => {
    const domain = activeDomain;
    const push = (...messages: CoachMessage[]) => setThreads((current) => ({ ...current, [domain]: [...(current[domain] ?? []), ...messages] }));
    if (asked) push(studentMessage(domain, asked));
    setReplying(domain);
    try {
      push(await request);
    } catch {
      // The failure is reported by the shared notification layer.
    } finally {
      setReplying((current) => (current === domain ? null : current));
    }
  };

  const ask = (text: string) => {
    const value = text.trim();
    if (!value || busy) return;
    setQuestion("");
    void converse(coachEngine.reply(caseData.id, activeDomain, value, sections[activeDomain]), value);
  };

  const onTabKey = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") { event.preventDefault(); selectTab((tab + 1) % coachStages.length, true); }
    if (event.key === "ArrowLeft") { event.preventDefault(); selectTab((tab - 1 + coachStages.length) % coachStages.length, true); }
  };

  if (!enabled) return <p className="wkc-off">The coach is hidden. Turn it on whenever you want guidance — it never fills in your report.</p>;

  const stageName = coachStages[tab];
  const intro = coachStageIntros[stageName];
  const result = revealed[tab];
  const loading = loadingStage?.domain === activeDomain && loadingStage.stage === tab;
  const StageIcon = stageIcons[tab];
  const skipped = coachStages.slice(0, tab).filter((_, index) => !revealed[index]);

  return (
    <>
      <p className="wkc-note">Coaching for <b>{meta.title}</b> · Radiographic Coach — guides your method, never gives the answer</p>

      <div className="wkc-ladder" role="tablist" aria-label={`Coaching steps for ${meta.title}`} onKeyDown={onTabKey}>
        {coachStages.map((label, index) => {
          const done = !!revealed[index];
          return (
            <button key={label} ref={(node) => { tabRefs.current[index] = node; }} type="button" role="tab" id={`wkc-stage-${index}`} aria-selected={tab === index} aria-controls="wkc-stage-panel" tabIndex={tab === index ? 0 : -1} onClick={() => selectTab(index)} className={`${done ? "done" : ""} ${tab === index ? "on" : ""}`}>
              <span>{done ? <Check size={11} /> : index + 1}</span>{label}
            </button>
          );
        })}
      </div>

      <div id="wkc-stage-panel" role="tabpanel" aria-labelledby={`wkc-stage-${tab}`} className="wkc-stage" aria-live="polite" aria-busy={loading}>
        {result ? (
          <div className={`wkc-msg ${result.kind}`}>
            {result.title && <b>{messageIcon(result.kind)}{result.title}</b>}
            <p>{result.text}</p>
            {result.bullets && <ul>{result.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            {result.kind === "resource" && result.links && (
              <ul className="wkc-reading">
                {result.links.map((link) => {
                  const article = articles.find((item) => `/knowledge-base/${item.slug}` === link.href);
                  return (
                    <li key={link.href}>
                      <Link href={link.href} target="_blank" rel="noopener">
                        <span className="wkc-tile"><LibraryBig size={15} /></span>
                        <span className="min-w-0 flex-1"><b>{link.label}</b>{article && <small>{article.category} · {article.readTime}</small>}</span>
                        <ExternalLink size={13} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
            <div className="wkc-stage-foot">
              {tab < coachStages.length - 1
                ? <button type="button" onClick={() => selectTab(tab + 1)} className="wkc-btn sm">Next: {coachStages[tab + 1]} <ArrowRight size={14} /></button>
                : <span>Now write {meta.title.toLowerCase()} in your own words, then use “Check my section”.</span>}
            </div>
          </div>
        ) : loading ? (
          <div className="wkc-stage-loading">
            <p><span className="wkc-spinner" aria-hidden="true" />{intro.loading}</p>
            <i /><i /><i />
          </div>
        ) : (
          <div className="wkc-stage-empty">
            <span className="wkc-tile"><StageIcon size={17} /></span>
            <div className="min-w-0 flex-1">
              <b>{stageName}</b>
              <p>{intro.lead}</p>
              {skipped.length > 0 && <small>Tip: most students try the {skipped[0].toLowerCase()} first — you can still go ahead.</small>}
              {stageErrors[`${activeDomain}:${tab}`] && <small role="alert" style={{ color: "#fca5a5" }}>{stageErrors[`${activeDomain}:${tab}`]}</small>}
              <button type="button" onClick={() => reveal(tab)} disabled={!!loadingStage && loadingStage.domain === activeDomain} className="wkc-btn sm soft"><StageIcon size={14} /> {intro.action}</button>
            </div>
          </div>
        )}
      </div>

      <div className="wkc-convo-head"><b>Conversation</b><span>{thread.filter((message) => message.role === "student").length} question{thread.filter((message) => message.role === "student").length === 1 ? "" : "s"} asked</span></div>
      <div ref={threadRef} className="wkc-thread" aria-live="polite">
        {thread.length === 0 && !busy ? (
          <p className="wkc-thread-empty">Ask your own question about <b>{meta.title}</b>, look up terminology, or check what you&apos;ve written so far.</p>
        ) : thread.map((message) => (
          <div key={message.id} className={`wkc-msg ${message.role} ${message.kind}`}>
            {message.title && <b>{messageIcon(message.kind)}{message.title}</b>}
            <p>{message.text}</p>
            {message.bullets && <ul>{message.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            {message.links && <div className="wkc-msg-links">{message.links.map((link) => <Link key={link.href} href={link.href} target="_blank" rel="noopener">{link.label} <ExternalLink size={11} /></Link>)}</div>}
          </div>
        ))}
        {busy && <div className="wkc-typing" role="status"><span /><span /><span /> Coach is typing…</div>}
      </div>

      <div className="wkc-actions-row">
        <button type="button" onClick={() => converse(coachEngine.terminology(caseData.id, activeDomain))} disabled={busy} className="wkc-btn sm"><Languages size={14} /> Terminology</button>
        <button type="button" onClick={() => converse(coachEngine.check(caseData.id, activeDomain, sections[activeDomain] ?? ""))} disabled={busy} className="wkc-btn sm"><ClipboardCheck size={14} /> Check my section</button>
      </div>

      <div className="wkc-suggest">{coachSuggestedQuestions[activeDomain].map((suggestion) => <button key={suggestion} type="button" onClick={() => ask(suggestion)} disabled={busy}>{suggestion}</button>)}</div>

      <form className="wkc-ask" onSubmit={(event) => { event.preventDefault(); ask(question); }}>
        <label htmlFor="coach-question" className="sr-only">Ask the coach about the {meta.title} section</label>
        <input id="coach-question" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder={`Ask about ${meta.title.toLowerCase()}…`} maxLength={240} />
        <button type="submit" aria-label="Send question" disabled={!question.trim() || busy}><Send size={15} /></button>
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
