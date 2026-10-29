import Link from "next/link";
import { CheckIcon } from "@/app/components/icons";
import type { PlanId } from "@/lib/plans";
import { usePricing } from "@/lib/store/pricing";

/* Shared by the Pricing page and the home page so both render identical tier cards:
   Free (blue), Semester Pass (teal) and Professional Annual (yellow). */
const plans = [
  {
    id: "free",
    badge: null,
    name: "FREE",
    subtitle: "Try WriteXrayReports",
    description: "Experience the reporting and feedback process before you commit.",
    price: "$0",
    period: "two complete cases",
    note: "No payment card required",
    features: [
      "Elbow case (WXR-ELB-001)",
      "Knee case (WXR-KNE-002)",
      "Full Coach Mode reporting workflow",
      "Structured feedback & marking breakdown",
      "Gold Standard comparison",
      "Free Reporting Toolkit, Glossary & Knowledge Base",
    ],
    cta: "Start Reporting Free",
    ctaNote: "No credit card required",
    href: "/signup",
    style: "free",
  },
  {
    id: "semester",
    badge: "⭐ SEMESTER FAVOURITE",
    name: "SEMESTER PASS",
    subtitle: "Your semester reporting companion",
    description:
      "Build your reporting confidence throughout the semester, placement and exam preparation.",
    price: "AUD $99",
    period: "/ 120 days",
    note: "One-time payment",
    features: [
      "Unlimited Coach Mode",
      "Full radiographic case library",
      "Basic + Series cases",
      "3 Examiner attempts included",
      "Full educational feedback",
      "Gold Standard comparison",
      "Rubric breakdown",
      "Progress Dashboard",
      "Learning Intelligence + Weakness Tracking",
      "Reporting Toolkit",
      "Full Glossary",
      "Full Knowledge Base",
      "Complete report history",
    ],
    cta: "Choose Semester Pass",
    ctaNote: "120 days to learn, practise and build confidence.",
    href: "/signup?plan=semester",
    style: "semester",
  },
  {
    id: "annual",
    badge: "BEST LONG-TERM VALUE",
    name: "PROFESSIONAL ANNUAL",
    subtitle: "Keep building all year",
    description:
      "For students who want consistent reporting practice across their academic year.",
    price: "AUD $149",
    period: "/ year",
    note: "One-time payment",
    features: [
      "Unlimited Coach Mode for 365 days",
      "Full radiographic case library",
      "Basic + Series cases",
      "5 Examiner attempts included",
      "Full educational feedback",
      "Gold Standard comparison",
      "Rubric breakdown",
      "Progress Dashboard",
      "Learning Intelligence + Weakness Tracking",
      "Reporting Toolkit",
      "Full Glossary",
      "Full Knowledge Base",
      "Complete report history",
      "Access to new standard cases and resources",
    ],
    cta: "Choose Annual",
    ctaNote: "One year of reporting practice and progress.",
    href: "/signup?plan=annual",
    style: "annual",
  },
];


export function PricingPlanCards({ className = "mt-12", hrefFor, currentPlan }: { className?: string; hrefFor?: (plan: PlanId) => string; currentPlan?: PlanId }) {
  const pricing = usePricing();
  return (
      <div className={`${className} grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3`}>
        {plans.map((base) => {
          const live = pricing.plans[base.id as PlanId];
          const plan = {
            ...base,
            name: live.name.toUpperCase(),
            price: live.priceAud === 0 ? "$0" : live.price,
            period: live.durationDays === null ? base.period : `/ ${live.period}`,
            description: live.summary,
            features: live.features,
          };
          const isFree = plan.style === "free";
          const isSemester = plan.style === "semester";
          const isAnnual = plan.style === "annual";

          return (
            <article
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border p-6 transition-all hover:-translate-y-1 ${
                isFree
                  ? "border-cyan-500/40 bg-[#0c1a1f]"
                  : isSemester
                  ? "border-teal-400/50 bg-[#0a1f1c]"
                  : "border-amber-400/50 bg-[#1a160c]"
              }`}
            >
              {plan.badge && (
                <div
                  className={`absolute z-10 -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    isSemester
                      ? "bg-brand-500 text-slate-950"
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
                  <span className="text-[2.1rem] font-bold text-white leading-none">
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
                  href={hrefFor ? hrefFor(plan.id as PlanId) : plan.href}
                  className={`flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
                    isFree
                      ? "bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 hover:bg-cyan-500/30"
                      : isSemester
                      ? "bg-teal-400 text-slate-950 hover:bg-teal-300 shadow-md shadow-teal-500/25"
                      : "bg-amber-400 text-slate-950 hover:bg-amber-300 shadow-md shadow-amber-500/25"
                  }`}
                >
                  {currentPlan === plan.id ? "Current plan" : plan.cta}
                </Link>
                <p className="mt-2 text-center text-[11px] text-white/40">{plan.ctaNote}</p>
              </div>
            </article>
          );
        })}
      </div>
  );
}
