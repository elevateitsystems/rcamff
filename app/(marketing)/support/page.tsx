import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { faqItems } from "@/app/lib/content";
import {
  BarChartIcon,
  LockKeyholeIcon,
  ShieldCheckIcon,
  TargetIcon,
  TrophyIcon,
} from "@/app/components/icons";
import { FaqAccordion } from "./FaqAccordion";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Help & Support | WriteXrayReports",
  description: "Answers to common questions and how to contact the WriteXrayReports team.",
};

export default function SupportPage() {
  const midpoint = Math.ceil(faqItems.length / 2);
  const benefits = [
    { title: "Structured feedback", text: "Aligned with university reporting standards.", icon: ShieldCheckIcon },
    { title: "Real clinical cases", text: "Practice with high-quality radiographic images.", icon: TargetIcon },
    { title: "Track your progress", text: "Identify strengths and gaps over time.", icon: BarChartIcon },
    { title: "Secure & private", text: "Your reports and data are never shared.", icon: LockKeyholeIcon },
  ];

  return (
    <main className="overflow-hidden bg-background">
      <section className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-14 lg:px-12">
        <div className="relative isolate min-h-[390px] overflow-hidden rounded-3xl border border-border-strong bg-surface shadow-2xl shadow-black/20 sm:min-h-[420px]">
          <Image src="/assets/faq-study-hero.png" alt="Student studying a radiographic image with WriteXrayReports" fill priority sizes="(max-width: 768px) 100vw, 1152px" className="-z-20 object-cover object-[63%_center]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#172738_0%,rgba(23,39,56,.95)_35%,rgba(23,39,56,.54)_56%,rgba(23,39,56,.08)_100%)]" />
          <div className="flex min-h-[390px] items-center px-6 py-12 sm:min-h-[420px] sm:px-10 lg:px-14">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-300">Contact &amp; Support</p>
              <h1 className="mt-4 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl">How can we help?</h1>
              <div className="mt-5 h-0.5 w-14 bg-brand-400" />
              <p className="mt-5 max-w-md text-sm leading-6 text-white/70">Everything you need to know about WriteXrayReports, subscriptions and how structured practice helps you become a more confident report writer.</p>
              <a href="#contact" className="mt-7 inline-flex rounded-xl bg-brand-400 px-5 py-3 text-xs font-bold text-slate-950 transition hover:bg-brand-300">Contact support</a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-6 sm:px-8 lg:px-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ title, text, icon: Icon }) => (
            <div key={title} className="flex items-center gap-3 rounded-2xl border border-border-subtle bg-surface/80 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-brand-400/20 bg-brand-400/10"><Icon className="h-5 w-5 text-brand-300" strokeWidth={1.7} /></span>
              <div>
                <h2 className="text-xs font-bold text-white">{title}</h2>
                <p className="mt-1 text-[11px] leading-4 text-white/55">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-300">FAQs</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">Find the detail you need.</h2>
          <p className="mt-3 text-sm leading-6 text-white/60">Browse the most common questions about practice, feedback and your account.</p>
        </div>
        <div className="mt-8 grid items-start gap-3 lg:grid-cols-2 lg:gap-4">
          <FaqAccordion compact items={faqItems.slice(0, midpoint)} />
          <FaqAccordion compact items={faqItems.slice(midpoint)} />
        </div>

        <ContactForm />

        <div className="mt-4 flex flex-col gap-5 rounded-2xl border border-border-subtle bg-[linear-gradient(110deg,rgba(20,184,166,0.16),rgba(29,51,72,0.8))] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <TrophyIcon className="mt-0.5 h-7 w-7 shrink-0 text-brand-300" />
            <div>
              <h2 className="font-bold text-white">Ready to improve your reporting?</h2>
              <p className="mt-1 text-xs text-white/50">Join thousands of healthcare students building confidence through structured practice.</p>
            </div>
          </div>
          <Link href="/signup" className="inline-flex shrink-0 justify-center rounded-xl bg-brand-400 px-6 py-3 text-xs font-bold text-slate-950 transition hover:bg-brand-300">
            Start Your Free Report
          </Link>
        </div>
      </section>
    </main>
  );
}
