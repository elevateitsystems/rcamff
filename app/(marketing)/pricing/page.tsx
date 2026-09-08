import { CheckIcon } from "@/app/components/icons";
import Link from "next/link";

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

/* ---------- Data ---------- */
const plans = [
  {
    id: "free",
    badge: null,
    name: "FREE",
    subtitle: "Try WriteXrayReports",
    description: "Experience the reporting and feedback process before you subscribe.",
    price: "$0",
    period: "2 complete reports",
    note: null,
    features: [
      "1 Elbow reporting case",
      "1 Knee reporting case",
      "AI Examiner assessment",
      "Personalised feedback",
      "Rubric breakdown",
      "Gold Standard comparison",
      "Progress saved to your account",
    ],
    cta: "Start Reporting Free",
    ctaNote: "No credit card required",
    href: "/signup",
    style: "free",
  },
  {
    id: "semester",
    badge: "STUDENT FAVOURITE",
    name: "SEMESTER PASS",
    subtitle: "Your semester reporting companion",
    description:
      "Build your reporting confidence throughout the semester, placement and exam preparation.",
    price: "$59",
    period: "/ 120 days",
    note: "One-time payment",
    features: [
      "Unlimited reports",
      "Coach + Examiner Mode",
      "Series Mode",
      "Full AI feedback",
      "Gold Standard comparison",
      "Rubric breakdown",
      "Progress dashboard",
      "Learning Intelligence",
      "Full Glossary",
      "Unlimited report history",
      "XP + Achievements",
      "Community Leaderboard",
    ],
    cta: "Choose Semester Pass",
    ctaNote: "120 days of complete Premium access",
    href: "/signup?plan=semester",
    style: "semester",
  },
  {
    id: "monthly",
    badge: null,
    name: "PREMIUM MONTHLY",
    subtitle: "Flexible Premium access",
    description:
      "Everything you need to practise, improve and prepare — without a long-term commitment.",
    price: "$19",
    period: "/ month",
    note: null,
    features: [
      "Unlimited reports",
      "Coach + Examiner Mode",
      "Series Mode",
      "Full AI feedback",
      "Gold Standard comparison",
      "Rubric breakdown",
      "Progress dashboard",
      "Learning Intelligence",
      "Full Glossary",
      "Unlimited report history",
      "XP + Achievements",
      "Community Leaderboard",
    ],
    cta: "Choose Monthly",
    ctaNote: "Cancel anytime",
    href: "/signup?plan=monthly",
    style: "monthly",
  },
  {
    id: "annual",
    badge: "BEST VALUE ★",
    name: "PROFESSIONAL ANNUAL",
    subtitle: "Best value for serious students",
    description:
      "Build your reporting skills throughout the year and arrive at exams and placement ready to report with confidence.",
    price: "$149",
    period: "/ year",
    note: "or 4 × $37.25 with Afterpay",
    features: [
      "Everything in Premium",
      "Unlimited reports for 365 days",
      "Coach + Examiner Mode",
      "Series Mode",
      "Full AI Mentor + feedback",
      "Gold Standard comparison",
      "Learning Intelligence",
      "Full Progress Dashboard",
      "Early access to new case libraries",
      "Priority AI processing (future)",
      "Exclusive educational content (future)",
      "Annual subscriber badge",
    ],
    cta: "Choose Annual",
    ctaNote: "Equivalent to just $12.42/month",
    href: "/signup?plan=annual",
    style: "annual",
  },
];

const examEliteFeatures = [
  "Timed reporting examinations",
  "Realistic OSCE simulations",
  "Viva-style examinations",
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
  "Lifetime access",
  "Pay-It-Forward Licence Transfer",
];

const trustItems = [
  {
    title: "Secure & Private",
    description: "Your information and educational progress are protected.",
    icon: <ShieldIcon className="h-5 w-5" />,
  },
  {
    title: "Cancel Anytime",
    description: "Cancel Monthly or Annual renewal whenever you choose.",
    icon: <RefreshIcon className="h-5 w-5" />,
  },
  {
    title: "Secure Payments",
    description: "Payments processed securely through Stripe.",
    icon: <LockIcon className="h-5 w-5" />,
  },
  {
    title: "Built for Students",
    description: "Designed around reporting exams, placement and clinical confidence.",
    icon: <GraduationIcon className="h-5 w-5" />,
  },
];

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* ========== HEADER ========== */}
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white leading-[1.15]">
          Become exam-ready in radiographic reporting.
        </h1>
        <p className="mt-4 text-base text-white/65 leading-relaxed">
          Practise real cases. Get instant feedback. Build the confidence to report independently.
        </p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400">
          <CheckIcon className="h-4 w-4" />
          Start with 2 complete reports free. No credit card required.
        </p>
      </div>

      {/* ========== PLAN CARDS ========== */}
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => {
          const isFree = plan.style === "free";
          const isSemester = plan.style === "semester";
          const isMonthly = plan.style === "monthly";
          const isAnnual = plan.style === "annual";

          return (
            <article
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border p-6 transition-all hover:-translate-y-1 ${
                isFree
                  ? "border-cyan-500/40 bg-[#0c1a1f]"
                  : isSemester
                  ? "border-teal-400/50 bg-[#0a1f1c]"
                  : isMonthly
                  ? "border-violet-500/40 bg-[#15101f]"
                  : "border-amber-400/50 bg-[#1a160c]"
              }`}
            >
              {plan.badge && (
                <div
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                    isSemester
                      ? "bg-teal-400 text-slate-950"
                      : "bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950"
                  }`}
                >
                  {plan.badge}
                </div>
              )}

              <div className="mt-1">
                <p
                  className={`text-[11px] font-bold uppercase tracking-wider ${
                    isFree
                      ? "text-cyan-400/80"
                      : isSemester
                      ? "text-teal-400/80"
                      : isMonthly
                      ? "text-violet-400/80"
                      : "text-amber-400/80"
                  }`}
                >
                  {plan.name}
                </p>
                <h2 className="mt-1 text-[15px] font-bold text-white leading-snug">
                  {plan.subtitle}
                </h2>
                <p className="mt-1.5 text-xs text-white/50 leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="mt-5">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[2.5rem] font-extrabold text-white leading-none">
                    {plan.price}
                  </span>
                  <span className="text-sm text-white/50">{plan.period}</span>
                </div>
                {plan.note && (
                  <p className={`mt-1 text-xs font-medium ${isAnnual ? "text-amber-400" : "text-white/50"}`}>
                    {plan.note}
                  </p>
                )}
              </div>

              <ul className="mt-6 flex-1 space-y-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-[12px] text-white/70">
                    <CheckIcon className="h-3.5 w-3.5 shrink-0 text-emerald-400 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Link
                  href={plan.href}
                  className={`flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
                    isFree
                      ? "bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 hover:bg-cyan-500/30"
                      : isSemester
                      ? "bg-teal-400 text-slate-950 hover:bg-teal-300 shadow-md shadow-teal-500/25"
                      : isMonthly
                      ? "bg-violet-500 text-white hover:bg-violet-400 shadow-md shadow-violet-500/25"
                      : "bg-amber-400 text-slate-950 hover:bg-amber-300 shadow-md shadow-amber-500/25"
                  }`}
                >
                  {plan.cta}
                </Link>
                <p className="mt-2 text-center text-[11px] text-white/40">{plan.ctaNote}</p>
              </div>
            </article>
          );
        })}
      </div>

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

            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Think you can report it?
              <br />
              <span className="text-violet-300">Now prove you can do it under pressure.</span>
            </h2>

            <p className="mt-4 text-sm text-white/60 leading-relaxed max-w-md">
              Exam Elite™ is the advanced examination simulation system for students preparing for reporting exams, OSCEs and Vivas.
            </p>

            <p className="mt-3 text-sm font-medium text-white/80">
              No coaching. No hints. No safety net.
              <br />
              Just you, the case and the clock.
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
                <p className="text-4xl font-extrabold text-white">$499</p>
                <p className="text-sm text-white/50">one-time payment</p>
                <p className="text-xs text-violet-300/80 mt-0.5">or 4 × $124.75 with Afterpay</p>
              </div>
              <div className="text-right">
                <Link
                  href="/exam-elite"
                  className="inline-flex items-center justify-center rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-bold px-6 py-3 text-sm shadow-lg shadow-violet-500/30 transition-all"
                >
                  Get Exam Elite™
                </Link>
                <p className="mt-2 text-[11px] text-white/40">
                  One payment. Prepare for every exam.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== From knowing → performing ========== */}
      <section className="mt-16">
        <h3 className="text-center text-xl sm:text-2xl font-bold text-white">
          From knowing it → to performing it.
        </h3>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Premium */}
          <div className="rounded-2xl border border-teal-500/20 bg-teal-950/20 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400">
                <BrainIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-teal-400/80">Premium Membership</p>
                <p className="text-sm font-semibold text-white">Learn. Practise. Improve.</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-white/60 leading-relaxed">
              Build systematic reporting habits, strengthen clinical reasoning and learn from immediate personalised feedback.
            </p>
          </div>

          {/* Exam Elite */}
          <div className="rounded-2xl border border-violet-500/20 bg-violet-950/20 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20 text-violet-400">
                <TargetIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-violet-400/80">Exam Elite™</p>
                <p className="text-sm font-semibold text-white">Practise. Perform. Prove you’re ready.</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-white/60 leading-relaxed">
              Train against the clock, practise verbal responses and discover how you perform when the prompts disappear.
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
            <TargetIcon className="h-4 w-4" /> Improve
          </span>
          <span className="text-white/20">→</span>
          <span className="flex items-center gap-1.5 text-violet-400">
            <ClockIcon className="h-4 w-4" /> Perform
          </span>
        </div>
      </section>

      {/* ========== Final CTA ========== */}
      <section className="mt-16 text-center">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
          Stop wondering if you’re ready.
          <br />
          <span className="text-teal-300">Start building the reporting confidence to know you are.</span>
        </h3>
        <Link
          href="/signup"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold px-8 py-3.5 text-sm shadow-lg shadow-teal-500/25 transition-all"
        >
          Start Your 2 Free Reports
        </Link>
        <p className="mt-3 text-sm text-white/40">
          No credit card. No time limit. Just start reporting.
        </p>
      </section>
    </main>
  );
}