import { BrainIcon, CheckIcon, GraduationCapIcon, RocketIcon, ShieldCheckIcon } from "@/app/components/icons";
import Link from "next/link";

const expansionRoadmap = [
  { country: "Australia 🇦🇺", status: "Active Initial Launch", highlight: true },
  { country: "New Zealand 🇳🇿", status: "Planned Phase 2", highlight: false },
  { country: "United Kingdom 🇬🇧", status: "Planned Phase 3", highlight: false },
  { country: "Canada 🇨🇦", status: "Planned Phase 4", highlight: false },
  { country: "United States 🇺🇸", status: "Planned Phase 5", highlight: false },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3.5 py-1 rounded-full border border-teal-500/20">
          Our Educational Philosophy
        </span>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Closing the Clinical Reporting Gap
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/70">
          We built WriteXrayReports because radiography and medical imaging students deserve more than passive lectures — they need deliberate, repeated reporting practice with immediate expert feedback.
        </p>
      </div>

      {/* Philosophy Callout */}
      <div className="mt-12 rounded-3xl border border-teal-500/30 bg-gradient-to-r from-surface via-[#0f1b17] to-surface p-8 shadow-2xl text-center">
        <span className="text-xs font-extrabold uppercase tracking-widest text-teal-400">
          THE WRITE XRAY REPORTS CORE PROMISE
        </span>
        <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
          &ldquo;The student writes the report. WriteXrayReports teaches them how to make the next one better.&rdquo;
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-white/70 max-w-2xl mx-auto leading-relaxed">
          WriteXrayReports is explicitly NOT an AI report generator for clinical practice. It is an AI educational coach and examiner designed to train student minds, refine radiographic terminology, and build independent reporting mastery.
        </p>
      </div>

      {/* Problem & Solution Grid */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-3xl border border-white/10 bg-surface/80 p-6 sm:p-8 space-y-4">
          <span className="text-xs font-extrabold uppercase text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded border border-amber-400/20">
            THE PROBLEM IN RADIOGRAPHY EDUCATION
          </span>
          <h3 className="text-xl font-bold text-white">The Clinical Practice Bottleneck</h3>
          <p className="text-xs text-white/70 leading-relaxed">
            Radiography, Chiropractic, and Podiatry students learn anatomy, pathology, and image acquisition thoroughly. However, they frequently face:
          </p>
          <ul className="space-y-2 text-xs text-white/70">
            <li className="flex items-center gap-2">
              <span className="text-amber-400 font-bold">•</span>
              Limited opportunities to draft full structured reports before OSCE exams.
            </li>
            <li className="flex items-center gap-2">
              <span className="text-amber-400 font-bold">•</span>
              Delayed or non-specific feedback from overburdened clinical tutors.
            </li>
            <li className="flex items-center gap-2">
              <span className="text-amber-400 font-bold">•</span>
              Uncertainty about why specific subtle findings were missed.
            </li>
          </ul>
        </div>

        <div className="rounded-3xl border border-teal-500/30 bg-surface/80 p-6 sm:p-8 space-y-4">
          <span className="text-xs font-extrabold uppercase text-teal-300 bg-teal-500/10 px-2.5 py-1 rounded border border-teal-500/20">
            THE WRITEXRAYREPORTS SOLUTION
          </span>
          <h3 className="text-xl font-bold text-white">Deliberate Practice + AI Coaching</h3>
          <p className="text-xs text-white/70 leading-relaxed">
            WriteXrayReports solves this through an interactive 5-step learning loop (Learn → Practise → Feedback → Improve → Repeat):
          </p>
          <ul className="space-y-2 text-xs text-white/70">
            <li className="flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-teal-400 shrink-0" />
              Immediate comparison with expert Gold Standard reports.
            </li>
            <li className="flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-teal-400 shrink-0" />
              &ldquo;Why Missed Findings Matter&rdquo; clinical impact explanations.
            </li>
            <li className="flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-teal-400 shrink-0" />
              Accepted radiographic terminology dictionary recommendations.
            </li>
          </ul>
        </div>
      </div>

      {/* Global Launch Roadmap */}
      <div className="mt-16 bg-surface/90 rounded-3xl border border-white/10 p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold text-white text-center">
          Geographic Launch & Expansion Roadmap
        </h2>
        <p className="mt-1 text-xs text-white/60 text-center max-w-xl mx-auto">
          We are launching first in Australia, aligned with Australian university curricula (USYD, Monash, UQ, QUT, RMIT, UniSA), with planned international expansions.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {expansionRoadmap.map((item) => (
            <div
              key={item.country}
              className={`p-4 rounded-2xl border text-center transition-all ${
                item.highlight
                  ? "border-teal-400 bg-teal-500/10 text-white shadow-lg"
                  : "border-white/10 bg-background/50 text-white/50"
              }`}
            >
              <h4 className="text-lg font-bold">{item.country}</h4>
              <p className={`text-[10px] font-semibold mt-1 ${item.highlight ? "text-teal-300" : "text-white/40"}`}>
                {item.status}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 text-center">
        <Link
          href="/cases"
          className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-6 py-3 text-xs font-bold text-slate-950 hover:bg-teal-300 transition-colors shadow-lg shadow-teal-500/20"
        >
          <RocketIcon className="h-4 w-4" />
          Explore Radiographic Cases
        </Link>
      </div>
    </main>
  );
}
