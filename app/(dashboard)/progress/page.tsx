import { PhasePage, PageCard } from "@/app/components/PhasePage";
import { demoStudentProfile } from "@/lib/demo-data";

export default function ProgressPage() {
  const profile = demoStudentProfile;
  const scoreHistory = [68, 72, 70, 76, 74, 81, 84];
  const competencies = [
    ["Anatomy", profile.competencyRadar.anatomy],
    ["Pathology", profile.competencyRadar.pathology],
    ["Terminology", profile.competencyRadar.terminology],
    ["Report structure", profile.competencyRadar.structure],
    ["Secondary findings", profile.competencyRadar.secondaryFindings],
  ] as const;
  return (
    <PhasePage eyebrow="Improve" title="Your reporting progress" description="Every submitted report updates your learning history, strengths and areas for targeted practice." userQuestion="Am I becoming a better reporter?" primaryAction={{ label: "Practise recommended case", href: "/cases" }} width="wide">
      <div className="grid gap-4 sm:grid-cols-3">
        <PageCard title={`${profile.casesCompleted} reports`} description="Completed reporting cases." />
        <PageCard title={`${profile.averageScore}% average`} description="Your overall report score." />
        <PageCard title={`${profile.streakDays}-day streak`} description="Your current practice consistency." />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-white/10 bg-surface/80 p-6">
          <h2 className="text-base font-bold text-white">Improvement over time</h2>
          <p className="mt-1 text-xs text-emerald-300">↑ 16 points across your last seven reports</p>
          <div className="mt-6 flex h-36 items-end gap-3 border-b border-white/10 pb-1">
            {scoreHistory.map((score, index) => (
              <div key={`${score}-${index}`} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-[10px] font-bold text-white/55">{score}%</span>
                <div className="w-full rounded-t bg-gradient-to-t from-teal-600 to-teal-300" style={{ height: `${score}%` }} />
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-white/10 bg-surface/80 p-6">
          <h2 className="text-base font-bold text-white">Competency breakdown</h2>
          <div className="mt-5 space-y-4">
            {competencies.map(([label, score]) => (
              <div key={label}>
                <div className="flex justify-between text-xs text-white/70"><span>{label}</span><strong className="text-white">{score}%</strong></div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-background"><div className="h-full rounded-full bg-teal-400" style={{ width: `${score}%` }} /></div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <PageCard title="Strength: Report structure" description="Your reports are organised, concise and consistently easy to follow." />
        <PageCard title="Priority: Secondary findings" description="Focus on incidental and secondary findings, then complete another case to measure improvement." />
      </div>
    </PhasePage>
  );
}
