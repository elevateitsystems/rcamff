import { BarChartIcon, BrainIcon, FileTextIcon, GraduationCapIcon, RocketIcon, ShieldCheckIcon } from "@/app/components/icons";

const features = [
  {
    title: "Student-Written Reports",
    description: "You interpret the radiograph and draft the complete report yourself. Build real muscle memory and reporting autonomy.",
    icon: FileTextIcon,
    badge: "Core Feature",
  },
  {
    title: "AI Coach & Examiner Modes",
    description: "Switch between Coach Mode (guided hints & terminology tips) and Examiner Mode (timed OSCE environment with strict rubrics).",
    icon: BrainIcon,
    badge: "Dual Modes",
  },
  {
    title: "Gold Standard Comparison",
    description: "Compare your submitted findings side-by-side with reports authored by expert radiologists and university educators.",
    icon: ShieldCheckIcon,
    badge: "Side-by-Side",
  },
  {
    title: "Accepted Terminology Engine",
    description: "Learn precise, university-approved radiographic vocabulary. Replace colloquial descriptions with professional clinical language.",
    icon: GraduationCapIcon,
    badge: "Vocab Coach",
  },
  {
    title: "Why Missed Findings Matter",
    description: "We don't just tell you what you missed — we explain the clinical impact and downstream medical implications of every error.",
    icon: RocketIcon,
    badge: "Clinical Depth",
  },
  {
    title: "Competency Progress Tracking",
    description: "Track your competency breakdown across Anatomy, Pathology, Terminology, Structure, and OSCE readiness over time.",
    icon: BarChartIcon,
    badge: "Analytics",
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="scroll-mt-24 py-16 border-t border-white/10">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
          Engineered For Clinical Excellence
        </span>
        <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Everything You Need to Master Radiographic Reporting
        </h2>
        <p className="mt-3 text-base text-white/60">
          Designed specifically for Radiography, Chiropractic, and Podiatry students striving for top marks in university exams and clinical rotations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.title}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-surface/80 p-6 hover:border-teal-500/40 transition-all hover:-translate-y-1 shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-300 group-hover:bg-teal-500 group-hover:text-slate-950 transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                    {f.badge}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white group-hover:text-teal-300 transition-colors">
                  {f.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/60">
                  {f.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
