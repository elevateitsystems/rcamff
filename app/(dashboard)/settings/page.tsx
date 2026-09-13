"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BookOpenCheck,
  Check,
  ChevronRight,
  Eye,
  GraduationCap,
  LockKeyhole,
  MonitorCog,
  Save,
  Settings2,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { demoStudentProfile } from "@/lib/demo-data";

interface ToggleRowProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}

function ToggleRow({ label, description, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div>
        <p className="text-xs font-bold text-white">{label}</p>
        <p className="mt-1 max-w-2xl text-[10px] leading-4 text-white/45">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative h-6 w-11 shrink-0 rounded-full border transition ${
          checked
            ? "border-brand-400 bg-brand-500"
            : "border-white/15 bg-background"
        }`}
      >
        <span
          className={`absolute top-0.5 grid h-4.5 w-4.5 place-items-center rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-5" : "translate-x-0.5"
          }`}
        >
          {checked && <Check className="h-3 w-3 text-brand-600" />}
        </span>
      </button>
    </div>
  );
}

const settingLinks = [
  { label: "Practice", href: "#practice", icon: GraduationCap },
  { label: "Notifications", href: "#notifications", icon: Bell },
  { label: "Appearance", href: "#appearance", icon: Eye },
  { label: "Privacy & security", href: "#privacy", icon: ShieldCheck },
];

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [defaultMode, setDefaultMode] = useState<"coach" | "examiner">("coach");
  const [dailyGoal, setDailyGoal] = useState("2 reports");
  const [difficulty, setDifficulty] = useState("Adaptive");
  const [preferences, setPreferences] = useState({
    practiceReminders: true,
    weeklySummary: true,
    feedbackReady: true,
    newCases: false,
    reducedMotion: false,
    highContrast: false,
    compactLayout: true,
    learningEmails: true,
    productUpdates: false,
  });

  const toggle = (key: keyof typeof preferences) => {
    setPreferences((current) => ({ ...current, [key]: !current[key] }));
    setSaved(false);
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <main className="mx-auto w-full max-w-[1480px] px-3 py-4 sm:px-5 sm:py-6 lg:px-6">
      <header className="relative overflow-hidden rounded-xl border border-white/[0.09] bg-surface/55 p-5 shadow-xl sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-400/10 px-3 py-1 text-[9px] font-black uppercase tracking-[0.15em] text-brand-300">
              <Settings2 className="h-3.5 w-3.5" />
              Account preferences
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Settings</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/55">
              Tailor your reporting practice, reminders and learning experience.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-400">
                <Check className="h-3.5 w-3.5" /> Saved
              </span>
            )}
            <button
              form="preferences-form"
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-400 px-5 py-2.5 text-xs font-black text-background transition hover:bg-brand-300"
            >
              <Save className="h-4 w-4" />
              Save changes
            </button>
          </div>
        </div>
      </header>

      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="space-y-3 xl:sticky xl:top-6">
          <section className="rounded-xl border border-white/[0.09] bg-surface/55 p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-brand-400/20 bg-brand-400/10 text-sm font-black text-brand-300">
                SJ
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-white">{demoStudentProfile.name}</p>
                <p className="mt-0.5 truncate text-[9px] text-white/40">{demoStudentProfile.email}</p>
              </div>
            </div>
            <Link
              href="/account"
              className="mt-4 flex items-center justify-between rounded-lg border border-white/[0.08] bg-background/40 px-3 py-2 text-[10px] font-bold text-white/55 transition hover:border-brand-400/30 hover:text-brand-300"
            >
              Edit profile
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </section>

          <nav aria-label="Settings sections" className="rounded-xl border border-white/[0.09] bg-surface/55 p-2 shadow-lg">
            {settingLinks.map(({ label, href, icon: Icon }, index) => (
              <a
                key={label}
                href={href}
                className={`flex items-center gap-3 rounded-lg border-l-2 px-3 py-2.5 text-[11px] font-semibold transition ${
                  index === 0
                    ? "border-brand-400 bg-brand-400/10 text-brand-300"
                    : "border-transparent text-white/50 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            ))}
          </nav>

          <Link
            href="/account/subscription"
            className="group block rounded-xl border border-brand-400/20 bg-brand-400/[0.07] p-4 transition hover:border-brand-400/35"
          >
            <p className="text-[9px] font-black uppercase tracking-[0.14em] text-brand-300">Current access</p>
            <p className="mt-1 text-sm font-extrabold text-white">Semester Pass</p>
            <span className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold text-brand-300">
              Manage subscription
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </aside>

        <form id="preferences-form" onSubmit={handleSave} className="space-y-4">
          <section id="practice" className="scroll-mt-6 rounded-xl border border-white/[0.09] bg-surface/55 p-5 shadow-lg sm:p-6">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-brand-400/20 bg-brand-400/10 text-brand-300">
                <BookOpenCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-extrabold text-white">Practice preferences</h2>
                <p className="mt-1 text-[10px] leading-4 text-white/45">Choose how new reporting sessions should begin.</p>
              </div>
            </div>

            <div className="mt-5 grid gap-5 border-t border-white/[0.07] pt-5 lg:grid-cols-2">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/45">Default reporting mode</label>
                <div className="mt-2 grid grid-cols-2 gap-2 rounded-lg border border-white/[0.08] bg-background/35 p-1.5">
                  {(["coach", "examiner"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setDefaultMode(mode);
                        setSaved(false);
                      }}
                      className={`rounded-md px-3 py-2.5 text-[10px] font-bold capitalize transition ${
                        defaultMode === mode
                          ? "bg-brand-400 text-background"
                          : "text-white/45 hover:text-white"
                      }`}
                    >
                      {mode} Mode
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white/45">Daily goal</span>
                  <select
                    value={dailyGoal}
                    onChange={(event) => {
                      setDailyGoal(event.target.value);
                      setSaved(false);
                    }}
                    className="mt-2 w-full rounded-lg border border-white/10 bg-background px-3 py-2.5 text-[10px] text-white outline-none transition focus:border-brand-400"
                  >
                    <option>1 report</option>
                    <option>2 reports</option>
                    <option>3 reports</option>
                    <option>5 reports</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white/45">Difficulty</span>
                  <select
                    value={difficulty}
                    onChange={(event) => {
                      setDifficulty(event.target.value);
                      setSaved(false);
                    }}
                    className="mt-2 w-full rounded-lg border border-white/10 bg-background px-3 py-2.5 text-[10px] text-white outline-none transition focus:border-brand-400"
                  >
                    <option>Adaptive</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </label>
              </div>
            </div>
          </section>

          <section id="notifications" className="scroll-mt-6 rounded-xl border border-white/[0.09] bg-surface/55 p-5 shadow-lg sm:p-6">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-brand-400/20 bg-brand-400/10 text-brand-300">
                <Bell className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-extrabold text-white">Notifications</h2>
                <p className="mt-1 text-[10px] leading-4 text-white/45">Stay informed without interrupting focused practice.</p>
              </div>
            </div>
            <div className="mt-5 divide-y divide-white/[0.07] border-t border-white/[0.07] pt-4">
              <ToggleRow label="Practice reminders" description="A reminder when you have not completed your daily reporting goal." checked={preferences.practiceReminders} onChange={() => toggle("practiceReminders")} />
              <ToggleRow label="Weekly progress summary" description="A weekly email covering scores, streaks and areas to improve." checked={preferences.weeklySummary} onChange={() => toggle("weeklySummary")} />
              <ToggleRow label="Feedback ready" description="Notify me when assessment feedback is available." checked={preferences.feedbackReady} onChange={() => toggle("feedbackReady")} />
              <ToggleRow label="New cases and resources" description="Tell me when new cases, glossary terms or learning guides are published." checked={preferences.newCases} onChange={() => toggle("newCases")} />
            </div>
          </section>

          <section id="appearance" className="scroll-mt-6 rounded-xl border border-white/[0.09] bg-surface/55 p-5 shadow-lg sm:p-6">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-brand-400/20 bg-brand-400/10 text-brand-300">
                <MonitorCog className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-extrabold text-white">Appearance & accessibility</h2>
                <p className="mt-1 text-[10px] leading-4 text-white/45">Adjust visual density and motion across the dashboard.</p>
              </div>
            </div>
            <div className="mt-5 divide-y divide-white/[0.07] border-t border-white/[0.07] pt-4">
              <ToggleRow label="Compact dashboard layout" description="Show more information on screen with tighter spacing." checked={preferences.compactLayout} onChange={() => toggle("compactLayout")} />
              <ToggleRow label="Reduce motion" description="Limit non-essential interface animation and transitions." checked={preferences.reducedMotion} onChange={() => toggle("reducedMotion")} />
              <ToggleRow label="Enhanced contrast" description="Increase contrast around controls, cards and reading surfaces." checked={preferences.highContrast} onChange={() => toggle("highContrast")} />
            </div>
          </section>

          <section id="privacy" className="scroll-mt-6 rounded-xl border border-white/[0.09] bg-surface/55 p-5 shadow-lg sm:p-6">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-brand-400/20 bg-brand-400/10 text-brand-300">
                <LockKeyhole className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-extrabold text-white">Privacy & communication</h2>
                <p className="mt-1 text-[10px] leading-4 text-white/45">Control optional communication and review account security.</p>
              </div>
            </div>
            <div className="mt-5 divide-y divide-white/[0.07] border-t border-white/[0.07] pt-4">
              <ToggleRow label="Learning emails" description="Receive educational tips based on your practice activity." checked={preferences.learningEmails} onChange={() => toggle("learningEmails")} />
              <ToggleRow label="Product updates" description="Receive occasional news about platform improvements." checked={preferences.productUpdates} onChange={() => toggle("productUpdates")} />
            </div>
            <div className="mt-5 grid gap-2 border-t border-white/[0.07] pt-5 sm:grid-cols-2">
              <Link href="/account" className="group flex items-center gap-3 rounded-lg border border-white/[0.08] bg-background/35 p-3 transition hover:border-brand-400/30">
                <UserRound className="h-4 w-4 text-brand-300" />
                <span className="flex-1 text-[10px] font-bold text-white/60">Profile and email</span>
                <ChevronRight className="h-3.5 w-3.5 text-white/25 group-hover:text-brand-300" />
              </Link>
              <Link href="/reset-password" className="group flex items-center gap-3 rounded-lg border border-white/[0.08] bg-background/35 p-3 transition hover:border-brand-400/30">
                <ShieldCheck className="h-4 w-4 text-brand-300" />
                <span className="flex-1 text-[10px] font-bold text-white/60">Password and security</span>
                <ChevronRight className="h-3.5 w-3.5 text-white/25 group-hover:text-brand-300" />
              </Link>
            </div>
          </section>

          <section className="flex flex-col justify-between gap-4 rounded-xl border border-brand-400/20 bg-brand-400/[0.07] p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
              <div>
                <p className="text-xs font-extrabold text-white">Need help with your settings?</p>
                <p className="mt-1 text-[10px] leading-4 text-white/45">Our support team can help with access and account preferences.</p>
              </div>
            </div>
            <Link href="/support" className="inline-flex shrink-0 items-center gap-2 text-[10px] font-bold text-brand-300">
              Contact support <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>
        </form>
      </div>
    </main>
  );
}
