"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CircleDollarSign, FileText, LibraryBig, MessageSquareText, ShieldCheck, Users } from "lucide-react";
import { formatAud, usePricing } from "@/lib/store/pricing";
import { useSessionUser } from "@/app/components/SessionProvider";
import { errorMessage } from "@/lib/api/errors";
import { useQuery } from "@/lib/api/query";
import { adminApi } from "@/lib/api/services";
import type { AdminDashboardResponse } from "@/lib/api/types";

export default function AdminDashboardPage() {
  const user = useSessionUser();
  // Counts come from GET /admin/dashboard.
  const dashboard = useQuery<AdminDashboardResponse>("admin/dashboard", adminApi.dashboard);
  const stats = dashboard.data;
  const hydrated = !!stats;
  const { plans } = usePricing();

  const none = { total: 0, published: 0 };
  const sections = [
    { href: "/admin/cases", title: "Case Management", copy: "Cases, Gold Standard reports and marking rubrics", icon: FileText, ...(stats?.cases ?? none) },
    { href: "/admin/knowledge-base", title: "Knowledge Base Management", copy: "Educational articles", icon: LibraryBig, ...(stats?.articles ?? none) },
    { href: "/admin/glossary", title: "Glossary Management", copy: "Terminology and reporting language", icon: BookOpen, ...(stats?.glossary ?? none) },
    { href: "/admin/toolkit", title: "Reporting Toolkit Management", copy: "Regional reporting checklists", icon: ShieldCheck, ...(stats?.toolkit ?? none) },
    { href: "/admin/testimonials", title: "Testimonial Management", copy: "Approve testimonials shown on the home page", icon: MessageSquareText, ...(stats?.testimonials ?? none) },
  ];
  const pendingTestimonials = stats?.testimonials.pending ?? 0;
  const draftCases = stats ? stats.cases.total - stats.cases.published : 0;
  const suspended = stats?.members.suspended ?? 0;
  const memberCount = stats?.members.total ?? 0;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 text-white sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Admin</p>
      <h1 className="mt-2 text-3xl font-bold">Admin Dashboard</h1>
      <p className="mt-1 text-sm text-white/70">Welcome, {user.name}.</p>
      <p className="mt-2 text-sm text-white/60">Manage the cases, learning resources and members of WriteXrayReports.</p>
      {dashboard.error && !stats ? <p role="alert" className="mt-4 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200">{errorMessage(dashboard.error, "We couldn't load the dashboard.")} <button type="button" onClick={() => dashboard.refetch()} className="font-semibold underline">Try again</button></p> : null}

      <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Summary">
        <div className="rounded-xl border border-border-subtle bg-surface p-5"><p className="text-xs text-white/55">Published cases</p><p className="mt-2 text-3xl font-bold">{hydrated ? stats!.cases.published : "–"}</p><p className="mt-1 text-[11px] text-white/50">{draftCases} in draft</p></div>
        <div className="rounded-xl border border-border-subtle bg-surface p-5"><p className="text-xs text-white/55">Members</p><p className="mt-2 text-3xl font-bold">{hydrated ? memberCount : "–"}</p><p className="mt-1 text-[11px] text-white/50">{stats ? `${stats.members.students} students · ${stats.members.admins} admins · ${suspended} suspended` : ""}</p></div>
        <div className="rounded-xl border border-border-subtle bg-surface p-5"><p className="text-xs text-white/55">Revenue (last 30 days)</p><p className="mt-2 text-3xl font-bold">{hydrated ? formatAud(stats!.revenue.last30DaysAud) : "–"}</p><p className="mt-1 text-[11px] text-white/50">{stats ? `${formatAud(stats.revenue.totalAud)} total · ${stats.revenue.paidPayments} paid payments` : ""}</p></div>
        <div className="rounded-xl border border-border-subtle bg-surface p-5"><p className="text-xs text-white/55">Testimonials awaiting review</p><p className="mt-2 text-3xl font-bold">{hydrated ? pendingTestimonials : "–"}</p><Link href="/admin/testimonials" className="mt-1 inline-flex text-[11px] font-semibold text-brand-400">Review →</Link></div>
      </section>

      <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Management areas">
        {sections.map(({ href, title, copy, icon: Icon, total, published }) => (
          <Link key={href} href={href} className="group rounded-xl border border-border-subtle bg-surface p-5 transition hover:border-brand-400">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-400/10 text-brand-400"><Icon className="h-5 w-5" /></span>
            <h2 className="mt-4 text-base font-bold">{title}</h2>
            <p className="mt-1 text-xs text-white/55">{copy}</p>
            <p className="mt-4 flex items-center justify-between text-xs text-white/70"><span>{hydrated ? `${published} published · ${total - published} draft` : "Loading…"}</span><ArrowRight className="h-4 w-4 text-brand-400 transition group-hover:translate-x-0.5" /></p>
          </Link>
        ))}
        <Link href="/admin/pricing" className="group rounded-xl border border-border-subtle bg-surface p-5 transition hover:border-brand-400">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-400/10 text-brand-400"><CircleDollarSign className="h-5 w-5" /></span>
          <h2 className="mt-4 text-base font-bold">Pricing Management</h2>
          <p className="mt-1 text-xs text-white/55">Plans, Examiner top-ups and Exam Elite™</p>
          <p className="mt-4 flex items-center justify-between text-xs text-white/70"><span>{formatAud(plans.semester.priceAud)} Semester · {formatAud(plans.annual.priceAud)} Annual</span><ArrowRight className="h-4 w-4 text-brand-400 transition group-hover:translate-x-0.5" /></p>
        </Link>
        <Link href="/admin/payments" className="group rounded-xl border border-border-subtle bg-surface p-5 transition hover:border-brand-400">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-400/10 text-brand-400"><CircleDollarSign className="h-5 w-5" /></span>
          <h2 className="mt-4 text-base font-bold">Payments</h2>
          <p className="mt-1 text-xs text-white/55">Purchases, receipts and refunds</p>
          <p className="mt-4 flex items-center justify-between text-xs text-white/70"><span>{hydrated ? `${formatAud(stats!.revenue.totalAud)} total · ${stats!.revenue.paidPayments} paid` : "Loading…"}</span><ArrowRight className="h-4 w-4 text-brand-400 transition group-hover:translate-x-1" /></p>
        </Link>
        <Link href="/admin/users" className="group rounded-xl border border-border-subtle bg-surface p-5 transition hover:border-brand-400">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-400/10 text-brand-400"><Users className="h-5 w-5" /></span>
          <h2 className="mt-4 text-base font-bold">User Management</h2>
          <p className="mt-1 text-xs text-white/55">Members, access and account status</p>
          <p className="mt-4 flex items-center justify-between text-xs text-white/70"><span>{hydrated ? `${memberCount} members · ${stats!.faculty.active} active faculty` : "Loading…"}</span><ArrowRight className="h-4 w-4 text-brand-400 transition group-hover:translate-x-0.5" /></p>
        </Link>
      </section>
    </main>
  );
}
