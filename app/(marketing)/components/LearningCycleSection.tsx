import { ArrowRightIcon, BrainIcon, CheckIcon, FileTextIcon, GraduationCapIcon, RefreshCwIcon, RocketIcon, ShieldCheckIcon } from "@/app/components/icons";

const steps = [
  {
    step: "01",
    title: "Learn",
    subtitle: "Supplied Radiographic Cases",
    description: "Access curated radiographic cases with complete clinical histories, patient demographics, and high-resolution multi-view X-rays.",
    icon: GraduationCapIcon,
    accent: "from-blue-500 to-teal-500",
  },
  {
    step: "02",
    title: "Practise",
    subtitle: "Student Writes Report",
    description: "You interpret the case and write your own complete structured report (Clinical Details, Technique, Findings, Impression).",
    icon: FileTextIcon,
    accent: "from-teal-500 to-emerald-500",
  },
  {
    step: "03",
    title: "Feedback",
    subtitle: "Coach & Examiner Assessment",
    description: "Receive instant AI assessment against expert Gold Standard reports, accepted terminology, and predefined marking criteria.",
    icon: BrainIcon,
    accent: "from-emerald-500 to-amber-500",
  },
  {
    step: "04",
    title: "Improve",
    subtitle: "Understand Missed Findings",
    description: "Discover what you did well, what you missed, why missed findings matter clinically, and how to improve your wording.",
    icon: RocketIcon,
    accent: "from-amber-500 to-purple-500",
  },
  {
    step: "05",
    title: "Repeat",
    subtitle: "Build Competence & Confidence",
    description: "Repeat cases in timed OSCE Examiner Mode to build clinical readiness, speed, and independent reporting mastery.",
    icon: RefreshCwIcon,
    accent: "from-purple-500 to-teal-400",
  },
];

export function LearningCycleSection() {
  return (
    <section className="py-16 border-t border-white/10">
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-extrabold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
          The 5-Step Learning Cycle
        </span>
        <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          How WriteXrayReports Builds Exam Readiness
        </h2>
        <p className="mt-3 text-base text-white/60">
          Students need hands-on practice, not AI-generated summaries. Our platform guides you through repeated, deliberate reporting practice with instant expert feedback.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={s.step}
              className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-surface/80 p-5 hover:border-teal-500/40 transition-all hover:-translate-y-1 shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-black px-2 py-0.5 rounded bg-gradient-to-r ${s.accent} text-slate-950`}>
                    STEP {s.step}
                  </span>
                  <div className="p-2 rounded-xl bg-white/5 text-teal-300">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">{s.title}</h3>
                <p className="text-xs font-semibold text-teal-400 mt-0.5">{s.subtitle}</p>
                <p className="mt-3 text-xs leading-relaxed text-white/60">{s.description}</p>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 p-1 rounded-full bg-surface border border-white/20 text-teal-400 shadow">
                  <ArrowRightIcon className="h-3 w-3" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Core Slogan Banner */}
      <div className="mt-12 rounded-2xl border border-teal-500/30 bg-gradient-to-r from-teal-950/40 via-surface to-teal-950/40 p-6 sm:p-8 text-center shadow-xl">
        <h3 className="text-lg sm:text-2xl font-bold text-white">
          &ldquo;The student writes the report. WriteXrayReports teaches them how to make the next one better.&rdquo;
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-teal-300/80 max-w-2xl mx-auto">
          We focus on building true clinical competence, correct radiographic terminology, and anatomical precision — guaranteeing exam confidence for OSCEs and university assessments.
        </p>
      </div>
    </section>
  );
}
