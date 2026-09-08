import Link from "next/link";
import Image from "next/image";
import { faqItems } from "@/app/lib/content";
import {
  BarChartIcon,
  MessageSquareTextIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StethoscopeIcon,
  TrophyIcon,
} from "@/app/components/icons";
import { FaqAccordion } from "./components/FaqAccordion";

export default function FaqPage() {
  const midpoint = Math.ceil(faqItems.length / 2);
  const benefits = [
    { title: "Structured feedback", text: "Aligned with reporting criteria.", icon: ShieldCheckIcon },
    { title: "Real clinical cases", text: "Practise with varied examinations.", icon: StethoscopeIcon },
    { title: "Track your progress", text: "Spot strengths and learning gaps.", icon: BarChartIcon },
    { title: "Secure and private", text: "Your work stays tied to your account.", icon: SparklesIcon },
  ];

  return (
    <main className="overflow-hidden">
      <section className="relative border-b border-white/[0.08]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(20,184,166,0.16),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.025),transparent_52%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-400">Help centre</p>
            <h1 className="mt-4 max-w-lg text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Frequently Asked Questions
            </h1>
            <div className="mt-5 h-0.5 w-14 bg-teal-400" />
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
              Everything you need to know about WriteXrayReports, subscriptions and how structured practice helps healthcare students become more confident report writers.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-8 rounded-full bg-teal-500/10 blur-3xl" />
            <div className="relative rounded-3xl border border-white/10 bg-surface/65 p-6 shadow-2xl shadow-black/20 backdrop-blur sm:p-8">
              {/* Image replacing the Write/Review/Improve/Repeat grid */}
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/assets/AboutPage.png"
                  alt="WriteXrayReports learning path - Write, Review, Improve, Repeat"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/40 to-transparent" />
              </div>
              <p className="mt-5 text-center text-xs text-white/45">A clearer path from first draft to confident report.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ title, text, icon: Icon }) => (
            <div key={title} className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-500/25 bg-teal-500/10 text-teal-400">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">{title}</h2>
                <p className="mt-0.5 text-xs leading-5 text-white/45">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">The details</p>
          <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">Answers for every stage</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/50">From your first practice report to choosing a plan, start here.</p>
        </div>
        <div className="mt-9 grid items-start gap-2 lg:grid-cols-2 lg:gap-4">
          <FaqAccordion items={faqItems.slice(0, midpoint)} />
          <FaqAccordion items={faqItems.slice(midpoint)} />
        </div>

        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-teal-500/30 bg-teal-500/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/15 text-teal-400">
              <MessageSquareTextIcon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-bold text-white">Still have questions?</h2>
              <p className="mt-0.5 text-xs text-white/50">Our support team is here to help.</p>
            </div>
          </div>
          <Link href="/support" className="inline-flex justify-center rounded-xl border border-teal-500/50 px-5 py-2.5 text-sm font-bold text-teal-300 transition hover:bg-teal-500/10">
            Contact Support
          </Link>
        </div>

        <div className="mt-4 flex flex-col gap-5 rounded-2xl border border-white/10 bg-[linear-gradient(110deg,rgba(20,184,166,0.13),rgba(255,255,255,0.025))] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <TrophyIcon className="mt-0.5 h-7 w-7 shrink-0 text-teal-400" />
            <div>
              <h2 className="font-bold text-white">Ready to improve your reporting?</h2>
              <p className="mt-1 text-sm text-white/50">Build confidence through deliberate, structured practice.</p>
            </div>
          </div>
          <Link href="/signup" className="inline-flex shrink-0 justify-center rounded-xl bg-teal-400 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-teal-300">
            Start Your Free Report
          </Link>
        </div>
      </section>
    </main>
  );
}