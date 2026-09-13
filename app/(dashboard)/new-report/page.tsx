"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeInfo, Check, Grid2X2, Layers3, MonitorCog, PanelsTopLeft, ScanLine, ShieldCheck, Sparkles } from "lucide-react";
import { demoCases } from "@/lib/demo-data";

type Difficulty = "Beginner" | "Intermediate" | "Advanced";
type CaseType = "single" | "series";
type Mode = "examiner" | "coach";

const regions = [
  { name: "Chest", detail: "PA / AP & Lateral", icon: "lungs" },
  { name: "Cervical Spine", detail: "AP / Lateral / Obliques", icon: "cervical" },
  { name: "Thoracic Spine", detail: "AP / Lateral", icon: "thoracic" },
  { name: "Lumbar Spine", detail: "AP / Lateral", icon: "lumbar" },
  { name: "Pelvis", detail: "AP / Inlet / Outlet", icon: "pelvis" },
] as const;

function RegionDrawing({ kind }: { kind: (typeof regions)[number]["icon"] }) {
  const iconClass = "h-16 w-16";

  if (kind === "lungs") return <svg viewBox="0 0 80 76" className={iconClass} fill="none" stroke="currentColor" strokeWidth="2"><path d="M37 6v27m6-27v27M39 19c-6 2-9 6-12 13m14-13c6 2 9 6 12 13"/><path d="M31 28c-7-8-13-4-17 7-4 10-5 23-3 30 10 3 22-2 26-12V28m12 0c7-8 13-4 17 7 4 10 5 23 3 30-10 3-22-2-26-12V28"/><path d="m27 37-9 9m10-3-12 11m37-17 9 9m-10-3 12 11" opacity=".65"/></svg>;
  if (kind === "cervical") return <svg viewBox="0 0 80 76" className={iconClass} fill="none" stroke="currentColor" strokeWidth="2"><path d="M27 8c13-2 24 2 27 11 2 7-4 10-2 17 2 6 10 7 12 15 2 7-3 13-10 16"/><path d="m29 10 8 5-4 7 11 2-4 8 11 2-3 8 10 3-4 8 8 5-7 8"/><path d="m23 14 10 1m-12 8 13-1m-10 11 16-1m-11 11 19-1m-12 11 19-1m-11 10 14-1"/><path d="M24 8c-1 8-5 12-10 15m38-8 10 1" opacity=".7"/></svg>;
  if (kind === "thoracic") return <svg viewBox="0 0 80 76" className={iconClass} fill="none" stroke="currentColor" strokeWidth="2"><path d="M26 9c-4 8-11 8-16 11l-5 39m49-50c4 8 11 8 16 11l5 39M26 9c4 4 8 6 14 6s10-2 14-6M18 22l5 37m39-37-5 37"/><path d="M40 10v55m-7-45 7 4 7-4m-14 9 7 4 7-4m-14 9 7 4 7-4m-14 9 7 4 7-4m-14 9 7 4 7-4"/><path d="M25 18c4 6 5 13 4 21m26-21c-4 6-5 13-4 21" opacity=".65"/></svg>;
  if (kind === "pelvis") return <svg viewBox="0 0 80 76" className={iconClass} fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 15c-5 12-3 24 5 31l11 10 11-9 11 9 11-10c8-7 10-19 5-31-5 8-11 12-19 13l-8-7-8 7c-8-1-14-5-19-13Z"/><path d="M29 28c-8 3-12 11-8 18 3 6 9 6 13 1m17-19c8 3 12 11 8 18-3 6-9 6-13 1M40 21v26m-7-5h14"/><circle cx="25" cy="42" r="5"/><circle cx="55" cy="42" r="5"/></svg>;
  return <svg viewBox="0 0 80 76" className={iconClass} fill="none" stroke="currentColor" strokeWidth="2"><path d="M40 5v66" opacity=".55"/><path d="m30 12 10-5 10 5-4 7H34l-4-7Zm-3 14 13-5 13 5-5 8H32l-5-8Zm-2 16 15-5 15 5-6 8H31l-6-8Zm-1 17 16-6 16 6-7 9H31l-7-9Z"/></svg>;
}

function StepHeading({ number, title, copy }: { number: number; title: string; copy?: string }) {
  return <div className="flex min-w-[210px] items-start gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-brand-400 text-sm font-semibold text-brand-400">{number}</span><div><h2 className="text-base font-semibold text-white">{title}</h2>{copy&&<p className="mt-1 max-w-[210px] text-xs leading-5 text-white/55">{copy}</p>}</div></div>;
}

function SelectedMark() {
  return <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-brand-400 text-[#061014]"><Check className="h-3.5 w-3.5" strokeWidth={3}/></span>;
}

export default function NewReportPage() {
  const [region,setRegion] = useState<(typeof regions)[number]["name"]>("Chest");
  const [difficulty,setDifficulty] = useState<Difficulty>("Intermediate");
  const [caseType,setCaseType] = useState<CaseType>("series");
  const [mode,setMode] = useState<Mode>("examiner");
  const selectedCase = useMemo(() => {
    if (["Cervical Spine","Thoracic Spine","Lumbar Spine"].includes(region)) return demoCases.find(item=>item.region==="Spine")??demoCases[0];
    return demoCases.find(item=>item.region===region)??demoCases[0];
  },[region]);
  const startHref = `/workspace/${selectedCase.id}?mode=${mode}&view=${caseType}&difficulty=${difficulty.toLowerCase()}`;

  return <main className="min-h-screen bg-background text-white"><div className="mx-auto w-full max-w-[1480px] px-4 py-7 sm:px-6 lg:px-8">
    <header className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-center"><div><h1 className="text-3xl font-bold tracking-tight sm:text-4xl">New Report</h1><p className="mt-2 text-sm text-white/65">Choose your case and start practising.</p></div><Link href="/how-it-works" className="flex w-fit items-center gap-3 rounded-lg border border-white/15 bg-[#0b1114] px-5 py-3 transition hover:border-brand-400/40"><BadgeInfo className="h-7 w-7 text-brand-400" strokeWidth={1.6}/><span><span className="block text-sm font-semibold">How it works</span><span className="mt-0.5 block text-[11px] text-white/50">Learn about the reporting process</span></span></Link></header>

    <section className="rounded-xl border border-white/10 bg-[#0b1114] p-3"><div className="mb-3 flex items-center justify-between gap-4"><StepHeading number={1} title="Select Examination Region"/><Link href="/cases" className="hidden items-center gap-2 text-xs font-medium text-brand-400 hover:text-brand-300 sm:flex">View All Examinations <ArrowRight className="h-4 w-4"/></Link></div><div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
      {regions.map(item=>{const selected=region===item.name;return <button key={item.name} type="button" onClick={()=>setRegion(item.name)} aria-pressed={selected} className={`relative flex min-h-[154px] flex-col items-center justify-center rounded-md border bg-[#080e12] px-3 py-3 text-center transition ${selected?"border-brand-400 shadow-[0_0_22px_rgba(34,211,238,.08)]":"border-white/10 hover:border-white/25"}`}>{selected&&<SelectedMark/>}<span className="text-brand-300/75"><RegionDrawing kind={item.icon}/></span><span className="mt-2 text-sm font-semibold">{item.name}</span><span className="mt-1.5 text-[11px] text-white/55">{item.detail}</span></button>})}
      <Link href="/cases" className="flex min-h-[154px] flex-col items-center justify-center rounded-md border border-white/10 bg-[#080e12] px-3 py-3 text-center transition hover:border-brand-400/45"><Grid2X2 className="h-14 w-14 text-brand-300/75" strokeWidth={1.3}/><span className="mt-2 text-sm font-semibold">All Examinations</span><span className="mt-1.5 text-[11px] text-white/55">Browse all cases</span></Link>
    </div></section>

    <div className="mt-5 grid items-start gap-5 xl:grid-cols-[1fr_310px]"><div className="space-y-5">
      <section className="flex flex-col gap-5 rounded-xl border border-white/10 bg-[#0b1114] p-5 lg:flex-row lg:items-center"><StepHeading number={2} title="Select Difficulty" copy="Choose the level that best matches your learning needs."/><div className="grid flex-1 gap-3 sm:grid-cols-3">{(["Beginner","Intermediate","Advanced"] as Difficulty[]).map((item,index)=>{const selected=difficulty===item;return <button key={item} type="button" onClick={()=>setDifficulty(item)} aria-pressed={selected} className={`relative flex min-h-24 items-center gap-3 rounded-lg border bg-[#0a1013] p-4 text-left transition ${selected?"border-brand-400":"border-white/10 hover:border-white/25"}`}>{selected&&<SelectedMark/>}<span className="flex items-end gap-1 text-brand-400">{[12,20,28].map((height,bar)=><i key={height} className={`block w-1.5 ${bar<=index?"bg-current":"bg-white/35"}`} style={{height}}/>)}</span><span><strong className="block text-xs font-semibold">{item}</strong><small className="mt-1 block whitespace-pre-line text-[9px] leading-4 text-white/50">{index===0?"Straightforward cases\nBuild confidence":index===1?"Moderate complexity\nDevelop accuracy":"Complex cases\nChallenge your skills"}</small></span></button>})}</div></section>

      <section className="flex flex-col gap-5 rounded-xl border border-white/10 bg-[#0b1114] p-5 lg:flex-row lg:items-center"><StepHeading number={3} title="Select Case Type" copy="Choose the type of examination."/><div className="grid flex-1 gap-3 sm:grid-cols-2">{([{value:"single",title:"Basic (Single View)",copy:"One radiographic view",Icon:PanelsTopLeft},{value:"series",title:"Series (Multiple Views)",copy:"Two or more views",Icon:Layers3}] as const).map(({value,title,copy,Icon})=>{const selected=caseType===value;return <button key={value} type="button" onClick={()=>setCaseType(value)} aria-pressed={selected} className={`relative flex min-h-20 items-center gap-4 rounded-lg border bg-[#0a1013] p-4 text-left transition ${selected?"border-brand-400":"border-white/10 hover:border-white/25"}`}>{selected&&<SelectedMark/>}<Icon className="h-8 w-8 text-white/65" strokeWidth={1.4}/><span><strong className="block text-xs font-semibold">{title}</strong><small className="mt-1 block text-[10px] text-white/50">{copy}</small></span></button>})}</div></section>

      <section className="flex flex-col gap-5 rounded-xl border border-white/10 bg-[#0b1114] p-5 lg:flex-row lg:items-center"><StepHeading number={4} title="Select Mode" copy="Choose how you would like to practise."/><div className="grid flex-1 gap-3 sm:grid-cols-2">{([{value:"examiner",title:"Examiner Mode",copy:"Simulates assessment conditions. Get a mark and feedback at the end.",Icon:ShieldCheck},{value:"coach",title:"Coach Mode",copy:"Guided experience with prompts and learning support.",Icon:Sparkles}] as const).map(({value,title,copy,Icon})=>{const selected=mode===value;return <button key={value} type="button" onClick={()=>setMode(value)} aria-pressed={selected} className={`relative flex min-h-24 items-center gap-4 rounded-lg border bg-[#0a1013] p-4 text-left transition ${selected?"border-brand-400":"border-white/10 hover:border-white/25"}`}>{selected&&<SelectedMark/>}<Icon className={`h-9 w-9 ${selected?"text-brand-400":"text-white/60"}`} strokeWidth={1.4}/><span><strong className="block text-xs font-semibold">{title}</strong><small className="mt-1 block max-w-64 text-[9px] leading-4 text-white/50">{copy}</small></span></button>})}</div></section>
    </div>

    <aside className="sticky top-6 rounded-xl border border-white/10 bg-[#0b1114] p-6"><h2 className="text-lg font-semibold">Your Selections</h2><dl className="mt-6 space-y-4 text-xs">{[["Examination Region",region],["Difficulty",difficulty],["Case Type",caseType==="series"?"Series (Multiple Views)":"Basic (Single View)"],["Mode",mode==="examiner"?"Examiner Mode":"Coach Mode"]].map(([term,value])=><div key={term} className="flex items-start justify-between gap-4"><dt className="text-white/60">{term}</dt><dd className="text-right font-medium text-white">{value}</dd></div>)}</dl><div className="my-6 border-t border-white/10"/><div className="text-center"><MonitorCog className="mx-auto h-7 w-7 text-brand-400" strokeWidth={1.5}/><p className="mt-3 text-xs text-white/65">You’re ready to begin.</p></div><Link href={startHref} className="mt-6 flex w-full items-center justify-center gap-4 rounded-lg bg-gradient-to-r from-brand-500 to-brand-400 px-5 py-4 text-base font-bold text-[#061014] shadow-[0_10px_30px_rgba(20,184,166,.15)] transition hover:brightness-110">Start Report <ArrowRight className="h-5 w-5"/></Link><p className="mt-5 text-center text-xs text-white/55"><ScanLine className="mr-1 inline h-4 w-4"/> Estimated time: {selectedCase.averageCompletionMinutes} minutes</p></aside>
    </div>
  </div></main>;
}
