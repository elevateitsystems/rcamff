import { CheckIcon, RocketIcon } from "@/app/components/icons";
import Link from "next/link";
import Image from "next/image";

const AABCS_STEPS = [
  { letter: "A", label: "Adequacy", question: "Is the examination technically adequate?" },
  { letter: "A", label: "Alignment", question: "Are the anatomical relationships maintained?" },
  { letter: "B", label: "Bone", question: "What do the osseous structures show?" },
  { letter: "C", label: "Cartilage", question: "What do the joint spaces and cartilaginous structures show?" },
  { letter: "S", label: "Soft Tissue", question: "What do the surrounding soft tissues show?" },
];

const FEEDBACK_ITEMS = [
  "What you identified correctly",
  "What you missed",
  "Where your description could be stronger",
  "How your terminology could improve",
  "Whether your Clinical Impression captured the important findings",
  "Where marks were gained or lost",
  "What to focus on next",
];

const PATTERN_ITEMS = [
  "Reporting history",
  "Scores and progress",
  "Stronger areas",
  "Recurring weaknesses",
  "Performance across body regions",
  "Areas that need more practice",
];

const COMPARISON_ROWS: [string, string, string][] = [
  ["Purpose", "Build your reporting skill", "Test your exam readiness"],
  ["Reporting Structure", "Guided AABCS framework", "Independent report"],
  ["AI Coaching", "Available", "Disabled"],
  ["Time Pressure", "Self-paced", "Strict 10-minute timer"],
  ["Clinical Scenario", "Standard case history", "Detailed exam-style scenario"],
  ["Viva / OSCE Questions", "—", "AI-led"],
  ["Voice Responses", "—", "Included"],
  ["Feedback", "Detailed educational feedback", "Examiner-style assessment"],
  ["Usage", "Unlimited during paid access", "Uses 1 Examiner Attempt"],
];

const LEARNING_LOOP = [
  "Review the case",
  "Write the report",
  "Get immediate feedback",
  "Understand what you missed",
  "Compare with the Gold Standard",
  "Practise again",
  "Test yourself in Examiner",
];

const EXTRA_ATTEMPTS = [
  { qty: "1", price: "$29" },
  { qty: "3", price: "$79" },
  { qty: "5", price: "$119" },
];

export default function HowItWorksPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3.5 py-1 rounded-full border border-teal-500/20">
          How WriteXrayReports Works
        </span>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Stop guessing whether your reports are good enough.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/70">
          Practise. Get feedback. Fix the gaps. Test yourself. WriteXrayReports turns radiographic
          reporting from something you read about into something you actually practise.
        </p>
        <p className="mt-3 text-sm text-white/60">
          Work through real radiographic cases, write the report yourself and receive immediate,
          personalised feedback showing you what you got right, what you missed and what to
          improve next &mdash; so when exam day arrives, you&apos;ve already practised doing it.
        </p>
        <div className="mt-8 flex flex-col items-center gap-2">
          <Link
            href="/workspace/chest-case-01"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-teal-300 transition-colors shadow-lg shadow-teal-500/20"
          >
            <RocketIcon className="h-4 w-4" />
            Start 2 Reports Free
          </Link>
          <span className="text-xs text-white/50">
            1 Elbow + 1 Knee &middot; Full feedback &middot; No credit card required
          </span>
        </div>
      </div>

      {/* Step cards */}
      <div className="mt-14 flex flex-col gap-12">
        {/* Step 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 bg-surface/80 rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-extrabold text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded border border-teal-500/20">
              STEP 1: REVIEW THE CASE
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Start with what you&apos;d actually have in front of you
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Each case gives you the clinical context and radiographic images you need to begin
              interpreting. Review the clinical history, examine the radiographs, consider the
              clinical question &mdash; then decide what you see. No answer is handed to you. The
              thinking starts with you.
            </p>
            <ul className="grid grid-cols-2 gap-2.5 text-xs text-white/80 pt-2">
              <li className="flex items-center gap-2 bg-background/50 p-2 rounded-lg border border-white/5">
                <CheckIcon className="h-4 w-4 text-teal-400" />
                Clinical history
              </li>
              <li className="flex items-center gap-2 bg-background/50 p-2 rounded-lg border border-white/5">
                <CheckIcon className="h-4 w-4 text-teal-400" />
                High-quality radiographic images
              </li>
              <li className="flex items-center gap-2 bg-background/50 p-2 rounded-lg border border-white/5">
                <CheckIcon className="h-4 w-4 text-teal-400" />
                Multiple views where appropriate
              </li>
              <li className="flex items-center gap-2 bg-background/50 p-2 rounded-lg border border-white/5">
                <CheckIcon className="h-4 w-4 text-teal-400" />
                Zoom & image viewing controls
              </li>
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl">
              <Image
                src="/assets/chest_xray.png"
                alt="Interactive DICOM Viewer Preview"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-slate-900/90 border border-white/10 px-3 py-2 rounded-xl text-xs text-white">
                <span className="font-semibold text-teal-300">Tool Active: Bone Contrast Windowing</span>
                <span className="text-[10px] text-white/50">100% Zoom</span>
              </div>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 bg-surface/80 rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl">
          <div className="lg:col-span-6 lg:order-2 space-y-4">
            <span className="text-xs font-extrabold text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded border border-teal-500/20">
              STEP 2: WRITE THE REPORT
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Learn a system you can repeat when the pressure is on
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              In Coach Mode, you build your report using the AABCS framework. Instead of staring
              at a blank report box wondering where to begin, you develop a repeatable reporting
              process &mdash; one that practises until it becomes how you think.
            </p>
          </div>
          <div className="lg:col-span-6 lg:order-1">
            <div className="rounded-2xl border border-white/10 bg-background/90 p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <span className="text-xs font-bold text-white uppercase tracking-wider">AABCS Framework</span>
                <span className="text-[10px] text-teal-300 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                  Coach Mode
                </span>
              </div>
              <div className="space-y-2">
                {AABCS_STEPS.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-start gap-3 p-2.5 rounded-lg bg-surface border border-white/10"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-teal-500/15 text-xs font-extrabold text-teal-300 border border-teal-500/20">
                      {s.letter}
                    </span>
                    <div className="text-xs">
                      <span className="font-bold text-white">{s.label}</span>
                      <span className="text-white/60"> &mdash; {s.question}</span>
                    </div>
                  </div>
                ))}
                <div className="flex items-start gap-3 p-2.5 rounded-lg bg-teal-500/10 border border-teal-500/20">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-teal-400 text-[10px] font-extrabold text-slate-950">
                    CI
                  </span>
                  <div className="text-xs">
                    <span className="font-bold text-white">Clinical Impression</span>
                    <span className="text-white/60"> &mdash; What is the most clinically important conclusion?</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 bg-surface/80 rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-extrabold text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded border border-teal-500/20">
              STEP 3: IMMEDIATE PERSONALISED FEEDBACK
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Don&apos;t wait days to find out what you missed
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Submit your report and receive feedback while the case is still fresh in your mind.
              WriteXrayReports evaluates your work against the case&apos;s expert Gold Standard and
              assessment criteria.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-white/80 pt-2">
              {FEEDBACK_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 bg-background/50 p-2.5 rounded-lg border border-white/5"
                >
                  <CheckIcon className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/10 bg-background/90 p-6 shadow-2xl space-y-4">
              <div className="text-xs text-white/40 line-through">&ldquo;Wrong.&rdquo;</div>
              <p className="text-sm sm:text-base text-white leading-relaxed">
                &ldquo;Here&apos;s what you missed, why it matters and how to improve it next
                time.&rdquo;
              </p>
              <div className="pt-2 border-t border-white/10 text-[11px] text-teal-300 font-semibold">
                That&apos;s the difference personalised feedback makes.
              </div>
            </div>
          </div>
        </div>

        {/* Step 4 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 bg-surface/80 rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl">
          <div className="lg:col-span-6 lg:order-2 space-y-4">
            <span className="text-xs font-extrabold text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded border border-teal-500/20">
              STEP 4: COMPARE WITH THE GOLD STANDARD
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              See what a strong report actually looks like
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              After submitting, compare your report with the Gold Standard for the case &mdash; how
              an expert structures findings, describes abnormalities, uses professional
              terminology and forms the Clinical Impression. You don&apos;t need to copy it. You
              need to understand why it works.
            </p>
          </div>
          <div className="lg:col-span-6 lg:order-1">
            <div className="rounded-2xl border border-teal-500/30 bg-surface p-5 shadow-2xl">
              <div className="flex justify-between items-center pb-3 border-b border-white/10 mb-3">
                <span className="text-xs font-bold text-white">Gold Standard Side-by-Side View</span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
                  Match Score: 86%
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-[11px]">
                <div className="p-2.5 rounded bg-background border border-white/10">
                  <p className="font-bold text-white mb-1">Your Submission:</p>
                  <p className="text-white/60">Blurs right heart border. Dark shadow right mid zone.</p>
                </div>
                <div className="p-2.5 rounded bg-teal-500/10 border border-teal-500/30">
                  <p className="font-bold text-teal-300 mb-1">Gold Standard:</p>
                  <p className="text-white/80">Positive silhouette sign. Focal RML consolidation.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 5 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 bg-surface/80 rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-extrabold text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded border border-teal-500/20">
              STEP 5: FIND YOUR PATTERNS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              One mistake is a mistake. A repeated mistake is something you can fix.
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              WriteXrayReports tracks your reporting performance over time so you can stop relying
              on gut feeling to decide whether you&apos;re improving &mdash; and know exactly what
              to work on next.
            </p>
            <ul className="grid grid-cols-2 gap-2.5 text-xs text-white/80 pt-2">
              {PATTERN_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 bg-background/50 p-2 rounded-lg border border-white/5"
                >
                  <CheckIcon className="h-4 w-4 text-teal-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/10 bg-background/90 p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <span className="text-xs font-bold text-white uppercase tracking-wider">Performance Dashboard</span>
                <span className="text-[10px] text-teal-300 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                  12 cases reported
                </span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface border border-white/10">
                  <span className="text-white/80">Chest</span>
                  <span className="font-bold text-emerald-400">Strong &middot; 91%</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface border border-white/10">
                  <span className="text-white/80">Musculoskeletal</span>
                  <span className="font-bold text-amber-400">Needs work &middot; 68%</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface border border-white/10">
                  <span className="text-white/80">Abdomen</span>
                  <span className="font-bold text-teal-300">Improving &middot; 79%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 6 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 bg-surface/80 rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl">
          <div className="lg:col-span-12 space-y-4">
            <span className="text-xs font-extrabold text-purple-300 bg-purple-500/10 px-2.5 py-1 rounded border border-purple-500/20">
              STEP 6: REMOVE THE SAFETY NET
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              When you&apos;re ready, test whether you can do it independently
            </h2>
            <p className="text-sm text-white/70 leading-relaxed max-w-3xl">
              Coach Mode is where you build the skill. Examiner is where you test the skill. In an
              Examiner Attempt the coaching disappears: you&apos;re given a detailed clinical
              scenario and radiographic examination, the timer starts, and you complete the report
              independently before moving into AI-led Viva/OSCE-style questions. No coaching. No
              hints. Just you, the case and the clock. Afterwards, you receive detailed
              examiner-style feedback showing where you performed well and where you&apos;re still
              losing marks.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-background/60 border border-white/10">
                <strong className="text-purple-300 text-xs">Semester Pass</strong>
                <p className="text-xs text-white/70 mt-1">3 Examiner Attempts included</p>
              </div>
              <div className="p-3 rounded-xl bg-background/60 border border-white/10">
                <strong className="text-purple-300 text-xs">Professional Annual</strong>
                <p className="text-xs text-white/70 mt-1">5 Examiner Attempts included</p>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold text-white/60 mb-2">Need more attempts?</p>
              <div className="flex flex-wrap gap-2.5">
                {EXTRA_ATTEMPTS.map((a) => (
                  <span
                    key={a.qty}
                    className="text-xs font-bold text-white bg-purple-500/10 border border-purple-500/20 px-3 py-1.5 rounded-lg"
                  >
                    {a.qty} for {a.price}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mode Comparison Table */}
      <div className="mt-16 bg-surface/90 rounded-3xl border border-white/10 p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold text-white text-center">
          Coach Mode vs. Examiner
        </h2>
        <p className="text-xs sm:text-sm text-white/60 text-center mt-1">
          Learn with support. Then see what happens without it.
        </p>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-left text-xs text-white">
            <thead>
              <tr className="border-b border-white/10 text-white/50 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Feature</th>
                <th className="py-3 px-4 text-teal-300 bg-teal-500/10 rounded-t-xl">🎓 Coach Mode (Formative)</th>
                <th className="py-3 px-4 text-purple-300 bg-purple-500/10 rounded-t-xl">⚡ Examiner Mode (OSCE Timed)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {COMPARISON_ROWS.map(([feature, coach, examiner]) => (
                <tr key={feature}>
                  <td className="py-3 px-4 font-bold">{feature}</td>
                  <td className="py-3 px-4 text-white/80 bg-teal-500/5">{coach}</td>
                  <td className="py-3 px-4 text-white/80 bg-purple-500/5">{examiner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* The Learning Loop */}
      <div className="mt-16 text-center">
        <h2 className="text-2xl font-extrabold text-white">The Learning Loop</h2>
        <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-2xl mx-auto">
          The more you practise, the less unfamiliar reporting becomes. Learn &rarr; Practise
          &rarr; Feedback &rarr; Improve &rarr; Perform.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {LEARNING_LOOP.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <span className="text-xs font-semibold text-white bg-background/60 border border-white/10 px-3.5 py-2 rounded-full">
                {step}
              </span>
              {i < LEARNING_LOOP.length - 1 && (
                <span className="text-teal-400/60 text-sm">&rarr;</span>
              )}
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-white/60">
          That&apos;s how reporting confidence is built. Not by reading another chapter. By
          reporting another case.
        </p>
      </div>

      {/* Bottom CTA */}
      <div className="mt-14 text-center max-w-2xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
          Your next report can be better than your last one.
        </h2>
        <p className="mt-3 text-sm text-white/70">
          You don&apos;t need another resource telling you what radiographic reporting is. You
          need somewhere to practise doing it. Start with two complete cases and experience the
          full reporting and feedback process yourself.
        </p>
        <div className="mt-6 flex flex-col items-center gap-2">
          <Link
            href="/workspace/chest-case-01"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-teal-300 transition-colors shadow-lg shadow-teal-500/20"
          >
            <RocketIcon className="h-4 w-4" />
            Start 2 Reports Free
          </Link>
          <span className="text-xs text-white/50">
            1 Elbow + 1 Knee &middot; Full feedback &middot; No credit card required
          </span>
        </div>
        <p className="mt-6 text-sm font-semibold text-white/80">
          Become exam-ready in radiographic reporting.
        </p>
      </div>
    </main>
  );
}
