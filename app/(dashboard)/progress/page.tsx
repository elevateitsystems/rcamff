import Image from "next/image";
import Link from "next/link";
import {
  BarChartIcon,
  CheckIcon,
  ClockIcon,
  FileTextIcon,
  RocketIcon,
  TargetIcon,
  TrophyIcon,
} from "@/app/components/icons";

const performance = [
  { label: "Chest X-ray", score: 92, color: "bg-brand-400" },
  { label: "Cervical Spine", score: 88, color: "bg-brand-400" },
  { label: "Lumbar Spine", score: 76, color: "bg-brand-500" },
  { label: "Shoulder", score: 64, color: "bg-amber-400" },
  { label: "Knee", score: 58, color: "bg-amber-400" },
  { label: "Ankle", score: 42, color: "bg-red-500" },
];

const recentReports = [
  { title: "Chest – Case 12", note: "Shortness of breath", exam: "Chest X-ray", score: 92, date: "22 May 2025", image: "/assets/chest_xray.png" },
  { title: "Cervical – Case 7", note: "Neck pain", exam: "Cervical Spine", score: 88, date: "21 May 2025", image: "/assets/chest_xray1.png" },
  { title: "Lumbar – Case 3", note: "Lower back pain", exam: "Lumbar Spine", score: 76, date: "19 May 2025", image: "/assets/chest_xray1.png" },
  { title: "Chest – Case 11", note: "Persistent cough", exam: "Chest X-ray", score: 64, date: "18 May 2025", image: "/assets/chest_xray.png" },
  { title: "Knee – Case 5", note: "Knee injury", exam: "Knee", score: 58, date: "17 May 2025", image: "/assets/chest_xray1.png" },
];

function MetricCard({
  icon: Icon,
  label,
  value,
  suffix,
  detail,
}: {
  icon: typeof FileTextIcon;
  label: string;
  value: string;
  suffix?: string;
  detail: string;
}) {
  return (
    <article className="rounded-lg border border-white/[0.09] bg-[#0d1316] p-5 shadow-xl sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-brand-400/20 bg-brand-400/10 text-brand-400">
          <Icon className="h-5 w-5" />
        </span>
        <p className="text-xs font-medium text-white/70">{label}</p>
      </div>
      <p className="mt-5 text-3xl font-medium tracking-tight text-white sm:text-4xl">
        {value} {suffix && <span className="text-sm text-white/70">{suffix}</span>}
      </p>
      <p className="mt-3 text-xs text-white/55">{detail}</p>
    </article>
  );
}

function ScoreChart() {
  const points = [98, 113, 118, 91, 68, 82, 76, 86, 62, 48, 57, 36, 16];
  const xPositions = [55, 115, 175, 235, 295, 355, 415, 475, 535, 595, 655, 715, 775];

  return (
    <svg viewBox="0 0 820 150" role="img" aria-label="Scores improving from April 24 to May 22" className="h-44 w-full overflow-visible">
      {[18, 55, 92, 129].map((y, index) => (
        <g key={y}>
          <line x1="48" y1={y} x2="790" y2={y} stroke="rgba(255,255,255,.09)" />
          <text x="0" y={y + 4} fill="rgba(255,255,255,.48)" fontSize="10">{[100, 75, 50, 25][index]}%</text>
        </g>
      ))}
      <path d={xPositions.map((x, i) => `${i ? "L" : "M"}${x} ${points[i]}`).join(" ")} fill="none" stroke="var(--color-brand-400)" strokeWidth="2.5" />
      <path d={`${xPositions.map((x, i) => `${i ? "L" : "M"}${x} ${points[i]}`).join(" ")} L775 132 L55 132 Z`} fill="url(#score-area)" />
      <defs>
        <linearGradient id="score-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-brand-400)" stopOpacity=".2" />
          <stop offset="1" stopColor="var(--color-brand-400)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {xPositions.map((x, index) => <circle key={x} cx={x} cy={points[index]} r="4" fill="var(--color-brand-400)" stroke="#071013" strokeWidth="2" />)}
      {[
        [55, "Apr 24"], [175, "Apr 28"], [295, "May 2"], [415, "May 6"],
        [535, "May 10"], [655, "May 14"], [775, "May 22"],
      ].map(([x, label]) => <text key={label} x={x} y="148" textAnchor="middle" fill="rgba(255,255,255,.45)" fontSize="10">{label}</text>)}
    </svg>
  );
}

function ScoreRing({ score }: { score: number }) {
  const color = score >= 80 ? "border-emerald-400 text-emerald-400" : score >= 60 ? "border-amber-400 text-amber-400" : "border-orange-400 text-orange-400";
  return <span className={`grid h-10 w-10 place-items-center rounded-full border-2 text-[10px] font-bold ${color}`}>{score}%</span>;
}

export default function ProgressPage() {
  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto w-full max-w-[1480px] space-y-5 px-3 py-6 sm:px-5 lg:px-6 lg:pb-10 lg:pt-24">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Progress Dashboard</h1>
            <p className="mt-2 text-sm text-white/55">Track your progress, improve your skills, and become a confident reporter.</p>
          </div>
          <button type="button" className="flex w-fit items-center gap-2 rounded-lg border border-white/15 bg-[#0d1316] px-4 py-2.5 text-xs font-semibold text-white/80 transition hover:border-brand-400/40">
            <ClockIcon className="h-4 w-4" /> Last 30 Days <span aria-hidden="true">⌄</span>
          </button>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard icon={FileTextIcon} label="Reports Written" value="132" detail="↗ 18 vs last 30 days" />
          <MetricCard icon={BarChartIcon} label="Average Score" value="84%" detail="↗ 6% vs last 30 days" />
          <MetricCard icon={TargetIcon} label="Current Streak" value="18" suffix="days" detail="Best: 26 days" />
          <MetricCard icon={TrophyIcon} label="Ranking" value="Top 12%" detail="of all users" />
        </section>

        <section className="rounded-lg border border-white/[0.09] bg-[#0d1316] p-4 shadow-xl sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-bold">Score Over Time</h2>
            <button type="button" className="rounded-md border border-white/10 bg-black/20 px-3 py-2 text-[10px] text-white/65">Score (%)⌄</button>
          </div>
          <div className="mt-3 grid gap-5 lg:grid-cols-[1fr_180px] lg:items-center">
            <div className="min-w-0 overflow-x-auto"><div className="min-w-[650px]"><ScoreChart /></div></div>
            <aside className="rounded-lg border border-white/[0.09] bg-black/20 p-4">
              <p className="text-xs text-white/55">Latest Score</p>
              <p className="mt-3 text-3xl font-medium">92%</p>
              <p className="mt-2 text-xs text-white/45">May 22, 2025</p>
              <p className="mt-4 rounded bg-lime-500/10 px-2 py-1.5 text-[10px] text-lime-400">↗ Great improvement!</p>
            </aside>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <article className="rounded-lg border border-white/[0.09] bg-[#0d1316] p-5 shadow-xl">
            <div className="flex items-center justify-between"><h2 className="text-base font-bold">Performance by Examination</h2><Link href="/cases" className="text-xs font-semibold text-brand-400">View all</Link></div>
            <div className="mt-6 space-y-4">
              {performance.map((item) => (
                <div key={item.label} className="grid grid-cols-[120px_1fr_38px] items-center gap-3 text-xs">
                  <span className="text-white/75">{item.label}</span>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]"><div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.score}%` }} /></div>
                  <strong className="text-right">{item.score}%</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-lg border border-white/[0.09] bg-[#0d1316] p-5 shadow-xl">
            <h2 className="text-base font-bold">Score Distribution</h2>
            <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
              <div className="grid h-48 w-48 shrink-0 place-items-center rounded-full bg-[conic-gradient(#149da1_0_34%,#59a744_34%_62%,#f7bd22_62%_86%,#e26848_86%_96%,#c72e36_96%)]">
                <div className="grid h-28 w-28 place-items-center rounded-full bg-[#0d1316] text-center"><div><p className="text-2xl">132</p><p className="text-xs text-white/60">Reports</p></div></div>
              </div>
              <div className="space-y-3 text-xs">
                {[["90–100%", "34%", "bg-brand-500"], ["75–89%", "28%", "bg-green-500"], ["50–74%", "24%", "bg-amber-400"], ["25–49%", "10%", "bg-orange-500"], ["0–24%", "4%", "bg-red-600"]].map(([label, value, color]) => (
                  <div key={label} className="grid grid-cols-[10px_80px_35px] items-center gap-2"><span className={`h-2.5 w-2.5 rounded-full ${color}`} /><span className="text-white/60">{label}</span><strong>{value}</strong></div>
                ))}
              </div>
            </div>
          </article>
        </section>

        <section className="overflow-hidden rounded-lg border border-white/[0.09] bg-[#0d1316] shadow-xl">
          <div className="flex items-center justify-between p-5"><h2 className="text-base font-bold">Recent Reports</h2><Link href="/my-reports" className="text-xs font-semibold text-brand-400">View all reports</Link></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-xs">
              <thead className="border-y border-white/[0.07] bg-black/15 text-[10px] uppercase tracking-wider text-white/45"><tr><th className="px-5 py-3">Case</th><th className="px-4 py-3">Examination</th><th className="px-4 py-3">Score</th><th className="px-4 py-3">Date</th><th className="px-5 py-3">Action</th></tr></thead>
              <tbody className="divide-y divide-white/[0.06]">
                {recentReports.map((report) => (
                  <tr key={report.title} className="transition hover:bg-white/[0.025]">
                    <td className="px-5 py-3"><div className="flex items-center gap-3"><div className="relative h-11 w-11 overflow-hidden rounded bg-black"><Image src={report.image} alt="" fill sizes="44px" className="object-cover grayscale" /></div><div><p className="font-semibold">{report.title}</p><p className="mt-1 text-[10px] text-white/45">{report.note}</p></div></div></td>
                    <td className="px-4 py-3 text-white/60">{report.exam}</td><td className="px-4 py-3"><ScoreRing score={report.score} /></td><td className="px-4 py-3 text-white/60">{report.date}</td><td className="px-5 py-3"><Link href="/my-reports" className="font-semibold text-brand-400">Review</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href="/my-reports" className="block border-t border-white/[0.07] py-3 text-center text-xs font-semibold text-brand-400">View all reports →</Link>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <article className="rounded-lg border border-white/[0.09] bg-[#0d1316] p-5 shadow-xl"><h2 className="flex items-center gap-2 text-base font-bold"><CheckIcon className="h-5 w-5 text-brand-400" /> Strengths</h2><ul className="mt-5 space-y-3 text-xs text-white/65">{["Excellent report structure", "Strong use of professional terminology", "Clinical impressions are well supported", "Good identification of key findings"].map((item) => <li key={item} className="flex gap-2"><CheckIcon className="h-4 w-4 shrink-0 text-brand-400" />{item}</li>)}</ul></article>
          <article className="rounded-lg border border-white/[0.09] bg-[#0d1316] p-5 shadow-xl"><h2 className="flex items-center gap-2 text-base font-bold"><TargetIcon className="h-5 w-5 text-orange-500" /> Areas to Improve</h2><ul className="mt-5 space-y-3 text-xs text-white/65">{["Soft tissue descriptions", "Alignment assessment", "Important negatives", "Quantification of findings"].map((item) => <li key={item} className="flex gap-2"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange-500" />{item}</li>)}</ul></article>
          <article className="rounded-lg border border-white/[0.09] bg-[#0d1316] p-5 shadow-xl"><h2 className="flex items-center gap-2 text-base font-bold"><RocketIcon className="h-5 w-5 text-orange-400" /> Current Streak</h2><p className="mt-5 text-3xl">18 <span className="text-sm text-white/65">days</span></p><p className="mt-2 text-sm text-white/70">Keep it up! 🔥</p><div className="mt-6 grid grid-cols-7 gap-2 text-center text-[9px] text-white/50">{["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <div key={`${day}-${index}`}><span>{day}</span><span className={`mx-auto mt-2 grid h-5 w-5 place-items-center rounded-full ${index < 6 ? "bg-green-500 text-white" : "bg-white/10 text-white/30"}`}>{index < 6 ? "✓" : ""}</span></div>)}</div></article>
        </section>
      </div>
    </main>
  );
}
