"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CircleDollarSign, FileText, LibraryBig, MessageSquareText, ShieldCheck, Users } from "lucide-react";
import { formatAud, usePricing } from "@/lib/store/pricing";
import { useSessionUser } from "@/app/components/SessionProvider";
import { isPublished, useCollection } from "@/lib/store/content";
import { useHydrated } from "@/lib/store/local";
import { useUsers } from "@/lib/store/users";

export default function AdminDashboardPage() {
  const user = useSessionUser();
  const hydrated = useHydrated();
  const cases = useCollection("cases");
  const articles = useCollection("articles");
  const glossary = useCollection("glossary");
  const toolkit = useCollection("toolkit");
  const testimonials = useCollection("testimonials");
  const users = useUsers();
  const { plans } = usePricing();

  const count = (items: Array<{ status?: "published" | "draft" }>) => ({ total: items.length, published: items.filter(isPublished).length });
  const sections = [
    { href: "/admin/cases", title: "Case Management", copy: "Cases, Gold Standard reports and marking rubrics", icon: FileText, ...count(cases) },
    { href: "/admin/knowledge-base", title: "Knowledge Base Management", copy: "Educational articles", icon: LibraryBig, ...count(articles) },
    { href: "/admin/glossary", title: "Glossary Management", copy: "Terminology and reporting language", icon: BookOpen, ...count(glossary) },
    { href: "/admin/toolkit", title: "Reporting Toolkit Management", copy: "Regional reporting checklists", icon: ShieldCheck, ...count(toolkit) },
    { href: "/admin/testimonials", title: "Testimonial Management", copy: "Approve testimonials shown on the home page", icon: MessageSquareText, ...count(testimonials) },
  ];
  const pendingTestimonials = testimonials.filter((item) => !isPublished(item)).length;
  const draftCases = cases.filter((item) => !isPublished(item)).length;
  const suspended = users.filter((member) => member.status === "suspended").length;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 text-white sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Admin</p>
      <h1 className="mt-2 text-3xl font-bold">Admin Dashboard</h1>
      <p className="mt-1 text-sm text-white/70">Welcome, {user.name}.</p>
      <p className="mt-2 text-sm text-white/60">Manage the cases, learning resources and members of WriteXrayReports.</p>

      <section className="mt-6 grid gap-3 sm:grid-cols-3" aria-label="Summary">
        <div className="rounded-xl border border-border-subtle bg-surface p-5"><p className="text-xs text-white/55">Published cases</p><p className="mt-2 text-3xl font-bold">{hydrated ? count(cases).published : "–"}</p><p className="mt-1 text-[11px] text-white/50">{draftCases} in draft</p></div>
        <div className="rounded-xl border border-border-subtle bg-surface p-5"><p className="text-xs text-white/55">Members</p><p className="mt-2 text-3xl font-bold">{hydrated ? users.length : "–"}</p><p className="mt-1 text-[11px] text-white/50">{suspended} suspended</p></div>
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
        <Link href="/admin/users" className="group rounded-xl border border-border-subtle bg-surface p-5 transition hover:border-brand-400">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-400/10 text-brand-400"><Users className="h-5 w-5" /></span>
          <h2 className="mt-4 text-base font-bold">User Management</h2>
          <p className="mt-1 text-xs text-white/55">Members, access and account status</p>
          <p className="mt-4 flex items-center justify-between text-xs text-white/70"><span>{hydrated ? `${users.length} members` : "Loading…"}</span><ArrowRight className="h-4 w-4 text-brand-400 transition group-hover:translate-x-0.5" /></p>
        </Link>
      </section>
    </main>
  );
}
