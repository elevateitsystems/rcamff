"use client";

import { CheckIcon } from "@/app/components/icons";
import Link from "next/link";
import { useOptionalSessionUser } from "@/app/components/SessionProvider";
import { topUpIds } from "@/lib/plans";
import { formatAud, usePricing } from "@/lib/store/pricing";
import { PurchaseButton } from "@/app/components/ui/Purchase";
import { PricingPlanCards } from "../components/PricingPlans";

function buildComparison(pricing: ReturnType<typeof usePricing>): Array<[string, string, string, string, string]> {
  const { free, semester, annual } = pricing.plans;
  const elite = pricing.products["exam-elite"];
  const attempts = (count: number) => (count ? `${count} included` : "Top-ups only");
  return [
    ["Price (AUD)", "$0", `${formatAud(semester.priceAud)} / ${semester.period}`, `${formatAud(annual.priceAud)} / ${annual.period}`, `${formatAud(elite.priceAud)} one-time`],
    ["Case library", "Elbow + Knee", "Full library", "Full library", "Use with any pass"],
    ["Coach Mode", "2 complete cases", "Unlimited", "Unlimited", "—"],
    ["Examiner attempts", attempts(free.examinerAttempts), attempts(semester.examinerAttempts), attempts(annual.examinerAttempts), `${elite.tokens}, non-expiring`],
    ["Feedback & Gold Standard", "✓", "✓", "✓", "✓"],
    ["Progress & learning intelligence", "✓", "✓", "✓", "Exam readiness tracking"],
  ];
}

/* ---------- Icons ---------- */
const ClockIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const BrainIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
);

const BookIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const TargetIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const ShieldIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const RefreshIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

const LockIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const GraduationIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
  </svg>
);

const examEliteFeatures = [
  "Fifty complete Examiner Attempts",
  "Detailed clinical scenarios",
  "Timed reporting examinations",
  "AI-led OSCE / Viva questioning",
  "Voice dictation",
  "Verbal clinical reasoning practice",
  "Randomised examination cases",
  "Real examination conditions",
  "AI Examiner marking",
  "Examination-specific rubrics",
  "Gold Standard comparison",
  "Detailed examiner-style feedback",
  "Voice and communication analysis",
  "Exam Readiness Reports",
  "Track readiness across repeated attempts",
  "Non-expiring attempts",
  "Pay It Forward",
];

const trustItems = [
  {
    title: "Secure & Private",
    description: "Your information and educational progress are protected.",
    icon: <ShieldIcon className="h-5 w-5" />,
  },
  {
    title: "Your Progress Stays With You",
    description: "Your reporting and assessment history remains attached to your account.",
    icon: <RefreshIcon className="h-5 w-5" />,
  },
  {
    title: "Demo checkout",
    description: "Purchases in this preview are simulated — no card details are collected and nothing is charged.",
    icon: <LockIcon className="h-5 w-5" />,
  },
  {
    title: "Built for Students",
    description: "Designed around university reporting exams, OSCEs, placement and clinical confidence.",
    icon: <GraduationIcon className="h-5 w-5" />,
  },
];

export default function PricingPage() {
  const user = useOptionalSessionUser();
  const pricing = usePricing();
  const products = pricing.products;
  const comparison = buildComparison(pricing);
  const hrefFor = user ? (plan: string) => (plan === "free" ? "/cases?access=free" : `/checkout?plan=${plan}`) : undefined;
  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* ========== HEADER ========== */}
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.15]">
          Become exam-ready in radiographic reporting.
        </h1>
        <p className="mt-4 text-base text-white/65 leading-relaxed">
          Practise real cases, receive immediate personalised feedback and build the confidence to report independently.
        </p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400">
          <CheckIcon className="h-4 w-4" />
          Start with two complete cases free — Elbow and Knee. No payment card required.
        </p>
      </div>

      {/* ========== PLAN CARDS ========== */}
      <PricingPlanCards hrefFor={hrefFor} currentPlan={user?.plan} />

      {/* ========== EXAMINER TOP-UPS ========== */}
      <section className="mt-14 rounded-2xl border border-violet-500/30 bg-violet-950/20 p-6 sm:p-8" aria-labelledby="topups-title">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-violet-300">Examiner Top-Ups</p>
            <h2 id="topups-title" className="mt-2 text-2xl font-bold text-white">Need more exam practice?</h2>
            <p className="mt-2 max-w-xl text-sm text-white/60">Add Examiner attempts to any account. Each attempt is used only when you confirm the start of a timed Examiner session.</p>
          </div>
          <p className="text-xs text-white/45">Simulated purchase in this demo — no payment is processed.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {topUpIds.map((id) => (
            <div key={id} className="flex flex-col rounded-xl border border-white/10 bg-[#141a33] p-5">
              <p className="text-sm font-semibold text-white/70">{products[id].tokens} Examiner attempt{products[id].tokens > 1 ? "s" : ""}</p>
              <p className="mt-2 text-3xl font-bold text-white">{formatAud(products[id].priceAud)}</p>
              <p className="mt-1 text-xs text-white/50">{(products[id].priceAud / products[id].tokens).toFixed(2)} per attempt · non-expiring</p>
              <PurchaseButton productId={id} className="mt-5 inline-flex h-10 items-center justify-center rounded-xl border border-violet-400/50 px-4 text-xs font-bold text-violet-100 transition hover:bg-violet-500/20">{user ? "Buy top-up (demo)" : "Log in to buy"}</PurchaseButton>
            </div>
          ))}
        </div>
      </section>

      {/* ========== TRUST BAR ========== */}
      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {trustItems.map((item) => (
          <div key={item.title} className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-emerald-400/90">
              {item.icon}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-0.5 text-xs text-white/45 leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ========== EXAM ELITE™ SECTION ========== */}
      <section className="mt-20 relative overflow-hidden rounded-3xl border border-violet-500/30 bg-gradient-to-br from-[#1a0b2e] via-[#12081f] to-[#0d0618] p-8 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 text-violet-300">
              <ClockIcon className="h-8 w-8 text-violet-400" />
              <span className="text-sm font-bold tracking-wider uppercase">Exam Elite™</span>
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white leading-tight">
              Ready to take exam preparation seriously?
              <br />
              <span className="text-violet-300">Train until you know you&apos;re ready.</span>
            </h2>

            <p className="mt-4 text-sm text-white/60 leading-relaxed max-w-md">
              Exam Elite™ gives you {products["exam-elite"].tokens} complete Examiner Attempts for intensive reporting, OSCE and Viva preparation.
            </p>

            <p className="mt-3 text-sm font-medium text-white/80">
              No coaching. No hints.
              <br />
              Just the clinical scenario, the radiographs, the clock — and your clinical reasoning.
            </p>
          </div>

          {/* Right – Features + Price */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {examEliteFeatures.map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm text-white/75">
                  <CheckIcon className="h-4 w-4 shrink-0 text-violet-400 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pt-4 border-t border-white/10">
              <div>
                <p className="text-4xl font-bold text-white">{formatAud(products["exam-elite"].priceAud)}</p>
                <p className="text-sm text-white/50">one-time payment · {products["exam-elite"].tokens} non-expiring Examiner/OSCE attempts</p>
              </div>
              <div className="text-right">
                <PurchaseButton productId="exam-elite" className="inline-flex items-center justify-center rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-bold px-6 py-3 text-sm shadow-lg shadow-violet-500/30 transition-all">
                  {user ? "Get Exam Elite™ (demo)" : "Log in to get Exam Elite™"}
                </PurchaseButton>
                <p className="mt-2 text-[11px] text-white/40">
                  {products["exam-elite"].tokens} attempts. No expiry. Prepare at your pace.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== From knowing → performing ========== */}
      <section className="mt-16">
        <h3 className="text-center text-xl sm:text-2xl font-bold text-white">
          From learning it → to performing it.
        </h3>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Coach Mode */}
          <div className="rounded-2xl border border-teal-500/20 bg-teal-950/20 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400">
                <BrainIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-teal-400/80">Coach Mode</p>
                <p className="text-sm font-semibold text-white">Learn. Practise. Improve.</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-white/60 leading-relaxed">
              Build systematic reporting habits, strengthen your clinical reasoning and learn from immediate personalised feedback.
            </p>
          </div>

          {/* Examiner */}
          <div className="rounded-2xl border border-violet-500/20 bg-violet-950/20 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20 text-violet-400">
                <TargetIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-violet-400/80">Examiner</p>
                <p className="text-sm font-semibold text-white">Test yourself.</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-white/60 leading-relaxed">
              Remove the prompts and see how you perform independently under examination conditions.
            </p>
          </div>
        </div>

        {/* Journey steps */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-white/50">
          <span className="flex items-center gap-1.5 text-teal-400">
            <BookIcon className="h-4 w-4" /> Learn
          </span>
          <span className="text-white/20">→</span>
          <span className="flex items-center gap-1.5 text-teal-300">
            <BrainIcon className="h-4 w-4" /> Practise
          </span>
          <span className="text-white/20">→</span>
          <span className="flex items-center gap-1.5 text-violet-300">
            <TargetIcon className="h-4 w-4" /> Test
          </span>
          <span className="text-white/20">→</span>
          <span className="flex items-center gap-1.5 text-violet-400">
            <ClockIcon className="h-4 w-4" /> Perform
          </span>
        </div>
      </section>

      {/* ========== PLAN COMPARISON ========== */}
      <section className="mt-16" aria-labelledby="compare-title">
        <h3 id="compare-title" className="text-center text-xl sm:text-2xl font-bold text-white">Compare plans</h3>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-surface text-xs uppercase tracking-wider text-white/55"><tr><th className="px-4 py-3">Feature</th><th className="px-4 py-3">Free Access</th><th className="px-4 py-3 text-teal-300">Semester Pass</th><th className="px-4 py-3 text-amber-300">Professional Annual</th><th className="px-4 py-3 text-violet-300">Exam Elite™</th></tr></thead>
            <tbody className="divide-y divide-white/10">{comparison.map(([feature, ...cells]) => <tr key={feature}><th scope="row" className="px-4 py-3 font-semibold text-white/80">{feature}</th>{cells.map((cell, index) => <td key={index} className="px-4 py-3 text-white/65">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      {/* ========== Final CTA ========== */}
      <section className="mt-16 text-center">
        <h3 className="text-2xl sm:text-3xl font-bold text-white">
          Stop wondering if you&apos;re ready.
          <br />
          <span className="text-teal-300">Start building the reporting confidence to know you are.</span>
        </h3>
        <Link
          href={user ? "/cases?access=free" : "/signup"}
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold px-8 py-3.5 text-sm shadow-lg shadow-teal-500/25 transition-all"
        >
          Start Free Practice
        </Link>
        <p className="mt-3 text-sm text-white/40">
          No payment card. Elbow and Knee cases with the full feedback workflow.
        </p>
      </section>
    </main>
  );
}
