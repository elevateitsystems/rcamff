import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  CreditCard,
  FileText,
  Headphones,
  Infinity as InfinityIcon,
  LockKeyhole,
  ReceiptText,
  ShieldCheck,
  Target,
  Trophy,
} from "lucide-react";

const currentPlanFeatures = [
  "Unlimited Coach Mode",
  "Full radiographic case library",
  "Full AI feedback and rubric breakdown",
  "Gold Standard comparisons",
  "Progress Dashboard and weakness tracking",
  "Full Toolkit, Glossary and Knowledge Base",
];

const planOptions = [
  {
    name: "Free",
    eyebrow: "Try the workflow",
    price: "$0",
    period: "2 complete reports",
    description: "A simple way to experience reporting, feedback and Gold Standard comparison.",
    features: ["1 elbow and 1 knee case", "AI feedback", "Progress saved"],
    action: "View free access",
    href: "/pricing",
    current: false,
  },
  {
    name: "Semester Pass",
    eyebrow: "Current access",
    price: "$99",
    period: "120 days",
    description: "Complete access for semester study, placement and exam preparation.",
    features: ["Unlimited Coach Mode", "3 Examiner Attempts", "All learning resources"],
    action: "Current plan",
    href: "/account/subscription",
    current: true,
  },
  {
    name: "Professional Annual",
    eyebrow: "Best long-term value",
    price: "$149",
    period: "one year",
    description: "Maintain reporting practice and progress across the full academic year.",
    features: ["365 days of access", "5 Examiner Attempts", "New standard resources"],
    action: "Compare annual access",
    href: "/pricing",
    current: false,
  },
];

export default function SubscriptionManagementPage() {
  return (
    <main className="mx-auto w-full max-w-[1480px] px-3 py-4 sm:px-5 sm:py-6 lg:px-6">
      <header className="relative overflow-hidden rounded-xl border border-white/[0.09] bg-surface/55 p-5 shadow-xl sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-400/10 px-3 py-1 text-[9px] font-black uppercase tracking-[0.15em] text-brand-300">
              <CircleDollarSign className="h-3.5 w-3.5" />
              Membership & billing
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Subscription</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/55">
              Review your access, usage, payment history and available plans.
            </p>
          </div>
          <Link
            href="/pricing"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-brand-400 px-5 py-2.5 text-xs font-black text-background transition hover:bg-brand-300"
          >
            Compare plans
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <section className="relative mt-4 overflow-hidden rounded-xl border border-brand-400/25 bg-brand-400/[0.07] shadow-xl">
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="relative grid lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="p-5 sm:p-7 lg:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-brand-400 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-background">Active</span>
              <span className="text-[9px] font-black uppercase tracking-[0.15em] text-brand-300">Your current plan</span>
            </div>
            <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Semester Pass</h2>
                <p className="mt-2 max-w-2xl text-xs leading-5 text-white/55">
                  Complete access for reporting practice throughout your semester, placement and exam preparation.
                </p>
              </div>
              <div className="shrink-0 sm:text-right">
                <p className="text-3xl font-black text-white">$99</p>
                <p className="mt-0.5 text-[10px] font-semibold text-white/40">One-time payment · 120 days</p>
              </div>
            </div>

            <div className="mt-6 grid gap-x-6 gap-y-3 border-t border-brand-400/15 pt-5 sm:grid-cols-2">
              {currentPlanFeatures.map((feature) => (
                <div key={feature} className="flex items-start gap-2 text-[10px] leading-4 text-white/60">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-300" />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-brand-400/15 bg-background/30 p-5 lg:border-l lg:border-t-0 lg:p-7">
            <p className="text-[9px] font-black uppercase tracking-[0.15em] text-brand-300">Access period</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg border border-brand-400/20 bg-brand-400/10 text-brand-300">
                <CalendarDays className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] text-white/40">Available until</p>
                <p className="mt-0.5 text-sm font-extrabold text-white">15 November 2026</p>
              </div>
            </div>
            <div className="mt-5">
              <div className="flex items-center justify-between text-[9px] font-semibold text-white/40">
                <span>56 days used</span>
                <span>64 days remaining</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[47%] rounded-full bg-brand-400" />
              </div>
            </div>
            <div className="mt-5 rounded-lg border border-white/[0.08] bg-surface/50 p-3">
              <div className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <p className="text-[10px] leading-4 text-white/50">
                  This is a one-time pass. You will not be charged automatically when access ends.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Subscription usage" className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { icon: FileText, value: "18", label: "Reports completed", note: "Unlimited in Coach Mode" },
          { icon: Target, value: "2 of 3", label: "Examiner attempts", note: "1 attempt remaining" },
          { icon: InfinityIcon, value: "Unlimited", label: "Coach Mode", note: "All standard cases" },
          { icon: Trophy, value: "84%", label: "Average score", note: "Across completed reports" },
        ].map(({ icon: Icon, value, label, note }) => (
          <article key={label} className="rounded-xl border border-white/[0.09] bg-surface/55 p-4 shadow-lg">
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-brand-400/20 bg-brand-400/10 text-brand-300">
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-xl font-black text-white">{value}</span>
            </div>
            <p className="mt-4 text-[10px] font-bold text-white/65">{label}</p>
            <p className="mt-1 text-[9px] text-white/35">{note}</p>
          </article>
        ))}
      </section>

      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section className="rounded-xl border border-white/[0.09] bg-surface/55 shadow-lg">
          <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="flex items-center gap-2 text-base font-extrabold text-white">
                <ReceiptText className="h-4 w-4 text-brand-300" />
                Billing history
              </h2>
              <p className="mt-1 text-[10px] text-white/40">Payments and receipts associated with this account.</p>
            </div>
            <Link href="/support" className="text-[10px] font-bold text-brand-300 transition hover:text-brand-400">Request a receipt</Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left">
              <thead className="border-b border-white/[0.07] bg-background/25 text-[9px] font-bold uppercase tracking-wider text-white/35">
                <tr>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Description</th>
                  <th className="px-5 py-3">Payment</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-[10px] text-white/55">
                <tr>
                  <td className="whitespace-nowrap px-5 py-4">18 July 2026</td>
                  <td className="px-5 py-4"><span className="font-bold text-white">Semester Pass</span><span className="mt-0.5 block text-[9px] text-white/35">120-day access</span></td>
                  <td className="px-5 py-4">Visa ending 4242</td>
                  <td className="px-5 py-4 font-bold text-white">$99.00 AUD</td>
                  <td className="px-5 py-4 text-right"><span className="rounded-full bg-emerald-500/10 px-2 py-1 font-bold text-emerald-400">Paid</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <aside className="space-y-3">
          <section className="rounded-xl border border-white/[0.09] bg-surface/55 p-5 shadow-lg">
            <h2 className="flex items-center gap-2 text-sm font-extrabold text-white">
              <CreditCard className="h-4 w-4 text-brand-300" />
              Payment details
            </h2>
            <div className="mt-4 rounded-lg border border-white/[0.08] bg-background/40 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-white/35">Payment method</p>
                  <p className="mt-1 text-xs font-bold text-white">Visa ···· 4242</p>
                </div>
                <span className="grid h-9 w-12 place-items-center rounded border border-white/10 bg-white/[0.04] text-[9px] font-black text-white/60">VISA</span>
              </div>
            </div>
            <div className="mt-3 flex items-start gap-2 text-[9px] leading-4 text-white/35">
              <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-300" />
              Payment information is securely handled by our payment provider.
            </div>
          </section>

          <section className="rounded-xl border border-brand-400/20 bg-brand-400/[0.07] p-5">
            <Headphones className="h-5 w-5 text-brand-300" />
            <h2 className="mt-3 text-sm font-extrabold text-white">Billing support</h2>
            <p className="mt-2 text-[10px] leading-4 text-white/45">Need help with a payment, receipt or access date?</p>
            <Link href="/support" className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold text-brand-300">
              Contact support <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>
        </aside>
      </div>

      <section className="mt-6">
        <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.15em] text-brand-300">Access options</p>
            <h2 className="mt-1 text-xl font-extrabold text-white">Choose what fits your study plan</h2>
          </div>
          <Link href="/pricing" className="inline-flex items-center gap-1 text-[10px] font-bold text-brand-300">Full plan details <ChevronRight className="h-3.5 w-3.5" /></Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {planOptions.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-xl border p-5 shadow-lg sm:p-6 ${
                plan.current
                  ? "border-brand-400/40 bg-brand-400/[0.08]"
                  : "border-white/[0.09] bg-surface/55"
              }`}
            >
              {plan.current && (
                <span className="absolute right-4 top-4 rounded-full bg-brand-400 px-2 py-1 text-[8px] font-black uppercase tracking-wider text-background">Active</span>
              )}
              <p className="text-[9px] font-black uppercase tracking-[0.14em] text-brand-300">{plan.eyebrow}</p>
              <h3 className="mt-2 text-lg font-extrabold text-white">{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-black text-white">{plan.price}</span>
                <span className="text-[10px] font-semibold text-white/35">{plan.period}</span>
              </div>
              <p className="mt-3 text-[10px] leading-4 text-white/45">{plan.description}</p>
              <ul className="mt-5 flex-1 space-y-2.5 border-t border-white/[0.07] pt-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-[10px] text-white/55">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-300" />
                    {feature}
                  </li>
                ))}
              </ul>
              {plan.current ? (
                <span className="mt-6 flex items-center justify-center rounded-lg border border-brand-400/25 bg-brand-400/10 px-4 py-2.5 text-[10px] font-black text-brand-300">Current plan</span>
              ) : (
                <Link href={plan.href} className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-brand-400/25 px-4 py-2.5 text-[10px] font-black text-brand-300 transition hover:bg-brand-400 hover:text-background">
                  {plan.action} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-white/[0.09] bg-surface/45 p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-brand-400/20 bg-brand-400/10 text-brand-300">
            <Clock3 className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-xs font-extrabold text-white">What happens when my pass ends?</h2>
            <p className="mt-1 text-[10px] leading-4 text-white/45">Your reports and progress remain saved. You can choose another pass whenever you are ready.</p>
          </div>
        </div>
        <Link href="/faq" className="inline-flex shrink-0 items-center gap-2 text-[10px] font-bold text-brand-300">
          Subscription FAQs <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </main>
  );
}
