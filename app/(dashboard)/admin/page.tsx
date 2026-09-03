import { demoCases } from "@/lib/demo-data";
import { BarChartIcon, BrainIcon, FileTextIcon, GraduationCapIcon, RocketIcon, ShieldCheckIcon } from "@/app/components/icons";
import Link from "next/link";

const uniCohortStats = [
  { uni: "University of Sydney (USYD)", students: 420, avgScore: 84, activeStreak: 88 },
  { uni: "Monash University", students: 380, avgScore: 83, activeStreak: 85 },
  { uni: "University of Queensland (UQ)", students: 290, avgScore: 81, activeStreak: 80 },
  { uni: "RMIT University (Melbourne)", students: 180, avgScore: 79, activeStreak: 78 },
  { uni: "QUT (Brisbane)", students: 150, avgScore: 80, activeStreak: 82 },
];

export default function AdminDashboardPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12">
      {/* Educator Header Banner */}
      <div className="rounded-3xl border border-teal-500/30 bg-gradient-to-r from-surface via-[#0d1e19] to-surface p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
                Educator & Examiner Portal
              </span>
              <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded border border-amber-400/20">
                WriteXrayReports Admin CMS
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Educator Command Center
            </h1>
            <p className="mt-1 text-sm text-white/70">
              Manage radiographic cases, configure Gold Standard reports, set marking rubrics, and monitor cohort progress across Australian universities.
            </p>
          </div>

          <div className="flex gap-2">
            <Link
              href="/admin/cases/new"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-teal-300 transition-colors shadow"
            >
              <RocketIcon className="h-4 w-4" />
              Create New Case
            </Link>
          </div>
        </div>
      </div>

      {/* Educator Overview Stats */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-white/10 bg-surface/80 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs text-white/60">Total Active Students</p>
            <GraduationCapIcon className="h-5 w-5 text-teal-400" />
          </div>
          <p className="mt-2 text-3xl font-black text-white">1,420</p>
          <p className="mt-1 text-[11px] text-teal-400 font-semibold">+14% this month</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-surface/80 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs text-white/60">Total Reports Submitted</p>
            <FileTextIcon className="h-5 w-5 text-emerald-400" />
          </div>
          <p className="mt-2 text-3xl font-black text-white">12,850</p>
          <p className="mt-1 text-[11px] text-emerald-400 font-semibold">Over 40 cases</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-surface/80 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs text-white/60">Cohort Average Score</p>
            <ShieldCheckIcon className="h-5 w-5 text-purple-400" />
          </div>
          <p className="mt-2 text-3xl font-black text-white">82%</p>
          <p className="mt-1 text-[11px] text-purple-400 font-semibold">Exam Passing Range</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-surface/80 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs text-white/60">Published CMS Cases</p>
            <BrainIcon className="h-5 w-5 text-amber-400" />
          </div>
          <p className="mt-2 text-3xl font-black text-white">{demoCases.length}</p>
          <p className="mt-1 text-[11px] text-amber-400 font-semibold">Active in Library</p>
        </div>
      </div>

      {/* Cohort Performance by University */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <BarChartIcon className="h-5 w-5 text-teal-400" />
                Australian University Cohort Performance
              </h2>
              <p className="text-xs text-white/60">Aggregated reporting scores across partner institutions</p>
            </div>
            <span className="text-xs font-bold text-teal-300 bg-teal-500/10 px-2.5 py-1 rounded">
              AU Cohorts
            </span>
          </div>

          <div className="space-y-3">
            {uniCohortStats.map((u) => (
              <div key={u.uni} className="p-3.5 rounded-2xl bg-background/80 border border-white/10 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-white">{u.uni}</h4>
                  <p className="text-[11px] text-white/50">{u.students} enrolled students</p>
                </div>
                <div className="text-right">
                  <span className="font-extrabold text-emerald-400 text-sm block">{u.avgScore}% Avg</span>
                  <span className="text-[10px] text-teal-300">{u.activeStreak}% active engagement</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick CMS Actions */}
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl flex flex-col justify-between space-y-6">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-2">
              <BrainIcon className="h-5 w-5 text-teal-400" />
              Content Management CMS
            </h2>
            <p className="text-xs text-white/70 leading-relaxed mb-4">
              Add new DICOM cases, update Gold Standard reports, and configure accepted terminology for students.
            </p>

            <div className="space-y-3">
              <Link
                href="/admin/cases"
                className="flex items-center justify-between p-3.5 rounded-2xl border border-white/10 bg-background/80 hover:border-teal-500/40 transition-colors text-xs"
              >
                <div>
                  <strong className="text-white block">Manage Case Library ({demoCases.length})</strong>
                  <span className="text-white/50 text-[11px]">View draft & published cases</span>
                </div>
                <span className="text-teal-300 font-bold">&rarr;</span>
              </Link>

              <Link
                href="/admin/cases/new"
                className="flex items-center justify-between p-3.5 rounded-2xl border border-white/10 bg-background/80 hover:border-teal-500/40 transition-colors text-xs"
              >
                <div>
                  <strong className="text-white block">Add New Radiographic Case</strong>
                  <span className="text-white/50 text-[11px]">Upload DICOM & Gold Standard</span>
                </div>
                <span className="text-teal-300 font-bold">&rarr;</span>
              </Link>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-xs space-y-2">
            <p className="font-bold text-teal-300">Educator Tip:</p>
            <p className="text-white/70 leading-relaxed text-[11px]">
              Aligning your marking criteria with national OSCE exam rubrics improves student pass rates by up to 28%.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
