"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Bone, BookOpen, FileText, Lightbulb, MessageCircle, Plus, Ruler, Search, Sparkles, Star, UserRound } from "lucide-react";

const categories = [
  { name: "Anatomy", count: 310, Icon: Bone },
  { name: "Pathology", count: 280, Icon: Sparkles },
  { name: "Measurements", count: 120, Icon: Ruler },
  { name: "Lines of Mensuration", count: 95, Icon: ArrowRight },
  { name: "Reporting Terms", count: 210, Icon: FileText },
  { name: "Imaging Technique", count: 85, Icon: BookOpen },
  { name: "Positioning", count: 65, Icon: UserRound },
  { name: "Descriptive Terminology", count: 126, Icon: MessageCircle },
];

const regions = [
  ["Chest", 112, "/assets/chest_xray.png"],
  ["Skull", 89, "/assets/chest_xray1.png"],
  ["Spine", 142, "/assets/chest_xray1.png"],
  ["Pelvis", 78, "/assets/chest_xray.png"],
  ["Upper Limb", 210, "/assets/chest_xray1.png"],
  ["Lower Limb", 189, "/assets/chest_xray.png"],
] as const;

const mostViewed = ["Shenton’s Line", "Osteophyte", "Scaphoid Fracture", "Pneumothorax", "Böhler’s Angle"];
const recentlyAdded = ["Radiocapitellar Line", "Volkmann Fragment", "Gissane’s Angle", "Subperiosteal Resorption", "Posterior Fat Pad Sign"];
const collections = ["Top 50 Trauma Terms", "Essential Chest Reporting", "Cervical Spine Lines", "Pelvic Assessment Lines", "Common Fracture Types", "Radiographic Positioning"];

function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-xl border border-white/10 bg-[#0a1014] ${className}`}>{children}</section>;
}

export default function GlossaryPage() {
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState("S");

  function submitSearch(event: React.FormEvent) {
    event.preventDefault();
    if (query.trim()) window.location.href = "/glossary/shentons-line";
  }

  return <main className="min-h-screen bg-background px-4 py-6 text-white sm:px-6 lg:px-8"><div className="mx-auto w-full max-w-[1480px]">
    <section className="relative overflow-hidden rounded-xl border border-white/10 bg-[#07131a] px-6 py-7 sm:px-8">
      <div className="absolute inset-y-0 right-0 hidden w-[46%] md:block"><Image src="/assets/chest_xray.png" alt="Pelvic radiograph glossary reference" fill sizes="46vw" className="object-cover grayscale opacity-40"/><div className="absolute inset-0 bg-gradient-to-r from-[#07131a] via-[#07131a]/40 to-transparent"/></div>
      <div className="relative max-w-2xl"><h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Glossary</h1><h2 className="mt-2 text-xl font-semibold sm:text-2xl">Radiographic Reporting Dictionary</h2><p className="mt-3 max-w-xl text-xs leading-6 text-white/65">Search over 1,200 radiographic reporting terms, anatomy, pathology, measurements and reporting language used by professionals.</p></div>
      <form onSubmit={submitSearch} className="relative mt-6 rounded-xl border border-brand-400/35 bg-[#071016]/90 p-3"><div className="flex flex-col gap-3 sm:flex-row"><label className="relative flex-1"><Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/65"/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search for a term, phrase or concept..." className="h-12 w-full rounded-lg border border-brand-400/35 bg-[#061017] pl-12 pr-4 text-sm outline-none placeholder:text-white/55 focus:border-brand-400"/></label><button className="rounded-lg bg-gradient-to-r from-brand-600 to-brand-500 px-10 text-sm font-semibold shadow-[0_0_24px_rgba(20,184,166,.2)]">Search</button></div><div className="mt-3 flex flex-wrap items-center gap-2 text-[10px]"><span className="mr-1 text-xs text-white/75">Popular:</span>{["Shenton’s Line","Osteophyte","Scaphoid","Pneumothorax","Böhler’s Angle","Lisfranc"].map(term=><Link key={term} href="/glossary/shentons-line" className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-white/65 hover:border-brand-400/40 hover:text-brand-400">{term}</Link>)}</div></form>
    </section>

    <div className="mt-7 flex items-center justify-between"><h2 className="text-xl font-semibold">Browse by Category</h2><Link href="/glossary/shentons-line" className="flex items-center gap-2 text-xs text-brand-400">View all <ArrowRight className="h-4 w-4"/></Link></div>
    <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">{categories.map(({name,count,Icon})=><Link key={name} href="/glossary/shentons-line"><Panel className="flex min-h-32 flex-col items-center justify-center p-4 text-center transition hover:border-brand-400/40"><Icon className="h-10 w-10 text-brand-400" strokeWidth={1.5}/><h3 className="mt-3 text-sm font-semibold">{name}</h3><p className="mt-2 text-[10px] text-white/55">{count} terms</p></Panel></Link>)}</div>

    <div className="mt-7 flex items-center justify-between"><h2 className="text-xl font-semibold">Browse by Body Region</h2><Link href="/cases" className="flex items-center gap-2 text-xs text-brand-400">View all <ArrowRight className="h-4 w-4"/></Link></div>
    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">{regions.map(([name,count,image])=><Link key={name} href="/glossary/shentons-line"><Panel className="overflow-hidden p-2 text-center transition hover:border-brand-400/40"><div className="relative h-28 overflow-hidden rounded-lg border border-white/10 bg-black"><Image src={image} alt={`${name} radiograph`} fill sizes="180px" className="object-cover grayscale opacity-75"/></div><h3 className="mt-2 text-xs font-semibold">{name}</h3><p className="mt-1 pb-2 text-[10px] text-white/55">{count} terms</p></Panel></Link>)}</div>

    <div className="mt-7 flex items-center justify-between"><h2 className="text-xl font-semibold">Browse A–Z</h2><button className="text-xs text-brand-400">View all terms →</button></div>
    <div className="mt-3 grid grid-cols-7 gap-2 sm:grid-cols-10 lg:grid-cols-[repeat(13,minmax(0,1fr))]">{"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(item=><button key={item} onClick={()=>setLetter(item)} className={`h-10 rounded-lg border text-xs ${letter===item?"border-brand-400 bg-brand-400/10 text-white":"border-white/10 bg-[#0a1014] text-white/75 hover:border-white/25"}`}>{item}</button>)}</div>

    <div className="mt-8 grid gap-4 lg:grid-cols-3">
      <Panel className="p-5"><div className="flex items-center justify-between"><h2 className="flex items-center gap-3 text-sm font-semibold"><Star className="h-6 w-6 text-amber-400"/> Most Viewed</h2><button className="text-[10px] text-brand-400">View all →</button></div><div className="mt-4 divide-y divide-white/[0.07]">{mostViewed.map((term,index)=><Link key={term} href="/glossary/shentons-line" className="flex items-center gap-3 py-2 text-[11px]"><span className="grid h-6 w-6 place-items-center rounded-full bg-white/[0.06] text-[9px]">{index+1}</span><span className="flex-1">{term}</span><span className="rounded bg-blue-500/10 px-2 py-1 text-[8px] text-blue-300">{index===4?"Measurements":index>1?"Pathology":"Anatomy"}</span></Link>)}</div></Panel>
      <Panel className="p-5"><div className="flex items-center justify-between"><h2 className="flex items-center gap-3 text-sm font-semibold"><Plus className="h-6 w-6 rounded border border-brand-400 p-1 text-brand-400"/> Recently Added</h2><button className="text-[10px] text-brand-400">View all →</button></div><div className="mt-4 divide-y divide-white/[0.07]">{recentlyAdded.map((term,index)=><Link key={term} href="/glossary/shentons-line" className="flex items-center gap-3 py-2 text-[11px]"><span className="text-brand-400">⊙</span><span className="flex-1">{term}</span><span className="rounded bg-purple-500/10 px-2 py-1 text-[8px] text-purple-300">{index===2?"Measurements":index===4?"Reporting Term":index===0?"Anatomy":"Pathology"}</span></Link>)}</div></Panel>
      <Panel className="p-5"><div className="flex items-center justify-between"><h2 className="flex items-center gap-3 text-sm font-semibold"><BookOpen className="h-6 w-6 text-brand-400"/> Quick Learning Collections</h2></div><div className="mt-4 divide-y divide-white/[0.07]">{collections.map(term=><Link key={term} href="/knowledge-base" className="flex items-center py-2 text-[11px]"><span className="mr-3 text-brand-400">•</span><span className="flex-1 text-white/70">{term}</span><ArrowRight className="h-3 w-3 text-white/50"/></Link>)}</div></Panel>
    </div>

    <Panel className="mt-4 flex flex-col justify-between gap-4 border-brand-400/25 p-5 sm:flex-row sm:items-center"><div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-400/5"><Lightbulb className="h-7 w-7 text-brand-400"/></span><div><p className="text-sm font-semibold">Term not found?</p><p className="mt-1 text-[11px] text-white/50">Request a term to add to the glossary.</p></div></div><button className="flex items-center justify-center gap-2 rounded-lg border border-brand-400/40 px-8 py-3 text-xs text-brand-400"><Plus className="h-4 w-4"/> Request a Term</button></Panel>
  </div></main>;
}
