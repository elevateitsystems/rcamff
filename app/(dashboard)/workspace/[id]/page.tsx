"use client";

import Image from "next/image";
import Link from "next/link";
import { use, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  FileText,
  GraduationCap,
  Info,
  Mic,
  Minus,
  Plus,
  RotateCcw,
  Search,
  Sun,
  Trash2,
  X,
  UserRound,
} from "lucide-react";
import { demoCases, type CaseItem } from "@/lib/demo-data";

type ReportSection = "adequacy" | "bones" | "cartilage" | "softTissues";
type Mode = "coach" | "exam";
type DraftState = "idle" | "saving" | "saved";

const sectionConfig: Array<{ key: ReportSection; letter: string; title: string; prompt: string; limit: number; color: string }> = [
  { key: "adequacy", letter: "A", title: "Adequacy", prompt: "Describe image quality, positioning and exposure.", limit: 150, color: "bg-violet-600" },
  { key: "bones", letter: "B", title: "Bones", prompt: "Describe the bones, including fractures, lesions or other abnormalities.", limit: 300, color: "bg-blue-600" },
  { key: "cartilage", letter: "C", title: "Cartilage / Joints", prompt: "Describe the joint spaces and articular surfaces.", limit: 200, color: "bg-amber-600" },
  { key: "softTissues", letter: "S", title: "Soft Tissues", prompt: "Describe the soft tissues and any visible abnormality.", limit: 200, color: "bg-fuchsia-700" },
];

const emptySections: Record<ReportSection, string> = {
  adequacy: "",
  bones: "",
  cartilage: "",
  softTissues: "",
};

const examinerTemplate = `Adequacy:\n\nAlignment:\n\nBones:\n\nCartilage / joints:\n\nSoft tissues:\n\nImpression:`;

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-lg border border-white/10 bg-[#0b1115] ${className}`}>{children}</section>;
}

function getImageUrl(caseData: CaseItem, index: number) {
  const imageUrls = [caseData.imageUrl, caseData.secondaryImageUrl].filter((url): url is string => Boolean(url));
  return imageUrls[index] ?? imageUrls[0];
}

function buildModeHref(id: string, mode: Mode, view?: string, difficulty?: string) {
  const params = new URLSearchParams({ mode });
  if (view) params.set("view", view);
  if (difficulty) params.set("difficulty", difficulty);
  return `/workspace/${id}?${params.toString()}`;
}

export default function WorkspacePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ mode?: string; view?: string; difficulty?: string }>;
}) {
  const { id } = use(params);
  const query = use(searchParams);
  const router = useRouter();
  const caseData: CaseItem = demoCases.find((item) => item.id === id) ?? demoCases[0];
  const mode: Mode = query.mode === "coach" ? "coach" : "exam";
  const isCoach = mode === "coach";
  const isSingle = query.view === "single";
  const views = isSingle ? caseData.viewsAvailable.slice(0, 1) : caseData.viewsAvailable;
  const difficulty = query.difficulty ? query.difficulty[0].toUpperCase() + query.difficulty.slice(1) : caseData.difficulty;
  const storageKey = `writexray-report:${caseData.id}:${mode}`;
  const reportEditorRef = useRef<HTMLTextAreaElement>(null);
  const [activeView, setActiveView] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [inverted, setInverted] = useState(false);
  const [imageViewerOpen, setImageViewerOpen] = useState(false);
  const [dictating, setDictating] = useState(false);
  const [glossary, setGlossary] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [examReport, setExamReport] = useState("");
  const [sections, setSections] = useState<Record<ReportSection, string>>(emptySections);
  const [coachHint, setCoachHint] = useState("");
  const [reportError, setReportError] = useState("");
  const [draftState, setDraftState] = useState<DraftState>("idle");
  const [loadedDraftKey, setLoadedDraftKey] = useState("");

  const totalWords = useMemo(() => {
    const content = isCoach ? Object.values(sections).join(" ") : examReport;
    return content.trim() ? content.trim().split(/\s+/).length : 0;
  }, [examReport, isCoach, sections]);

  const completedSections = useMemo(
    () => sectionConfig.filter((section) => sections[section.key].trim()).length,
    [sections],
  );

  useEffect(() => {
    let cancelled = false;
    const timeout = window.setTimeout(() => {
      if (cancelled) return;
      let nextExamReport = "";
      let nextSections = emptySections;
      try {
        const stored = window.localStorage.getItem(storageKey);
        if (stored) {
          const draft = JSON.parse(stored) as { examReport?: string; sections?: Partial<Record<ReportSection, string>> };
          nextExamReport = draft.examReport ?? "";
          nextSections = { ...emptySections, ...draft.sections };
        }
      } catch {
        // Fall back to a clean editor when stored draft data is unavailable.
      }
      setExamReport(nextExamReport);
      setSections(nextSections);
      setDraftState("idle");
      setLoadedDraftKey(storageKey);
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [storageKey]);

  useEffect(() => {
    if (loadedDraftKey !== storageKey) return;
    const timeout = window.setTimeout(() => {
      setDraftState("saving");
      try {
        window.localStorage.setItem(storageKey, JSON.stringify({ examReport, sections, savedAt: new Date().toISOString() }));
        setDraftState("saved");
      } catch {
        setDraftState("idle");
      }
    }, 500);
    return () => window.clearTimeout(timeout);
  }, [examReport, loadedDraftKey, sections, storageKey]);

  useEffect(() => {
    if (!imageViewerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setImageViewerOpen(false);
      if (event.key === "ArrowLeft" && views.length > 1) setActiveView((current) => (current - 1 + views.length) % views.length);
      if (event.key === "ArrowRight" && views.length > 1) setActiveView((current) => (current + 1) % views.length);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [imageViewerOpen, views.length]);

  function saveDraft() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ examReport, sections, savedAt: new Date().toISOString() }));
      setDraftState("saved");
    } catch {
      setDraftState("idle");
    }
  }

  function clearReport() {
    if ((isCoach ? Object.values(sections).some(Boolean) : examReport.trim()) && !window.confirm("Clear this report draft? This cannot be undone.")) return;
    setExamReport("");
    setSections(emptySections);
    setReportError("");
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Draft cleanup is best effort when browser storage is unavailable.
    }
    setDraftState("saved");
  }

  function insertTemplate() {
    setExamReport((current) => current.trim() ? `${current.trim()}\n\n${examinerTemplate}` : examinerTemplate);
    setReportError("");
    reportEditorRef.current?.focus();
  }

  function submitReport() {
    const hasContent = isCoach ? Object.values(sections).some((value) => value.trim()) : examReport.trim();
    if (!hasContent) {
      setReportError(isCoach ? "Complete at least one report section before submitting." : "Write your report before submitting it for marking.");
      reportEditorRef.current?.focus();
      return;
    }
    setReportError("");
    saveDraft();
    setSubmitting(true);
    window.setTimeout(() => router.push(`/workspace/${caseData.id}/feedback?mode=${mode}`), 450);
  }

  function handleEditorKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      submitReport();
    }
  }

  const title = `${caseData.region === "Upper Extremity" ? "Hand" : caseData.region} X-ray – ${isSingle ? views[0] ?? "Single View" : `${views.length} View Series`}`;

  return (
    <main className={`workspace-page ${isCoach ? "workspace-coach" : "workspace-exam"} min-h-screen bg-background px-3 py-4 text-white sm:px-5 lg:px-6`}>
      <div className="mx-auto max-w-[1480px]">
        <header className="flex flex-col justify-between gap-4 xl:flex-row xl:items-start">
          <div>
            <Link href="/dashboard" className="inline-flex items-center gap-2 text-xs text-white/75 hover:text-cyan-400"><ArrowLeft className="h-4 w-4" /> Back to Dashboard</Link>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
              <span className="h-6 border-l border-white/15" />
              <Link href="/cases" className="text-xs font-medium text-cyan-400 hover:text-cyan-300">Change Case ↗</Link>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-lg border border-white/15 p-1 text-[10px]" aria-label="Report mode">
              <Link href={buildModeHref(id, "coach", query.view, query.difficulty)} aria-current={isCoach ? "page" : undefined} className={`rounded-md px-3 py-2 font-semibold ${isCoach ? "workspace-mode-active" : "text-white/55 hover:text-white"}`}>Coach Mode</Link>
              <Link href={buildModeHref(id, "exam", query.view, query.difficulty)} aria-current={!isCoach ? "page" : undefined} className={`rounded-md px-3 py-2 font-semibold ${!isCoach ? "workspace-mode-active" : "text-white/55 hover:text-white"}`}>Exam Mode</Link>
            </div>
            <div className={`flex items-center gap-3 rounded-lg border px-5 py-3 ${isCoach ? "border-white/15" : "border-orange-500/70"}`}><Clock3 className="h-6 w-6"/><div><p className="text-[10px] text-white/60">{isCoach ? "Timer" : "Time Remaining"}</p><p className={`text-lg leading-none ${isCoach ? "text-white" : "text-cyan-400"}`}>{isCoach ? "Off" : "29:46"}</p></div></div>
            <Link href="/dashboard" className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/15 px-5 text-xs hover:border-white/30"><Clock3 className="h-4 w-4"/> End Session</Link>
          </div>
        </header>

        <Card className="mt-4 flex flex-wrap items-center gap-y-3 px-5 py-3 text-[11px] text-white/70">
          <span className={`flex items-center gap-2 pr-6 ${isCoach ? "text-fuchsia-300" : "text-violet-300"}`}>{isCoach ? <GraduationCap className="h-4 w-4"/> : <FileText className="h-4 w-4"/>} Mode: {isCoach ? "Coach Mode" : "Exam Mode"}</span>
          <span className="border-l border-white/15 px-6">Case ID: {caseData.id.toUpperCase()}</span>
          <span className="border-l border-white/15 px-6">▥ Difficulty: {difficulty}</span>
          <span className="border-l border-white/15 px-6">Case Type: {isSingle ? "Basic (Single View)" : `Series (${views.length} Views)`}</span>
        </Card>

        <Card className="mt-4 grid divide-y divide-white/10 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <div className="p-4"><p className="flex items-center gap-2 text-sm font-medium"><UserRound className="h-5 w-5 text-fuchsia-300"/> Presenting Question</p><p className="mt-2 text-[11px] text-white/70">Provide a radiographic report for this {title.toLowerCase()}.</p></div>
          <div className="p-4"><p className="flex items-center gap-2 text-sm font-medium"><BookOpen className="h-5 w-5 text-fuchsia-300"/> Patient History</p><p className="mt-2 text-[11px] text-white/70">{caseData.patient.clinicalHistory}</p></div>
        </Card>

        <div className="mt-4 grid items-start gap-3 xl:grid-cols-[minmax(320px,.9fr)_minmax(430px,1.25fr)_330px]">
          <Card className="p-3">
            <div className="flex items-center justify-between gap-3"><div><h2 className="text-sm font-medium">{isSingle ? "Image (Single View)" : `X-ray Series (${views.length} Views)`}</h2><p className="mt-1 text-[10px] text-white/50">Select a view to inspect it closely.</p></div><span className="rounded-full border border-white/10 px-2 py-1 text-[9px] text-white/55">{activeView + 1} / {views.length}</span></div>
            <div className="report-image-main relative mt-3 h-[300px] overflow-hidden rounded-md border border-white/10 bg-black sm:h-[390px]">
              <button type="button" onClick={() => setImageViewerOpen(true)} aria-label={`Enlarge ${views[activeView] ?? "radiograph"}`} className="absolute inset-0 z-0 cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-[-2px]"><Image src={getImageUrl(caseData, activeView)} alt={`${caseData.title}, ${views[activeView] ?? "radiograph"}`} fill sizes="(max-width: 1280px) 100vw, 420px" className="object-contain transition" style={{ transform: `scale(${zoom / 100})`, filter: inverted ? "invert(1)" : undefined }}/></button>
              <button type="button" aria-label="Previous image" disabled={views.length < 2} onClick={() => setActiveView((current) => (current - 1 + views.length) % views.length)} className="absolute left-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/60 text-white transition hover:bg-black/80 disabled:opacity-30"><ArrowLeft className="h-4 w-4"/></button>
              <button type="button" aria-label="Next image" disabled={views.length < 2} onClick={() => setActiveView((current) => (current + 1) % views.length)} className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/60 text-white transition hover:bg-black/80 disabled:opacity-30"><ArrowRight className="h-4 w-4"/></button>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-[10px] text-white/75">{views[activeView] ?? "View"}</span>
            </div>
            <div className={`mt-3 grid gap-2 ${views.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
              {views.map((view, index) => <button key={view} type="button" onClick={() => setActiveView(index)} aria-current={activeView === index ? "true" : undefined} className={`relative flex h-16 items-center gap-2 overflow-hidden rounded-md border px-2 text-left text-[10px] transition ${activeView === index ? "border-cyan-400/70 bg-white/10" : "border-white/10 bg-black/20 hover:border-white/25"}`}><span className="relative h-12 w-14 shrink-0 overflow-hidden rounded bg-black"><Image src={getImageUrl(caseData, index)} alt="" fill sizes="56px" className="object-contain"/></span><span>{view}</span></button>)}
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-[10px] text-white/65"><Info className="h-4 w-4 shrink-0 text-cyan-400"/> {isSingle ? "Click the image to enlarge it." : "Click an image to enlarge. Use all images in the series."}</div>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
              <div className="flex rounded-md border border-white/10"><span className="px-3 py-2">Zoom</span><button type="button" aria-label="Zoom out" onClick={() => setZoom((value) => Math.max(70, value - 10))} className="border-l border-white/10 px-3"><Minus className="h-4 w-4"/></button><button type="button" aria-label="Zoom in" onClick={() => setZoom((value) => Math.min(150, value + 10))} className="border-l border-white/10 px-3"><Plus className="h-4 w-4"/></button></div>
              <button type="button" onClick={() => setZoom(100)} className="flex items-center gap-2 rounded-md border border-white/10 px-3 py-2"><RotateCcw className="h-4 w-4"/> Reset</button>
              <button type="button" onClick={() => setInverted((value) => !value)} aria-pressed={inverted} className={`flex items-center gap-2 rounded-md border px-3 py-2 ${inverted ? "border-cyan-400 text-cyan-400" : "border-white/10"}`}><Sun className="h-4 w-4"/> Invert</button>
            </div>
          </Card>

          {imageViewerOpen && <div role="dialog" aria-modal="true" aria-label={`${caseData.title} image viewer`} onClick={() => setImageViewerOpen(false)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"><div onClick={(event) => event.stopPropagation()} className="relative flex h-full max-h-[900px] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#101b28] shadow-2xl"><div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3"><div><p className="text-sm font-semibold">{caseData.title}</p><p className="mt-1 text-[10px] text-white/55">{views[activeView] ?? "Radiograph"} · {activeView + 1} of {views.length}</p></div><button type="button" onClick={() => setImageViewerOpen(false)} aria-label="Close enlarged image" className="grid h-9 w-9 place-items-center rounded-md border border-white/10 text-white/70 transition hover:border-white/30 hover:text-white"><X className="h-4 w-4"/></button></div><div className="relative min-h-0 flex-1 bg-black"><Image src={getImageUrl(caseData, activeView)} alt={`${caseData.title}, ${views[activeView] ?? "radiograph"}`} fill sizes="(max-width: 1280px) 100vw, 1152px" className="object-contain" style={{ filter: inverted ? "invert(1)" : undefined }}/><button type="button" aria-label="Previous image" disabled={views.length < 2} onClick={() => setActiveView((current) => (current - 1 + views.length) % views.length)} className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/65 text-white transition hover:bg-black/85 disabled:opacity-30"><ArrowLeft className="h-5 w-5"/></button><button type="button" aria-label="Next image" disabled={views.length < 2} onClick={() => setActiveView((current) => (current + 1) % views.length)} className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/65 text-white transition hover:bg-black/85 disabled:opacity-30"><ArrowRight className="h-5 w-5"/></button></div><div className="flex flex-wrap items-center gap-2 border-t border-white/10 bg-[#172738] px-4 py-3">{views.map((view, index) => <button key={view} type="button" onClick={() => setActiveView(index)} aria-current={activeView === index ? "true" : undefined} className={`rounded-md border px-3 py-2 text-[10px] transition ${activeView === index ? "border-cyan-400 bg-cyan-400/15 text-cyan-300" : "border-white/10 text-white/60 hover:border-white/25 hover:text-white"}`}>{view}</button>)}</div></div></div>}

          <div className="space-y-3">
            <Card className="p-4">
              <div className="flex items-start justify-between gap-4"><div><div className="flex items-center gap-2"><h2 className="text-sm font-semibold">Write Your Report</h2><span className="rounded-full border border-white/10 px-2 py-0.5 text-[9px] text-white/45">{isCoach ? `${completedSections}/${sectionConfig.length} sections` : `${totalWords} words`}</span></div><p className="mt-2 text-[10px] text-white/60">{isCoach ? "Work through each section with focused prompts and feedback." : "Write your report independently. Guidance is hidden until submission."}</p></div>{!isCoach && <button type="button" onClick={insertTemplate} className="shrink-0 rounded-md border border-white/15 px-3 py-2 text-[9px] transition hover:border-white/35">Insert Template</button>}</div>
              {isCoach && <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10" aria-label={`${completedSections} of ${sectionConfig.length} sections complete`}><div className="h-full rounded-full bg-current transition-all" style={{ width: `${(completedSections / sectionConfig.length) * 100}%` }}/></div>}
              {isCoach ? (
                <div className="mt-4 space-y-3">
                  {sectionConfig.map((section, index) => <div key={section.key} className="flex gap-3"><span className={`mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${section.color}`}>{section.letter}</span><label className="block min-w-0 flex-1" htmlFor={`report-${section.key}`}><span className="text-xs font-medium">{section.title}</span><span className="ml-2 text-[9px] text-white/45">{section.prompt}</span><textarea id={`report-${section.key}`} ref={index === 0 ? reportEditorRef : undefined} value={sections[section.key]} maxLength={section.limit} onKeyDown={handleEditorKeyDown} onChange={(event) => { setReportError(""); setSections((current) => ({ ...current, [section.key]: event.target.value })); }} rows={3} placeholder="Start writing this section..." className="mt-2 w-full resize-y rounded-md border border-white/10 bg-[#080e12] p-3 text-xs outline-none placeholder:text-white/35 focus:border-cyan-500"/><span className="mt-1 block text-right text-[9px] text-white/40">{sections[section.key].length} / {section.limit}</span></label></div>)}
                </div>
              ) : <textarea ref={reportEditorRef} value={examReport} maxLength={3000} onKeyDown={handleEditorKeyDown} onChange={(event) => { setReportError(""); setExamReport(event.target.value); }} placeholder="Start writing your report here..." className="mt-4 min-h-[360px] w-full resize-y rounded-md border border-white/10 bg-[#080e12] p-4 text-xs outline-none placeholder:text-white/35 focus:border-cyan-500" aria-label="Exam report"/>}
              {reportError && <p role="alert" className="mt-3 rounded-md border border-red-400/30 bg-red-500/10 px-3 py-2 text-[10px] text-red-200">{reportError}</p>}
              <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-white/10 pt-3 text-[10px] text-white/55"><span>Ctrl / ⌘ + Enter to submit</span><span className="ml-auto">{isCoach ? `${completedSections} of ${sectionConfig.length} sections complete` : `${examReport.length} / 3000 characters`}</span></div>
            </Card>
            <Card className="flex flex-col items-start justify-between gap-4 p-4 sm:flex-row sm:items-center"><div className="flex items-center gap-3"><Mic className={`h-8 w-8 ${dictating ? "text-red-400" : "text-blue-400"}`} aria-hidden="true"/><div><p className="text-sm text-blue-400">Voice Dictation (Optional)</p><p className="mt-1 text-[9px] text-white/50">Dictate directly into your report. You can continue typing at any time.</p></div></div><button type="button" aria-pressed={dictating} onClick={() => setDictating((value) => !value)} className="flex items-center gap-2 rounded-md border border-blue-400/50 px-4 py-2 text-xs"><Mic className="h-4 w-4"/>{dictating ? "Stop Dictation" : "Start Dictation"}</button></Card>
          </div>

          <aside className="space-y-3">
            {isCoach ? <><Card className="p-4"><div className="flex items-center justify-between"><h2 className="flex items-center gap-2 text-sm"><GraduationCap className="h-5 w-5 text-fuchsia-300"/> Reporting Coach</h2><span className="rounded bg-violet-500/15 px-2 py-1 text-[9px] text-violet-300">☼ On</span></div><p className="mt-2 text-[9px] text-white/50">Feedback appears after you complete each section.</p><div className="mt-4 space-y-2">{[["A", "Adequacy", "Good start! Mention positioning and exposure."], ["B", "Bones", "Remember to assess for acute fracture."], ["A", "Alignment", "Check carpal alignment carefully."]].map(([letter, sectionTitle, copy]) => <div key={sectionTitle} className="rounded-md border border-white/10 p-3"><div className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-violet-700 text-xs font-bold">{letter}</span><div><p className="text-xs font-medium">{sectionTitle}</p><p className="mt-2 text-[10px] leading-5 text-white/65">{copy}</p></div></div></div>)}</div>{coachHint && <p className="mt-3 rounded-md border border-white/10 bg-white/5 p-3 text-[10px] leading-5 text-white/70" role="status">{coachHint}</p>}<button type="button" onClick={() => setCoachHint("Focus on what is visible, describe it precisely, then connect the finding to the clinical question.")} className="mt-3 w-full rounded-md border border-white/10 py-2 text-center text-[10px] transition hover:border-white/25">💡 Need a hint?</button></Card><Card className="p-4"><h2 className="text-sm">Quick Glossary Search</h2><label className="relative mt-3 block" htmlFor="glossary-search"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"/><input id="glossary-search" value={glossary} onChange={(event) => setGlossary(event.target.value)} placeholder="Search terms (e.g. cortical margin)" className="w-full rounded-md border border-white/10 bg-[#080e12] py-3 pl-9 pr-3 text-[10px] outline-none focus:border-cyan-500"/></label><div className="mt-3 min-h-28 rounded-md border border-white/10 p-3"><p className="text-xs font-medium">Definition / Explanation</p><p className="mt-3 text-[10px] leading-5 text-white/55">{glossary ? `${glossary}: a radiographic term used when describing anatomical structures and visible findings.` : "Search a term above to see its definition here."}</p></div></Card></> : <><Card className="p-5"><h2 className="flex items-center gap-2 text-sm"><FileText className="h-5 w-5 text-violet-300"/> Exam Mode</h2><p className="mt-4 text-xs text-white/70">This is exam conditions.</p><ul className="mt-4 space-y-3 text-[11px] text-white/70">{["No prompts", "No guidance", "No feedback until submission"].map((item) => <li key={item} className="flex items-center gap-2"><Check className="h-4 w-4"/> {item}</li>)}</ul><p className="mt-5 text-[10px] leading-5 text-white/55">Your report will be marked using AABCS and university rubrics.</p></Card><Card className="p-5"><h2 className="text-sm">AABCS Reminder</h2><dl className="mt-4 grid grid-cols-[20px_1fr] gap-y-3 text-[11px] text-white/65"><dt>A</dt><dd>Adequacy</dd><dt>A</dt><dd>Alignment</dd><dt>B</dt><dd>Bones</dd><dt>C</dt><dd>Cartilage</dd><dt>S</dt><dd>Soft Tissue</dd></dl><Link href="/toolkit" className="mt-5 block rounded-md border border-white/15 py-2 text-center text-[10px] text-cyan-400">View Full Guide ↗</Link></Card></>}
          </aside>
        </div>

        <Card className="mt-4 grid gap-3 p-4 md:grid-cols-[210px_210px_1fr]">
          <button type="button" onClick={saveDraft} className="flex items-start gap-3 rounded-md p-2 text-left transition hover:bg-white/5"><FileText className="h-7 w-7"/><span><span className="block text-xs font-medium">Save Draft</span><span className="mt-2 block text-[9px] leading-4 text-white/50">{draftState === "saving" ? "Saving locally…" : draftState === "saved" ? "Draft saved on this device." : "Save your progress locally."}</span></span></button>
          <button type="button" onClick={clearReport} className="flex items-start gap-3 rounded-md p-2 text-left transition hover:bg-white/5"><Trash2 className="h-7 w-7"/><span><span className="block text-xs font-medium">Clear Report</span><span className="mt-2 block text-[9px] leading-4 text-white/50">Clear the current report and start again.</span></span></button>
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end"><Link href="/cases" className="flex items-center justify-center gap-2 rounded-md border border-white/10 px-5 py-3 text-xs"><ArrowLeft className="h-4 w-4"/> Previous Case</Link><button type="button" onClick={submitReport} disabled={submitting} className="flex min-w-0 w-full items-center justify-center gap-3 rounded-md bg-gradient-to-r from-sky-600 to-cyan-500 px-7 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-72">{submitting ? "Submitting…" : isCoach ? "Submit Report for Feedback" : "Submit Report for Marking"}<ArrowRight className="h-5 w-5"/></button></div>
        </Card>
      </div>
    </main>
  );
}
