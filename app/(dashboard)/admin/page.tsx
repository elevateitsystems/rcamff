import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  BarChartIcon,
  BrainIcon,
  CheckIcon,
  EyeIcon,
  FileTextIcon,
  GraduationCapIcon,
  PlusIcon,
  ShieldCheckIcon,
  TargetIcon,
} from "@/app/components/icons";
import { demoAdminProfile, demoCases } from "@/lib/demo-data";

const learningSkills = [
  { label: "Clinical Impression", score: 72, note: "Needs improvement", color: "bg-amber-400", action: "Practice More" },
  { label: "Alignment", score: 78, note: "Needs improvement", color: "bg-amber-400", action: "Practice More" },
  { label: "Soft Tissues", score: 81, note: "Good", color: "bg-emerald-400", action: "Practice Now" },
  { label: "Fracture Recognition", score: 88, note: "Strong", color: "bg-emerald-400", action: "Practice Now" },
];

const reportRows = [
  { id: "CX-2027", title: "Knee - AP & Lateral", region: "Knee", mode: "Examiner", score: 84, grade: "HD", date: "18 Aug 2026", image: "/assets/chest_xray1.png" },
  { id: "CX-2026", title: "Chest - PA", region: "Chest", mode: "Coach", score: 76, grade: "D", date: "17 Aug 2026", image: "/assets/chest_xray.png" },
  { id: "CX-2025", title: "Shoulder - AP", region: "Shoulder", mode: "Examiner", score: 68, grade: "C", date: "16 Aug 2026", image: "/assets/xray_black.png" },
  { id: "CX-2024", title: "Lumbar Spine - AP & Lateral", region: "Lumbar Spine", mode: "Coach", score: 82, grade: "HD", date: "15 Aug 2026", image: "/assets/xray_white.png" },
];

const quickStartImages = [
  "/assets/chest_xray.png",
  "/assets/chest_xray1.png",
  "/assets/chest_xray1.png",
  "/assets/chest_xray.png",
];

function PanelTitle({
  icon: Icon,
  title,
  subtitle,
  href,
  action,
}: {
  icon?: typeof BrainIcon;
  title: string;
  subtitle?: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h2 className="flex items-center gap-2 text-sm font-bold text-white">
          {Icon && <Icon className="h-4 w-4 text-brand-400" />}
          {title}
        </h2>
        {subtitle && <p className="mt-1 text-[10px] text-white/45">{subtitle}</p>}
      </div>
      {href && action && (
        <Link href={href} className="shrink-0 text-[10px] font-bold text-brand-400 transition hover:text-brand-300">
          {action} <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

function ScoreRing() {
  return (
    <div className="relative grid h-24 w-24 place-items-center rounded-full bg-[conic-gradient(var(--color-brand-400)_0_82%,#18262c_82%_100%)] p-[6px] shadow-[0_0_24px_rgba(20,184,166,0.12)]">
      <div className="grid h-full w-full place-items-center rounded-full bg-[#0b1114] text-center">
        <div>
          <p className="text-2xl font-black leading-none text-white">HD</p>
          <p className="mt-1 text-[10px] font-bold text-brand-400">82%</p>
        </div>
      </div>
    </div>
  );
}

function ProgressChart() {
  const points = [88, 66, 75, 53, 58, 32, 36];
  const labels = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Now"];

  return (
    <svg viewBox="0 0 360 116" role="img" aria-label="Report scores trending upward from March through August" className="mt-3 h-28 w-full overflow-visible">
      {[18, 43, 68, 93].map((y) => (
        <line key={y} x1="34" y1={y} x2="350" y2={y} stroke="rgba(255,255,255,.08)" strokeWidth="1" />
      ))}
      <path d="M38 88 L89 66 L140 75 L191 53 L242 58 L293 32 L344 36" fill="none" stroke="var(--color-brand-400)" strokeWidth="2" />
      <path d="M38 88 L89 66 L140 75 L191 53 L242 58 L293 32 L344 36 L344 96 L38 96 Z" fill="url(#progress-fill)" />
      <defs>
        <linearGradient id="progress-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-brand-400)" stopOpacity=".16" />
          <stop offset="1" stopColor="var(--color-brand-400)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[38, 89, 140, 191, 242, 293, 344].map((x, index) => (
        <g key={x}>
          <circle cx={x} cy={points[index]} r="3" fill="#0b1114" stroke="var(--color-brand-400)" strokeWidth="2" />
          <text x={x} y="112" fill="rgba(255,255,255,.38)" fontSize="8" textAnchor="middle">{labels[index]}</text>
        </g>
      ))}
    </svg>
  );
}

export function ReferenceDashboard({
  firstName,
  startReportHref,
}: {
  firstName: string;
  startReportHref: string;
}) {
  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
      <section className="relative isolate min-h-[240px] overflow-hidden rounded-b-lg border-x border-b border-white/[0.07] bg-background sm:min-h-[280px] lg:min-h-[310px]">
        <div className="absolute inset-0 -z-20">
          <Image
            src="/assets/students at study table.png"
            alt="Radiography student studying an elbow X-ray at her desk"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, calc(100vw - 272px)"
            // className="object-cover object-[58%_48%] sm:object-[55%_48%] lg:object-center"
              className="object-cover object-[58%_48%] sm:object-[55%_48%] lg:object-[58%_35%]"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background from-10% via-background/75 via-42% to-background/5" />
        <div className="flex min-h-[240px] items-center px-5 py-7 sm:min-h-[280px] sm:px-7 lg:min-h-[310px] lg:px-8">
          <div className="max-w-lg">
            <p className="text-2xl font-extrabold tracking-tight sm:text-3xl">Welcome back, {firstName}.</p>
            <p className="mt-2 text-xs text-white/65">Ready to continue building your reporting confidence?</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={startReportHref} className="inline-flex items-center gap-2 rounded-md bg-brand-500 px-4 py-2.5 text-xs font-extrabold text-[#061012] shadow-[0_8px_28px_rgba(20,184,166,.2)] transition hover:bg-brand-400">
                <FileTextIcon className="h-4 w-4" /> Start Report
              </Link>
              <Link href="/my-reports" className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-black/35 px-4 py-2.5 text-xs font-bold text-white backdrop-blur transition hover:border-brand-400/60 hover:bg-black/50">
                <EyeIcon className="h-4 w-4" /> Continue Previous Report
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>

      <div className="mx-auto w-full max-w-[1480px] space-y-4 px-3 py-4 sm:px-5 lg:px-6">
        <section className="grid gap-4 md:grid-cols-[0.9fr_1.55fr]">
          <article className="rounded-lg border border-white/[0.09] bg-[#0d1316] p-4 shadow-xl">
            <PanelTitle icon={BrainIcon} title="Today’s Clinical Focus" />
            <div className="mt-4 grid grid-cols-[104px_1fr] gap-4">
              <div className="relative h-36 overflow-hidden rounded-md border border-white/10 bg-black">
                <Image src="/assets/chest_xray1.png" alt="Elbow radiograph" fill sizes="104px" className="object-cover grayscale" />
              </div>
              <div className="flex min-w-0 flex-col">
                <h3 className="text-sm font-bold">Elbow AP View</h3>
                <p className="mt-2 text-[10px] leading-5 text-white/55">Continue improving joint alignment assessment and subtle fracture recognition.</p>
                <Link href="/cases" className="mt-auto inline-flex w-fit items-center gap-2 rounded border border-brand-400/50 px-3 py-2 text-[10px] font-bold text-brand-400 transition hover:bg-brand-400/10">
                  Continue Learning <ArrowRightIcon className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </article>

          <article className="rounded-lg border border-white/[0.09] bg-[#0d1316] p-4 shadow-xl">
            <PanelTitle icon={BarChartIcon} title="Your Progress" />
            <div className="mt-3 grid gap-4 sm:grid-cols-[130px_1fr]">
              <div className="flex flex-col items-center justify-center border-b border-white/[0.08] pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
                <p className="mb-3 self-start text-[9px] text-white/50">Overall Competency</p>
                <ScoreRing />
                <p className="mt-3 text-[9px] text-white/45">Top 18% of users</p>
              </div>
              <div>
                <ProgressChart />
                <div className="grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-3">
                  <div><p className="text-[9px] text-white/40">Reports Completed</p><p className="mt-1 text-base font-extrabold">47</p><p className="text-[8px] text-emerald-400">↑ 12 this month</p></div>
                  <div><p className="text-[9px] text-white/40">Current Streak</p><p className="mt-1 text-base font-extrabold">7</p><p className="text-[8px] text-white/45">days</p></div>
                  <div><p className="text-[9px] text-white/40">Current Level</p><p className="mt-1 text-base font-extrabold">Level 6</p><p className="text-[8px] text-white/45">Radiology Scholar</p></div>
                </div>
              </div>
            </div>
          </article>
        </section>

        <section className="rounded-lg border border-white/[0.09] bg-[#0d1316] p-4 shadow-xl">
          <PanelTitle title="Continue Learning" subtitle="Focus on the areas that will have the biggest impact on your improvement." />
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {learningSkills.map((skill, index) => {
              const SkillIcon = [FileTextIcon, TargetIcon, BrainIcon, ShieldCheckIcon][index];
              const isAmber = skill.color === "bg-amber-400";
              return (
                <article key={skill.label} className="rounded-md border border-white/[0.09] bg-[#090d0f] p-3">
                  <div className="flex items-center gap-2">
                    <span className="grid h-7 w-7 place-items-center rounded-full border border-brand-400/25 bg-brand-400/10 text-brand-400"><SkillIcon className="h-3.5 w-3.5" /></span>
                    <h3 className="text-[10px] font-semibold text-white/80">{skill.label}</h3>
                  </div>
                  <p className="mt-3 text-2xl font-extrabold leading-none">{skill.score}%</p>
                  <p className={`mt-1 text-[8px] ${isAmber ? "text-amber-400" : "text-emerald-400"}`}>{skill.note}</p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.08]"><div className={`h-full rounded-full ${skill.color}`} style={{ width: `${skill.score}%` }} /></div>
                  <Link href="/cases" className={`mt-3 flex items-center justify-center rounded border py-2 text-[9px] font-bold transition ${isAmber ? "border-amber-400/50 text-amber-400 hover:bg-amber-400/10" : "border-brand-400/50 text-brand-400 hover:bg-brand-400/10"}`}>
                    {skill.action} <ArrowRightIcon className="ml-2 h-3 w-3" />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        <section className="rounded-lg border border-white/[0.09] bg-[#0d1316] p-4 shadow-xl">
          <PanelTitle title="Quick Start" subtitle="Choose a region and start a new report." href="/new-report" action="New Report" />
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {demoCases.slice(0, 4).map((caseItem, index) => (
              <Link key={caseItem.id} href={`/cases/${caseItem.id}`} className="group overflow-hidden rounded-md border border-white/[0.08] bg-[#090d0f] transition hover:border-brand-400/40">
                <div className="relative h-28 overflow-hidden bg-black">
                  <Image src={quickStartImages[index]} alt="" fill sizes="(max-width: 640px) 50vw, 180px" className="object-cover grayscale transition duration-300 group-hover:scale-105" />
                </div>
                <div className="p-2.5">
                  <p className="truncate text-[10px] font-bold">{["Chest", "Cervical Spine", "Wrist", "Foot"][index]}</p>
                  <p className="mt-0.5 truncate text-[8px] text-white/40">{caseItem.viewsAvailable.slice(0, 2).join(" / ")}</p>
                </div>
              </Link>
            ))}
            <Link href="/cases" className="group flex min-h-36 flex-col items-center justify-center rounded-md border border-white/[0.08] bg-[#090d0f] text-center transition hover:border-brand-400/40">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/35 text-white/60 transition group-hover:border-brand-400 group-hover:text-brand-400"><PlusIcon className="h-5 w-5" /></span>
              <p className="mt-3 text-[10px] font-bold">All Examinations</p>
              <p className="mt-1 text-[8px] text-white/40">Browse all cases</p>
            </Link>
          </div>
        </section>

        <section className="overflow-hidden rounded-lg border border-white/[0.09] bg-[#0d1316] shadow-xl">
          <div className="p-5 [&_h2]:text-base"><PanelTitle title="Recent Reports" subtitle="Your most recent completed reports." href="/my-reports" action="View All Reports" /></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="border-y border-white/[0.07] bg-black/20 text-[8px] uppercase tracking-wider text-white/35">
                <tr><th className="px-5 py-3 font-semibold">Case</th><th className="px-3 py-3 font-semibold">Region</th><th className="px-3 py-3 font-semibold">Mode</th><th className="px-3 py-3 font-semibold">Score</th><th className="px-3 py-3 font-semibold">Grade</th><th className="px-3 py-3 font-semibold">Completed</th><th className="px-5 py-3"><span className="sr-only">Open</span></th></tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {reportRows.map((report) => (
                  <tr key={report.id} className="text-[11px] transition hover:bg-white/[0.025]">
                    <td className="px-5 py-3"><div className="flex items-center gap-3"><div className="relative h-12 w-12 shrink-0 overflow-hidden rounded bg-black"><Image src={report.image} alt="" fill sizes="48px" className="object-cover grayscale" /></div><div><p className="font-bold">{report.id}</p><p className="mt-0.5 text-[9px] text-white/40">{report.title}</p></div></div></td>
                    <td className="px-3 py-3 text-white/65">{report.region}</td>
                    <td className="px-3 py-3"><span className={`rounded border px-2 py-1 text-[9px] font-semibold ${report.mode === "Examiner" ? "border-brand-400/40 text-brand-400" : "border-violet-400/40 text-violet-400"}`}>{report.mode}</span></td>
                    <td className="px-3 py-3"><span className="inline-flex items-center gap-1.5"><span className="grid h-7 w-7 place-items-center rounded-full border border-brand-400/40 text-[9px] text-brand-400">{report.score}</span>{report.score}%</span></td>
                    <td className="px-3 py-3 font-bold">{report.grade}</td>
                    <td className="px-3 py-3 text-white/55">{report.date}</td>
                    <td className="px-5 py-3 text-right"><Link href="/my-reports" aria-label={`Open report ${report.id}`} className="text-brand-400 hover:text-brand-300"><ArrowRightIcon className="h-4 w-4" /></Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <footer className="mt-3 border-t border-white/[0.08] bg-[#080c0e]">
        <div className="mx-auto grid w-full max-w-[1480px] gap-5 px-5 py-6 sm:grid-cols-3 lg:px-6 lg:py-7">
          {[
            [ShieldCheckIcon, "Secure & Private", "Your data is encrypted and never shared."],
            [GraduationCapIcon, "Built for Students", "Designed to help you learn, improve and succeed."],
            [CheckIcon, "University Aligned", "Feedback aligned with university marking rubrics."],
          ].map(([Icon, title, copy]) => (
            <div key={title as string} className="flex items-center gap-4">
              <Icon className="h-8 w-8 shrink-0 text-brand-400" strokeWidth={1.7} />
              <div><p className="text-xs font-bold">{title as string}</p><p className="mt-1 text-[10px] leading-4 text-white/45">{copy as string}</p></div>
            </div>
          ))}
        </div>
      </footer>
    </main>
  );
}

export default function AdminDashboardPage() {
  const firstName = demoAdminProfile.name.replace("Dr. ", "").split(" ")[0];

  return <ReferenceDashboard firstName={firstName} startReportHref="/admin/cases/new" />;
}
