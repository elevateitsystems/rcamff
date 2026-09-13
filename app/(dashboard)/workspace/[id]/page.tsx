"use client";

import Image from "next/image";
import Link from "next/link";
import { use, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bold,
  BookOpen,
  Check,
  Clock3,
  FileText,
  GraduationCap,
  Info,
  Italic,
  List,
  Mic,
  Minus,
  Plus,
  RotateCcw,
  Search,
  Sun,
  Trash2,
  Underline,
  UserRound,
} from "lucide-react";
import { demoCases, type CaseItem } from "@/lib/demo-data";

type ReportSection = "adequacy" | "bones" | "cartilage" | "softTissues";

const sectionConfig: Array<{ key: ReportSection; letter: string; title: string; prompt: string; limit: number; color: string }> = [
  { key: "adequacy", letter: "A", title: "Adequacy", prompt: "Describe image quality, positioning and exposure.", limit: 150, color: "bg-violet-600" },
  { key: "bones", letter: "B", title: "Bones", prompt: "Describe the bones. Include any fractures, lesions, or other abnormalities.", limit: 300, color: "bg-blue-600" },
  { key: "cartilage", letter: "C", title: "Cartilage / Joints", prompt: "Describe the joint spaces and articular surfaces.", limit: 200, color: "bg-amber-600" },
  { key: "softTissues", letter: "S", title: "Soft Tissues", prompt: "Describe the soft tissues.", limit: 200, color: "bg-fuchsia-700" },
];

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-lg border border-white/10 bg-[#0b1115] ${className}`}>{children}</section>;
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
  const isCoach = query.mode === "coach";
  const isSingle = query.view === "single";
  const views = isSingle ? caseData.viewsAvailable.slice(0, 1) : caseData.viewsAvailable;
  const difficulty = query.difficulty ? query.difficulty[0].toUpperCase() + query.difficulty.slice(1) : caseData.difficulty;
  const [activeView, setActiveView] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [inverted, setInverted] = useState(false);
  const [dictating, setDictating] = useState(false);
  const [glossary, setGlossary] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [examReport, setExamReport] = useState("");
  const [sections, setSections] = useState<Record<ReportSection, string>>({ adequacy: "", bones: "", cartilage: "", softTissues: "" });

  const totalWords = useMemo(() => {
    const content = isCoach ? Object.values(sections).join(" ") : examReport;
    return content.trim() ? content.trim().split(/\s+/).length : 0;
  }, [examReport, isCoach, sections]);

  function clearReport() {
    setExamReport("");
    setSections({ adequacy: "", bones: "", cartilage: "", softTissues: "" });
  }

  function submitReport() {
    setSubmitting(true);
    window.setTimeout(() => router.push(`/workspace/${caseData.id}/feedback`), 450);
  }

  const title = `${caseData.region === "Upper Extremity" ? "Hand" : caseData.region} X-ray – ${isSingle ? views[0] ?? "Single View" : `${views.length} View Series`}`;

  return (
    <main className="min-h-screen bg-background px-3 py-4 text-white sm:px-5 lg:px-6">
      <div className="mx-auto max-w-[1480px]">
        <header className="flex flex-col justify-between gap-4 xl:flex-row xl:items-start">
          <div>
            <Link href="/dashboard" className="inline-flex items-center gap-2 text-xs text-white/75 hover:text-brand-400"><ArrowLeft className="h-4 w-4" /> Back to Dashboard</Link>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
              <span className="h-6 border-l border-white/15" />
              <Link href="/new-report" className="text-xs font-medium text-brand-400 hover:text-brand-300">Change Case ↗</Link>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className={`flex items-center gap-3 rounded-lg border px-5 py-3 ${isCoach ? "border-white/15" : "border-orange-500/70"}`}><Clock3 className="h-6 w-6"/><div><p className="text-[10px] text-white/60">{isCoach ? "Timer" : "Time Remaining"}</p><p className={`text-lg leading-none ${isCoach ? "text-white" : "text-brand-400"}`}>{isCoach ? "Off" : "29:46"}</p></div></div>
            <Link href="/dashboard" className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/15 px-5 text-xs hover:border-white/30"><Clock3 className="h-4 w-4"/> End Session</Link>
          </div>
        </header>

        <Card className="mt-4 flex flex-wrap items-center gap-y-3 px-5 py-3 text-[11px] text-white/70">
          <span className={`flex items-center gap-2 pr-6 ${isCoach ? "text-fuchsia-300" : "text-violet-300"}`}>{isCoach ? <GraduationCap className="h-4 w-4"/> : <FileText className="h-4 w-4"/>} Mode: {isCoach ? "Coach Mode" : "Examiner Mode"}</span>
          <span className="border-l border-white/15 px-6">Case ID: {caseData.id.toUpperCase()}</span>
          <span className="border-l border-white/15 px-6">▥ Difficulty: {difficulty}</span>
          <span className="border-l border-white/15 px-6">Case Type: {isSingle ? "Basic (Single View)" : `Series (${views.length} Views)`}</span>
        </Card>

        <Card className="mt-4 grid divide-y divide-white/10 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <div className="p-4"><p className="flex items-center gap-2 text-sm font-medium"><UserRound className="h-5 w-5 text-fuchsia-300"/> Presenting Question</p><p className="mt-2 text-[11px] text-white/70">Provide a radiographic report for this {title.toLowerCase()}.</p></div>
          <div className="p-4"><p className="flex items-center gap-2 text-sm font-medium"><BookOpen className="h-5 w-5 text-fuchsia-300"/> Patient History</p><p className="mt-2 text-[11px] text-white/70">{caseData.patient.clinicalHistory}</p></div>
        </Card>

        <div className={`mt-4 grid items-start gap-3 ${isCoach ? "xl:grid-cols-[minmax(320px,.9fr)_minmax(430px,1.25fr)_330px]" : "xl:grid-cols-[minmax(340px,.9fr)_minmax(480px,1.25fr)_330px]"}`}>
          <Card className="p-3">
            <h2 className="text-sm font-medium">{isSingle ? "Image (Single View)" : `X-ray Series (${views.length} Views)`}</h2>
            <div className={`mt-3 grid gap-2 ${views.length > 1 ? "grid-cols-3" : "grid-cols-1"}`}>
              {views.map((view, index) => (
                <button key={view} type="button" onClick={() => setActiveView(index)} className={`group relative overflow-hidden rounded-md border bg-black ${activeView === index ? "border-brand-400/70" : "border-white/10"}`}>
                  <div className={`relative ${views.length > 1 ? "h-[340px]" : "h-[480px]"}`} style={{ filter: inverted ? "invert(1)" : undefined }}>
                    <Image src={index === 1 && caseData.secondaryImageUrl ? caseData.secondaryImageUrl : caseData.imageUrl} alt={`${caseData.title}, ${view}`} fill sizes="(max-width: 1280px) 100vw, 300px" className="object-contain transition" style={{ transform: `scale(${zoom / 100})` }}/>
                    <span className="absolute right-2 top-2 text-lg">R</span>
                    {views.length > 1 && <span className="absolute left-2 top-2 grid h-5 w-5 place-items-center rounded bg-brand-600 text-[9px] font-bold">{index + 1}</span>}
                  </div>
                  <span className="block border-t border-white/10 py-2 text-[11px]">{view}</span>
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-[10px] text-white/65"><Info className="h-4 w-4 text-brand-400"/> {isSingle ? "Use this image to complete your report." : "Click an image to enlarge. Use all images in the series."}</div>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
              <div className="flex rounded-md border border-white/10"><span className="px-3 py-2">Zoom</span><button onClick={()=>setZoom(value=>Math.max(70,value-10))} className="border-l border-white/10 px-3"><Minus className="h-4 w-4"/></button><button onClick={()=>setZoom(value=>Math.min(150,value+10))} className="border-l border-white/10 px-3"><Plus className="h-4 w-4"/></button></div>
              <button onClick={()=>setZoom(100)} className="flex items-center gap-2 rounded-md border border-white/10 px-3 py-2"><RotateCcw className="h-4 w-4"/> Reset</button>
              <button onClick={()=>setInverted(value=>!value)} className={`flex items-center gap-2 rounded-md border px-3 py-2 ${inverted?"border-brand-400 text-brand-400":"border-white/10"}`}><Sun className="h-4 w-4"/> Invert</button>
            </div>
          </Card>

          <div className="space-y-3">
            <Card className="p-4">
              <div className="flex items-start justify-between gap-4"><div><h2 className="text-sm font-semibold">Write Your Report</h2><p className="mt-2 text-[10px] text-white/60">{isCoach ? "Complete each section of the report. You can edit any section at any time." : "Write your radiographic report in full. No prompts or guidance are provided in Examiner Mode."}</p></div>{!isCoach&&<button className="shrink-0 rounded-md border border-white/15 px-3 py-2 text-[9px]">Insert Template</button>}</div>
              {isCoach ? (
                <div className="mt-4 space-y-2">
                  {sectionConfig.map((section) => <div key={section.key} className="flex gap-3"><span className={`mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${section.color}`}>{section.letter}</span><label className="block flex-1"><span className="text-xs font-medium">{section.title}</span><span className="ml-2 text-[9px] text-white/45">{section.prompt}</span><textarea value={sections[section.key]} maxLength={section.limit} onChange={event=>setSections(current=>({...current,[section.key]:event.target.value}))} rows={2} placeholder="Start writing this section..." className="mt-2 w-full resize-none rounded-md border border-white/10 bg-[#080e12] p-3 text-xs outline-none placeholder:text-white/35 focus:border-brand-500"/><span className="-mt-6 mr-3 block text-right text-[9px] text-white/40">{sections[section.key].length} / {section.limit}</span></label></div>)}
                </div>
              ) : <textarea value={examReport} onChange={event=>setExamReport(event.target.value)} placeholder="Start writing your report here..." className="mt-4 min-h-[420px] w-full resize-none rounded-md border border-white/10 bg-[#080e12] p-4 text-xs outline-none placeholder:text-white/35 focus:border-brand-500"/>}
              <div className="mt-3 flex items-center gap-4 border-t border-white/10 pt-3 text-white/70"><Bold className="h-4 w-4"/><Italic className="h-4 w-4"/><Underline className="h-4 w-4"/><span className="h-5 border-l border-white/10"/><List className="h-4 w-4"/><List className="h-4 w-4"/><span className="ml-auto text-[9px]">Word count: {totalWords}</span></div>
            </Card>
            <Card className="flex flex-col items-start justify-between gap-4 p-4 sm:flex-row sm:items-center"><div className="flex items-center gap-3"><Mic className={`h-8 w-8 ${dictating?"text-red-400":"text-brand-400"}`}/><div><p className="text-sm text-brand-400">Voice Dictation (Optional)</p><p className="mt-1 text-[9px] text-white/50">Dictate directly into your report. You can continue typing at any time.</p></div></div><button onClick={()=>setDictating(value=>!value)} className="flex items-center gap-2 rounded-md border border-brand-400/50 px-4 py-2 text-xs"><Mic className="h-4 w-4"/>{dictating?"Stop Dictation":"Start Dictation"}</button></Card>
          </div>

          <aside className="space-y-3">
            {isCoach ? <><Card className="p-4"><div className="flex items-center justify-between"><h2 className="flex items-center gap-2 text-sm"><GraduationCap className="h-5 w-5 text-fuchsia-300"/> Reporting Coach</h2><span className="rounded bg-violet-500/15 px-2 py-1 text-[9px] text-violet-300">☼ On</span></div><p className="mt-2 text-[9px] text-white/50">Feedback appears after you complete each section.</p><div className="mt-4 space-y-2">{[["A","Adequacy","Good start! Mention positioning and exposure."],["B","Bones","Remember to assess for acute fracture."],["A","Alignment","Check carpal alignment carefully."]].map(([letter,title,copy])=><div key={title} className="rounded-md border border-white/10 p-3"><div className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-violet-700 text-xs font-bold">{letter}</span><div><p className="text-xs font-medium">{title}</p><p className="mt-2 text-[10px] leading-5 text-white/65">{copy}</p></div></div></div>)}</div><button className="mt-3 w-full text-center text-[10px]">💡 Need a hint?</button></Card><Card className="p-4"><h2 className="text-sm">Quick Glossary Search</h2><label className="relative mt-3 block"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"/><input value={glossary} onChange={event=>setGlossary(event.target.value)} placeholder="Search terms (e.g. cortical margin)" className="w-full rounded-md border border-white/10 bg-[#080e12] py-3 pl-9 pr-3 text-[10px] outline-none focus:border-brand-500"/></label><div className="mt-3 min-h-28 rounded-md border border-white/10 p-3"><p className="text-xs font-medium">Definition / Explanation</p><p className="mt-3 text-[10px] leading-5 text-white/55">{glossary ? `${glossary}: a radiographic term used when describing anatomical structures and visible findings.` : "Search a term above to see its definition here."}</p></div></Card></> : <><Card className="p-5"><h2 className="flex items-center gap-2 text-sm"><FileText className="h-5 w-5 text-violet-300"/> Examiner Mode</h2><p className="mt-4 text-xs text-white/70">This is exam conditions.</p><ul className="mt-4 space-y-3 text-[11px] text-white/70">{["No prompts","No guidance","No feedback until submission"].map(item=><li key={item} className="flex items-center gap-2"><Check className="h-4 w-4"/> {item}</li>)}</ul><p className="mt-5 text-[10px] leading-5 text-white/55">Your report will be marked using AABCS and university rubrics.</p></Card><Card className="p-5"><h2 className="text-sm">AABCS Reminder</h2><dl className="mt-4 grid grid-cols-[20px_1fr] gap-y-3 text-[11px] text-white/65"><dt>A</dt><dd>Adequacy</dd><dt>A</dt><dd>Alignment</dd><dt>B</dt><dd>Bones</dd><dt>C</dt><dd>Cartilage</dd><dt>S</dt><dd>Soft Tissue</dd></dl><Link href="/toolkit" className="mt-5 block rounded-md border border-white/15 py-2 text-center text-[10px] text-brand-400">View Full Guide ↗</Link></Card></>}
          </aside>
        </div>

        <Card className="mt-4 grid gap-3 p-4 md:grid-cols-[210px_210px_1fr]">
          <div className="flex items-start gap-3"><FileText className="h-7 w-7"/><div><p className="text-xs font-medium">Save Draft</p><p className="mt-2 text-[9px] leading-4 text-white/50">Your progress is saved automatically.</p></div></div>
          <button onClick={clearReport} className="flex items-start gap-3 text-left"><Trash2 className="h-7 w-7"/><span><span className="block text-xs font-medium">Clear Report</span><span className="mt-2 block text-[9px] leading-4 text-white/50">This will clear all text in the current report.</span></span></button>
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end"><Link href="/new-report" className="flex items-center justify-center gap-2 rounded-md border border-white/10 px-5 py-3 text-xs"><ArrowLeft className="h-4 w-4"/> Previous Case</Link><button onClick={submitReport} disabled={submitting} className="flex min-w-72 items-center justify-center gap-3 rounded-md bg-gradient-to-r from-brand-600 to-brand-500 px-7 py-3 text-sm font-semibold disabled:opacity-60">{submitting?"Submitting…":isCoach?"Submit Report for Feedback":"Submit Report for Marking"}<ArrowRight className="h-5 w-5"/></button></div>
        </Card>
      </div>
    </main>
  );
}
