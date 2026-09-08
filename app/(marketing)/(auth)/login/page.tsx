import Link from "next/link";
import { Suspense } from "react";
import {
  BarChartIcon,
  GraduationCapIcon,
  MessageSquareTextIcon,
  StethoscopeIcon,
} from "@/app/components/icons";
import { LoginForm } from "./components/LoginForm";

export default function LoginPage() {
  const benefits = [
    {
      title: "Real radiographic cases",
      description: "Practise with curated cases across all body regions.",
      icon: StethoscopeIcon,
    },
    {
      title: "AI-powered feedback",
      description: "Receive detailed, educational feedback based on expert criteria.",
      icon: MessageSquareTextIcon,
    },
    {
      title: "Track your progress",
      description: "Monitor strengths, target weaknesses and improve over time.",
      icon: BarChartIcon,
    },
    {
      title: "Exam and placement ready",
      description: "Build the confidence you need to succeed when it matters.",
      icon: GraduationCapIcon,
    },
  ];

  return (
    <main className="relative overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="pointer-events-none absolute left-0 top-0 h-80 w-80 rounded-full bg-brand-500/[0.08] blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-400/[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-white/10 bg-[#142536]/90 shadow-2xl shadow-black/25">
        <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
          <section className="border-b border-white/[0.08] p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-12" aria-labelledby="login-benefits-title">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-400">Become exam-ready</p>
            <h1 id="login-benefits-title" className="mt-3 max-w-sm text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              Practice. Get feedback.<br />Build confidence.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/55">
              WriteXrayReports helps you develop real reporting skills with expert feedback and AI-powered coaching.
            </p>

            <div className="mt-7 grid gap-4 border-t border-white/[0.08] pt-7 sm:grid-cols-2 lg:grid-cols-1">
              {benefits.map(({ title, description, icon: Icon }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/30 bg-brand-500/[0.08] text-brand-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white/90">{title}</h2>
                    <p className="mt-1 max-w-xs text-xs leading-5 text-white/50">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <blockquote className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5">
              <div className="flex gap-3">
                <span className="text-3xl font-black leading-none text-brand-400">“</span>
                <div>
                  <p className="text-sm font-semibold leading-6 text-white/80">This is like having a reporting mentor available 24/7.</p>
                  <footer className="mt-2 text-xs font-semibold text-brand-400">— Radiography student</footer>
                </div>
              </div>
            </blockquote>
          </section>

          <section className="flex items-center p-7 sm:p-10 lg:p-12" aria-labelledby="login-title">
            <div className="mx-auto w-full max-w-md">
              <h2 id="login-title" className="text-2xl font-extrabold text-white sm:text-3xl">Welcome back</h2>
              <p className="mt-2 text-sm text-white/50">Log in to continue improving your reporting skills.</p>

              <div className="mt-7">
                <Suspense fallback={null}>
                  <LoginForm />
                </Suspense>
              </div>

              <p className="mt-7 text-center text-sm text-white/55">
                Don&apos;t have an account?{" "}
                <Link href="/signup" className="font-bold text-brand-400 transition-colors hover:text-brand-300">
                  Sign up
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>

      <p className="relative mx-auto mt-6 max-w-6xl text-center text-xs text-white/40">
        By continuing, you agree to our{" "}
        <Link href="/terms" className="text-brand-400 hover:text-brand-300">Terms of Use</Link>
        {" "}and{" "}
        <Link href="/privacy" className="text-brand-400 hover:text-brand-300">Privacy Policy</Link>.
      </p>
    </main>
  );
}
