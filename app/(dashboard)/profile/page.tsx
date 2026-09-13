import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Bell,
  CalendarDays,
  Camera,
  Check,
  ChevronRight,
  Clock3,
  CreditCard,
  Download,
  Headphones,
  Mail,
  MapPin,
  Pencil,
  ReceiptText,
  ShieldCheck,
  Target,
  Trash2,
  UserRound,
} from "lucide-react";
import { demoStudentProfile } from "@/lib/demo-data";

const payments = ["15 May 2025", "15 Apr 2025", "15 Mar 2025", "15 Feb 2025", "15 Jan 2025"];

function Panel({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`rounded-xl border border-white/[0.09] bg-[#0d1316]/95 shadow-xl ${className}`}>{children}</section>;
}

function StatRow({ icon: Icon, value, label, color }: { icon: LucideIcon; value: string; label: string; color: string }) {
  return (
    <div className="flex items-center gap-4 border-b border-white/[0.07] px-5 py-4 last:border-b-0 sm:px-6">
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${color}`}><Icon className="h-6 w-6" /></span>
      <div><p className="text-2xl font-semibold tracking-tight text-white">{value}</p><p className="mt-0.5 text-xs text-white/60">{label}</p></div>
    </div>
  );
}

function SettingRow({ icon: Icon, title, description, href, danger = false }: { icon: LucideIcon; title: string; description: string; href: string; danger?: boolean }) {
  return (
    <Link href={href} className="group flex items-center gap-4 border-b border-white/[0.07] px-1 py-3.5 last:border-b-0">
      <Icon className={`h-5 w-5 shrink-0 ${danger ? "text-red-400" : "text-white/70"}`} />
      <span className="min-w-0 flex-1">
        <span className={`block text-sm font-medium ${danger ? "text-red-400" : "text-white"}`}>{title}</span>
        <span className="mt-0.5 block text-xs text-white/50">{description}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 text-white/55 transition group-hover:translate-x-0.5 group-hover:text-brand-400" />
    </Link>
  );
}

export default function ProfilePage() {
  const profile = demoStudentProfile;
  const initials = profile.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();

  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto w-full max-w-[1480px] px-3 py-6 sm:px-5 lg:px-6 lg:pb-10 lg:pt-24">
        <header>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">My Profile</h1>
          <p className="mt-2 text-sm text-white/60">Manage your account settings, preferences, and subscription.</p>
        </header>

        <nav aria-label="Profile sections" className="mt-8 overflow-x-auto border-b border-white/[0.09]">
          <div className="flex min-w-max gap-1 sm:gap-8">
            <Link href="/profile" className="border-b-2 border-brand-400 px-3 py-3 text-sm font-medium text-brand-400">Overview</Link>
            <Link href="/settings" className="border-b-2 border-transparent px-3 py-3 text-sm text-white/65 transition hover:text-white">Preferences</Link>
            <Link href="/knowledge-base" className="border-b-2 border-transparent px-3 py-3 text-sm text-white/65 transition hover:text-white">Saved Content</Link>
            <Link href="#payment-history" className="border-b-2 border-transparent px-3 py-3 text-sm text-white/65 transition hover:text-white">Payment History</Link>
          </div>
        </nav>

        <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(350px,1fr)]">
          <div className="space-y-5">
            <Panel className="p-5 sm:p-7">
              <div className="grid gap-7 lg:grid-cols-[auto_minmax(0,1fr)_minmax(220px,.75fr)] lg:items-center">
                <div className="relative mx-auto lg:mx-0">
                  <div className="grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-brand-500/70 to-background text-4xl font-semibold text-brand-50 sm:h-32 sm:w-32 sm:text-5xl">{initials}</div>
                  <Link href="/account" aria-label="Change profile photo" className="absolute -bottom-1 -right-1 grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-[#111b20] text-white transition hover:border-brand-400 hover:text-brand-400"><Camera className="h-5 w-5" /></Link>
                </div>

                <div className="text-center lg:text-left">
                  <div className="flex items-center justify-center gap-3 lg:justify-start">
                    <h2 className="text-2xl font-semibold tracking-tight">{profile.name}</h2>
                    <Link href="/account" aria-label="Edit profile" className="text-white/65 transition hover:text-brand-400"><Pencil className="h-4 w-4" /></Link>
                  </div>
                  <p className="mt-1.5 text-sm font-medium capitalize text-brand-400">{profile.role}</p>
                  <div className="mt-4 space-y-2.5 text-sm text-white/65">
                    <p className="flex items-center justify-center gap-2 lg:justify-start"><Mail className="h-4 w-4" /> {profile.email}</p>
                    <p className="flex items-center justify-center gap-2 lg:justify-start"><MapPin className="h-4 w-4" /> Sydney, Australia</p>
                    <p className="flex items-center justify-center gap-2 lg:justify-start"><CalendarDays className="h-4 w-4" /> Member since May 2025</p>
                  </div>
                </div>

                <blockquote className="relative border-t border-white/[0.08] pt-6 text-center text-sm leading-7 text-white/75 lg:border-l lg:border-t-0 lg:py-5 lg:pl-9 lg:text-left">
                  <span aria-hidden="true" className="absolute left-1 top-3 text-4xl font-bold text-brand-400 lg:left-4 lg:top-0">“</span>
                  Every report is a step closer to clinical excellence.
                </blockquote>
              </div>
            </Panel>

            <Panel id="payment-history" className="scroll-mt-24 p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <h2 className="flex items-center gap-3 text-lg font-semibold"><CreditCard className="h-5 w-5 text-white/75" /> Payment History</h2>
                <Link href="/account/subscription" className="text-xs font-semibold text-brand-400 hover:text-brand-300">View All</Link>
              </div>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-xs">
                  <thead className="border-b border-white/[0.1] text-white/55"><tr><th className="py-3 font-medium">Date</th><th className="py-3 font-medium">Description</th><th className="py-3 font-medium">Amount</th><th className="py-3 font-medium">Status</th><th className="py-3 text-right font-medium">Receipt</th></tr></thead>
                  <tbody className="divide-y divide-white/[0.07]">
                    {payments.map((date) => (
                      <tr key={date} className="transition hover:bg-white/[0.02]">
                        <td className="py-3.5 text-white/70">{date}</td><td className="py-3.5 font-medium text-white/85">Premium Plan – Monthly</td><td className="py-3.5 text-white/80">$19.99</td>
                        <td className="py-3.5"><span className="rounded bg-emerald-500/15 px-2.5 py-1 font-medium text-emerald-400">Paid</span></td>
                        <td className="py-3.5 text-right"><button type="button" aria-label={`Download receipt for ${date}`} className="text-white/65 transition hover:text-brand-400"><Download className="inline h-4 w-4" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-5 border-t border-white/[0.08] pt-5 text-xs text-white/65">Need help with billing? <Link href="/support" className="font-medium text-brand-400">Contact Support</Link></p>
            </Panel>

            <Panel className="p-5 sm:p-7">
              <h2 className="flex items-center gap-3 text-lg font-semibold"><ShieldCheck className="h-5 w-5 text-brand-400" /> Account Settings</h2>
              <div className="mt-3">
                <SettingRow icon={UserRound} title="Personal Information" description="Update your name, email, and contact details" href="/account" />
                <SettingRow icon={ShieldCheck} title="Password & Security" description="Change your password and manage security settings" href="/settings" />
                <SettingRow icon={Bell} title="Notification Preferences" description="Manage email and in-app notifications" href="/settings" />
                <SettingRow icon={Trash2} title="Delete Account" description="Permanently delete your account and all data" href="/account" danger />
              </div>
            </Panel>
          </div>

          <aside className="space-y-5">
            <Panel className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4"><h2 className="text-lg font-semibold">Subscription</h2><span className="rounded bg-brand-500/15 px-3 py-1 text-sm font-semibold text-brand-400">Active</span></div>
              <div className="flex items-start gap-4 py-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-brand-400 text-brand-400"><Check className="h-6 w-6" /></span>
                <div><h3 className="font-semibold">Semester Pass</h3><p className="mt-2 text-xs leading-5 text-white/60">Unlimited Coach Mode • AI Feedback • Full Access</p></div>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4 text-xs"><span className="text-white/65">Access ends: 15 Nov 2026</span><Link href="/account/subscription" className="flex items-center gap-1 font-semibold text-brand-400">Manage Plan <ChevronRight className="h-4 w-4" /></Link></div>
            </Panel>

            <Panel className="overflow-hidden">
              <h2 className="px-5 pt-5 text-lg font-semibold sm:px-6">Quick Stats</h2>
              <div className="mt-3 border border-white/[0.06] bg-black/10">
                <StatRow icon={ReceiptText} value={`${profile.casesCompleted}`} label="Reports Completed" color="bg-brand-400/10 text-brand-400" />
                <StatRow icon={Target} value={`${profile.averageScore}%`} label="Average Score" color="bg-fuchsia-400/10 text-fuchsia-400" />
                <StatRow icon={Clock3} value="14h 32m" label="Total Study Time" color="bg-sky-400/10 text-sky-400" />
                <StatRow icon={CalendarDays} value={`${profile.streakDays} days`} label="Current Streak" color="bg-amber-400/10 text-amber-400" />
              </div>
              <Link href="/progress" className="flex items-center justify-center gap-1 py-5 text-xs font-semibold text-brand-400">View Progress <ChevronRight className="h-4 w-4" /></Link>
            </Panel>

            <Panel className="p-5 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-400/10 text-brand-400"><Headphones className="h-7 w-7" /></span>
                <div><h2 className="text-lg font-semibold">Need Help?</h2><p className="mt-2 text-xs leading-5 text-white/60">Our support team is here to help you with any questions.</p></div>
              </div>
              <Link href="/support" className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-brand-600 to-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110">Contact Support <ChevronRight className="h-4 w-4" /></Link>
              <Link href="/faq" className="mt-5 flex items-center justify-center gap-1 text-xs text-white/75 transition hover:text-brand-400">Frequently Asked Questions <ChevronRight className="h-4 w-4" /></Link>
            </Panel>
          </aside>
        </div>
      </div>
    </main>
  );
}
