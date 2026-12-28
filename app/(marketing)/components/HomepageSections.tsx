"use client";

import Link from "next/link";
import { PricingPlanCards } from "./PricingPlans";
import { formatAud, usePricing } from "@/lib/store/pricing";
import { Testimonials } from "./Testimonials";
import { ArrowRightIcon, BarChartIcon, CheckIcon, FileTextIcon, GiftIcon, GraduationCapIcon, ShieldCheckIcon, SparklesIcon, TargetIcon } from "@/app/components/icons";
import { BookOpen, ClipboardCheck, Eye, LibraryBig, PencilLine, Scale } from "lucide-react";

const workflow = [
  { icon: Eye, title: "Review the case", copy: "Read the presenting question and patient history, then examine each radiograph in the series." },
  { icon: PencilLine, title: "Write your report", copy: "Report systematically — Adequacy, Alignment, Bones, Cartilage / Joint Spaces, Soft Tissues — and finish with a clinical impression." },
  { icon: ClipboardCheck, title: "Get educational feedback", copy: "See what you identified, what you missed and where marks were gained or lost in each domain." },
  { icon: Scale, title: "Compare with a Gold Standard", copy: "Put your report beside a reference report, section by section." },
  { icon: BarChartIcon, title: "Track your progress", copy: "Watch your scores, strongest domains and focus areas develop across every case." },
];

const benefits = [
  { icon: FileTextIcon, title: "You do the reporting", copy: "WriteXrayReports teaches and assesses — it never writes the report for you or hands you the diagnosis." },
  { icon: ShieldCheckIcon, title: "A repeatable structure", copy: "The AABCS approach builds a systematic habit you can use on placement and in exams." },
  { icon: TargetIcon, title: "Know what to fix", copy: "Domain-level marking shows exactly which part of your reporting needs work." },
  { icon: GraduationCapIcon, title: "Built for radiography students", copy: "Case-based practice designed around university reporting exams, OSCEs and clinical placement." },
];

const eliteFeatures = ["Non-expiring Examiner Attempts", "Timed Reporting Exams", "Detailed Clinical Scenarios", "AI-Led OSCE + Viva Questions", "Voice Dictation + Verbal Responses", "AI Examiner Assessment", "Examination-Specific Rubrics", "Gold Standard Comparison", "Detailed Examiner-Style Feedback", "Voice + Communication Analysis", "Exam Readiness Tracking", "Attempts Never Expire"];

function Eyebrow({ children, tone = "teal" }: { children: React.ReactNode; tone?: "teal" | "violet" }) {
  return <p className={`text-xs font-bold uppercase tracking-[0.18em] ${tone === "violet" ? "text-violet-300" : "text-teal-300"}`}>{children}</p>;
}

function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return <ul className={`space-y-2.5 ${className}`}>{items.map((item) => <li key={item} className="flex items-start gap-2 text-sm text-white/75"><CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />{item}</li>)}</ul>;
}

export function HomepageSections() {
  const { plans, products } = usePricing();
  const elite = products["exam-elite"];
  const topUps = (['topup-1', 'topup-3', 'topup-5'] as const).map((id) => `${products[id].tokens === 1 ? "1 attempt" : `${products[id].tokens} for`} ${formatAud(products[id].priceAud).replace("AUD ", "")}`).join(" · ");
  return <>
    <section className="border-t border-white/10 py-20" aria-labelledby="workflow-title">
      <div className="mx-auto max-w-3xl text-center"><Eyebrow>How the platform works</Eyebrow><h2 id="workflow-title" className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">An educational reporting workflow — not a report generator.</h2><p className="mt-4 text-white/65">Every case follows the same learning loop, so each report you write makes the next one better.</p></div>
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {workflow.map(({ icon: Icon, title, copy }, index) => (
          <li key={title} className="relative rounded-2xl border border-white/10 bg-surface/60 p-5">
            <span className="text-xs font-bold text-teal-300">Step {index + 1}</span>
            <Icon className="mt-3 h-6 w-6 text-teal-300" />
            <h3 className="mt-3 font-bold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{copy}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 text-center"><Link href="/how-it-works" className="inline-flex items-center gap-2 text-sm font-bold text-teal-300 hover:text-teal-200">See how it works in detail <ArrowRightIcon className="h-4 w-4" /></Link></div>
    </section>

    <section className="border-t border-white/10 py-20" aria-labelledby="benefits-title">
      <div className="text-center"><Eyebrow>Why students use it</Eyebrow><h2 id="benefits-title" className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Benefits for radiography students</h2></div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(({ icon: Icon, title, copy }) => <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"><Icon className="h-7 w-7 text-teal-300" /><h3 className="mt-4 font-bold text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed text-white/60">{copy}</p></article>)}
      </div>
    </section>

    <section className="border-t border-white/10 py-20">
      <div className="text-center"><Eyebrow>Practice with purpose</Eyebrow><h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Become a better reporter through better practice.</h2></div>
      <Testimonials />
      <p className="mt-6 text-center text-sm text-white/45">★★★★★ Student rating · Reports completed · Students practising <span className="text-white/30">— live figures coming soon</span></p>

      <div className="mt-24 text-center"><Eyebrow>Membership</Eyebrow><h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Choose how you want to prepare.</h2></div>
      <PricingPlanCards className="mx-auto mt-12 max-w-6xl" />
      <div className="mx-auto mt-14 max-w-4xl rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center"><h3 className="text-xl font-bold text-white">One platform. A clear path to confidence.</h3><p className="mt-3 text-sm leading-relaxed text-white/60">Every paid plan includes unlimited Coach Mode · full case library · AI feedback · Gold Standard comparison · Reporting Toolkit · Glossary · Knowledge Base · progress tracking</p><p className="mt-3 text-sm text-white/75">And when you&apos;re ready to test yourself, use your included Examiner Attempts to practise under exam conditions.</p></div>
    </section>

    <section className="border-t border-white/10 py-20"><div className="mx-auto max-w-3xl text-center"><Eyebrow>Learn it. Then test it.</Eyebrow><h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Don&apos;t just practise until it feels familiar.</h2><p className="mt-3 text-lg text-white/65">Find out if you can do it independently.</p></div><div className="mt-12 grid items-stretch gap-5 lg:grid-cols-[1fr_auto_1fr]"><article className="rounded-2xl border border-teal-400/25 bg-teal-500/5 p-8"><GraduationCapIcon className="h-8 w-8 text-teal-300" /><Eyebrow>Coach mode</Eyebrow><h3 className="mt-3 text-2xl font-bold text-white">Build the skill.</h3><p className="mt-4 leading-relaxed text-white/65">Work systematically through real radiographic cases with structured guidance and personalised feedback.</p><p className="mt-5 text-sm font-medium text-teal-200">Practise as much as you need during your membership.</p></article><div className="hidden items-center justify-center lg:flex"><ArrowRightIcon className="h-8 w-8 text-white/35" /></div><article className="rounded-2xl border border-violet-400/25 bg-violet-500/5 p-8"><TargetIcon className="h-8 w-8 text-violet-300" /><Eyebrow tone="violet">Examiner</Eyebrow><h3 className="mt-3 text-2xl font-bold text-white">Test the skill.</h3><p className="mt-4 leading-relaxed text-white/65">Remove the prompts. Add the clock. Complete the report independently, then answer Viva/OSCE-style questions about your clinical reasoning.</p><p className="mt-5 text-sm font-medium text-violet-200">Semester Pass includes {plans.semester.examinerAttempts} Examiner Attempts. Annual includes {plans.annual.examinerAttempts}.</p></article></div><div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-surface/50 p-5 text-center sm:flex-row sm:text-left"><div><p className="font-bold text-white">Need more practice?</p><p className="mt-1 text-sm text-white/60">Examiner Top-Ups (AUD): {topUps}</p></div><p className="font-semibold text-teal-300">Learn → Practise → Test → Improve</p></div></section>

    <section className="py-8"><div className="relative overflow-hidden rounded-3xl border border-violet-400/30 bg-gradient-to-br from-[#251044] via-[#151d38] to-[#172738] p-8 shadow-2xl sm:p-12"><div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" /><div className="relative grid gap-10 lg:grid-cols-[1.1fr_.9fr]"><div><Eyebrow tone="violet">For the exam that counts</Eyebrow><h2 className="mt-3 text-4xl font-bold tracking-tight text-white">Exam Elite™</h2><p className="mt-5 text-xl font-semibold leading-relaxed text-white/90">You&apos;ve learned how to report. Now practise doing it when the prompts disappear and the clock starts.</p><p className="mt-4 leading-relaxed text-white/65">Work through detailed clinical scenarios, report the radiographs under timed conditions, then respond to AI-led Viva and OSCE-style questions about your findings and clinical reasoning.</p><p className="mt-5 font-bold text-white">No coaching. No hints.<br />Just you, the case and the clock.</p></div><div className="rounded-2xl border border-white/10 bg-slate-950/35 p-6 backdrop-blur-sm"><CheckList items={eliteFeatures} className="grid gap-x-5 sm:grid-cols-2" /><div className="mt-7 border-t border-white/10 pt-6"><p className="text-3xl font-bold text-white">{formatAud(elite.priceAud)} once</p><p className="mt-1 text-sm text-white/55">{elite.tokens} non-expiring Examiner/OSCE attempts</p></div><Link href="/pricing" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-400 px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-300">Get Exam Elite™ <ArrowRightIcon className="h-4 w-4" /></Link><p className="mt-3 text-center text-xs text-white/45">{elite.tokens} Examiner Attempts · No expiry · No recurring Exam Elite™ fees</p></div></div><div className="relative mt-10 border-t border-white/10 pt-7 text-center"><h3 className="text-lg font-bold text-white">Why Exam Elite™?</h3><p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-white/65">One extra attempt is {formatAud(products['topup-1'].priceAud)}. Exam Elite™ gives you {elite.tokens} for {formatAud(elite.priceAud)}. If you only need a little more examination practice, add an Examiner Attempt when you need it. If you want to practise repeatedly until exam conditions stop feeling unfamiliar, Exam Elite™ gives you {elite.tokens} non-expiring attempts to prepare at your own pace.</p><Link href="/pricing" className="mt-5 inline-flex text-sm font-bold text-violet-200 hover:text-white">Explore Exam Elite™ <ArrowRightIcon className="ml-2 h-4 w-4" /></Link></div></div></section>

    <section className="py-10"><div className="flex flex-col gap-6 rounded-2xl border border-teal-400/20 bg-gradient-to-r from-teal-500/15 via-surface to-teal-500/10 p-7 lg:flex-row lg:items-center lg:justify-between"><div><Eyebrow>Study together</Eyebrow><h2 className="mt-2 text-2xl font-bold text-white">Better together.</h2><p className="mt-2 text-sm text-white/65">Invite a study buddy and help each other get exam-ready.</p><p className="mt-4 text-sm text-white/75">When your friend joins with an eligible Semester or Annual Pass: <span className="font-bold text-teal-200">you get 3 FREE Examiner Attempts</span> · <span className="font-bold text-teal-200">they get 2 FREE Examiner Attempts</span>.</p></div><Link href="/signup" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-teal-200"><GiftIcon className="h-4 w-4" />Invite a Study Buddy</Link></div><p className="mt-3 text-center text-sm text-white/45">Learn together. Test yourselves. Get exam-ready.</p></section>

    <section className="py-10" aria-labelledby="resources-title">
      <div className="grid gap-6 rounded-3xl border border-white/10 bg-surface/50 p-7 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <div><Eyebrow>Free learning resources</Eyebrow><h2 id="resources-title" className="mt-3 text-3xl font-bold tracking-tight text-white">Learn the language of reporting — no account needed.</h2><p className="mt-3 text-sm leading-relaxed text-white/60">Regional checklists, a searchable terminology dictionary and in-depth articles are open to everyone.</p></div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[{ href: "/toolkit", title: "Reporting Toolkit", copy: "Regional AABCS checklists", icon: ClipboardCheck }, { href: "/glossary", title: "Glossary", copy: "Searchable terminology", icon: BookOpen }, { href: "/knowledge-base", title: "Knowledge Base", copy: "Educational articles", icon: LibraryBig }].map(({ href, title, copy, icon: Icon }) => <Link key={href} href={href} className="group rounded-2xl border border-white/10 bg-background p-5 transition hover:border-teal-400/60"><Icon className="h-6 w-6 text-teal-300" /><p className="mt-3 font-bold text-white group-hover:text-teal-200">{title}</p><p className="mt-1 text-xs text-white/55">{copy}</p></Link>)}
        </div>
      </div>
    </section>

    <section className="py-16 text-center"><div className="rounded-3xl border border-teal-400/20 bg-gradient-to-b from-teal-500/15 to-transparent px-6 py-14 sm:px-12"><SparklesIcon className="mx-auto h-8 w-8 text-teal-300" /><h2 className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">You don&apos;t need to wonder whether you&apos;re getting better.</h2><p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/70">Practise the report. Get the feedback. Fix the weaknesses. Then test yourself without the prompts.</p><p className="mt-6 text-lg font-semibold text-white">Start with two complete cases free.</p><div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/signup" className="inline-flex items-center gap-2 rounded-xl bg-teal-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-teal-200">Start Free Practice <ArrowRightIcon className="h-4 w-4" /></Link><Link href="/toolkit" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:border-teal-300">Explore learning resources</Link></div><p className="mt-4 text-xs text-white/50">Elbow + Knee · Full feedback workflow · No payment card required</p><p className="mt-7 font-semibold text-teal-200">Become exam-ready in radiographic reporting.</p></div></section>
  </>;
}
