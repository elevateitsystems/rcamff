import Link from "next/link";
import { FileTextIcon, PlusIcon } from "@/app/components/icons";
import { recentReports } from "@/app/lib/content";
import { ReportsTable } from "./components/ReportsTable";

export default function MyReportsPage() {
  return <main className="my-reports-page case-library-page mx-auto w-full max-w-[1480px] px-3 py-4 text-white sm:px-5 sm:py-6 lg:px-6">
    <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-400">REPORT HISTORY</p><h1 className="mt-2 text-3xl font-extrabold tracking-tight">My Reports</h1><p className="mt-2 max-w-xl text-xs leading-5 text-white/55">Review your completed reports, scores and feedback in one place.</p></div><Link href="/cases" className="inline-flex items-center gap-2 self-start rounded-md bg-brand-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-brand-400 sm:self-auto"><PlusIcon className="h-4 w-4" /> Start New Report</Link></header>
    <section className="mt-6 overflow-hidden rounded-lg border border-brand-400/20 bg-[#062a3c] shadow-xl"><div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6"><div><h2 className="flex items-center gap-2 text-sm font-bold"><FileTextIcon className="h-4 w-4 text-brand-400" /> Completed Reports</h2><p className="mt-1 text-[10px] text-white/45">Your recent reporting practice and assessment results.</p></div><span className="rounded-full border border-brand-400/30 bg-brand-400/10 px-2.5 py-1 text-[10px] font-semibold text-brand-300">{recentReports.length} reports</span></div><ReportsTable reports={recentReports} /></section>
  </main>;
}
