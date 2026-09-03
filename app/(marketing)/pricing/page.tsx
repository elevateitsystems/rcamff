import { CheckIcon, DollarCircleIcon, RocketIcon, ShieldCheckIcon } from "@/app/components/icons";
import Link from "next/link";

const plans = [
  {
    name: "Student Monthly",
    price: "$29 AUD",
    period: "per month",
    description: "Ideal for ongoing skill development throughout your radiography degree.",
    popular: false,
    cta: "Start Free Demo Practice",
    features: [
      "Access to 40+ Radiographic Cases",
      "Unlimited Coach Mode AI Feedback",
      "Gold Standard Side-by-Side Comparison",
      "Interactive DICOM Image Viewer",
      "Basic Competency Progress Analytics",
    ],
  },
  {
    name: "OSCE Exam Pass",
    price: "$69 AUD",
    period: "per semester (4 months)",
    description: "The complete exam prep package designed to guarantee OSCE readiness.",
    popular: true,
    cta: "Get Semester Exam Pass",
    features: [
      "Everything in Student Monthly",
      "Unlimited OSCE Timed Examiner Mode",
      "Full Accepted Terminology Dictionary",
      "Predefined Marking Rubrics Breakdown",
      "University Exam Preparation Tools",
      "Downloadable Evaluation Summary PDFs",
      "Priority Educator Support",
    ],
  },
  {
    name: "University & Institution",
    price: "Custom",
    period: "per student seat",
    description: "Designed for universities, faculties, and educator-led cohort management.",
    popular: false,
    cta: "Contact Institutional Team",
    features: [
      "Full Cohort Progress Dashboard",
      "Custom Case Creator & Rubric Builder",
      "University Marking Standards Alignment",
      "LMS / Canvas Integration Support",
      "Dedicated Academic Account Manager",
    ],
  },
];

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-300">
          Initial Launch: Australia 🇦🇺 &bull; AUD Prices
        </div>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Simple, Transparent Pricing
        </h1>
        <p className="mt-3 text-base text-white/70">
          Invest in your clinical reporting confidence. All plans include full DICOM viewer tools and instant Gold Standard report comparisons.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-all shadow-xl ${
              p.popular
                ? "border-2 border-teal-400 bg-gradient-to-b from-surface via-[#101b18] to-surface scale-105 z-10"
                : "border border-white/10 bg-surface/80 hover:border-white/20"
            }`}
          >
            {p.popular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[10px] font-extrabold uppercase tracking-wider text-slate-950 bg-teal-400 px-3 py-1 rounded-full shadow">
                MOST POPULAR FOR OSCE EXAMS
              </span>
            )}

            <div>
              <h2 className="text-xl font-bold text-white">{p.name}</h2>
              <p className="mt-2 text-xs text-white/60 min-h-[36px]">{p.description}</p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">{p.price}</span>
                <span className="text-xs text-white/50">{p.period}</span>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-3">
                  Included Features:
                </p>
                <ul className="space-y-3 text-xs text-white/80">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckIcon className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/signup"
                className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold transition-all shadow ${
                  p.popular
                    ? "bg-teal-400 text-slate-950 hover:bg-teal-300 shadow-teal-500/20"
                    : "bg-surface-hover text-white border border-white/10 hover:bg-white/10"
                }`}
              >
                <RocketIcon className="h-4 w-4" />
                {p.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Feature Matrix Table */}
      <div className="mt-20 bg-surface/90 rounded-3xl border border-white/10 p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold text-white text-center">
          Plan Comparison Matrix
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-left text-xs text-white">
            <thead>
              <tr className="border-b border-white/10 text-white/50 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Feature</th>
                <th className="py-3 px-4">Monthly</th>
                <th className="py-3 px-4 text-teal-300">OSCE Pass</th>
                <th className="py-3 px-4">Institutional</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr>
                <td className="py-3 px-4 font-bold">Interactive DICOM Viewer</td>
                <td className="py-3 px-4">✓</td>
                <td className="py-3 px-4 text-teal-300 font-bold">✓</td>
                <td className="py-3 px-4">✓</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold">Gold Standard Side-by-Side</td>
                <td className="py-3 px-4">✓</td>
                <td className="py-3 px-4 text-teal-300 font-bold">✓</td>
                <td className="py-3 px-4">✓</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold">Timed OSCE Examiner Mode</td>
                <td className="py-3 px-4 text-white/40">Limited</td>
                <td className="py-3 px-4 text-teal-300 font-bold">Unlimited</td>
                <td className="py-3 px-4">✓</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold">University Rubric Scoring</td>
                <td className="py-3 px-4 text-white/40">Basic</td>
                <td className="py-3 px-4 text-teal-300 font-bold">Full Rubric</td>
                <td className="py-3 px-4">Custom Rubrics</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
