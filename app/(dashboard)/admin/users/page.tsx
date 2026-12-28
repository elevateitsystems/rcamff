"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Award, GraduationCap, Plus, Search, ShieldCheck, SquarePen, UserPlus, X, type LucideIcon } from "lucide-react";
import { useSessionUser } from "@/app/components/SessionProvider";
import { DesignationBadge, MemberAvatar } from "@/app/components/ui/Attribution";
import { errorMessage } from "@/lib/api/errors";
import { designations, designationTitle, type Designation } from "@/lib/faculty";
import { usePricing } from "@/lib/store/pricing";
import { formatDate } from "@/lib/progress";
import { Dialog } from "@/app/components/ui/Dialog";
import { grantTokens } from "@/lib/store/payments";
import { createAdmin, createFaculty, deleteFaculty, resendSetupLink, setMemberStatus, updateFaculty, useFaculty, useFacultyCredits, useMembers, type Faculty, type Member } from "@/lib/store/users";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

const designationIcons: Record<Designation, LucideIcon> = {
  "gold-standard-contributor": SquarePen,
  "senior-clinical-reviewer": ShieldCheck,
  "educational-advisor": GraduationCap,
};
const fieldClass = "w-full rounded-lg border border-border-subtle bg-background px-3 py-2.5 text-sm text-white outline-none focus:border-brand-400";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FacultyDraft {
  name: string;
  email: string;
  credentials: string;
  designation: Designation | "";
  founding: boolean;
  active: boolean;
}

/** Founding Faculty overview: the three academic designations and how many members hold each. */
function FacultyOverview({ users, active, onSelect }: { users: Faculty[]; active: Designation | "all"; onSelect: (designation: Designation | "all") => void }) {
  return (
    <section className="mt-6 rounded-xl border border-border-subtle bg-surface px-5 pb-5 pt-6 text-center" aria-label="Founding Faculty">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">WriteXrayReports</p>
      <h2 className="mt-1.5 text-xl font-bold">Founding Faculty</h2>
      <p className="mt-1 text-xs text-white/55">Clinical excellence · Educational integrity</p>
      <div aria-hidden="true" className="mx-auto mt-3 hidden w-2/3 md:block"><div className="mx-auto h-4 w-px bg-white/25" /><div className="relative h-4 border-x border-t border-white/25"><div className="absolute left-1/2 top-0 h-full w-px bg-white/25" /></div></div>
      <div className="mt-4 grid gap-3 md:mt-0 md:grid-cols-3">
        {designations.map((item) => {
          const Icon = designationIcons[item.id];
          const count = users.filter((user) => user.active && user.designation === item.id).length;
          const selected = active === item.id;
          return (
            <button key={item.id} type="button" onClick={() => onSelect(selected ? "all" : item.id)} aria-pressed={selected}
              className={`rounded-xl border px-4 py-5 text-center transition ${selected ? "border-brand-400 bg-brand-400/[0.07]" : "border-border-subtle bg-background hover:border-white/30"}`}>
              <Icon className="mx-auto h-5 w-5 text-brand-400" />
              <p className="mt-2.5 text-sm font-bold text-white">{item.plural}</p>
              <p className="mt-1 text-xs text-white/55">{item.description}</p>
              <p className="mt-3 text-[11px] font-semibold text-brand-300">{count} member{count === 1 ? "" : "s"}{selected ? " · showing" : ""}</p>
            </button>
          );
        })}
      </div>
      <p className="mt-5 border-t border-border-subtle pt-4 text-xs text-white/50">Supporting the Gold Standard Reporting Panel and the wider educational platform.</p>
    </section>
  );
}

export default function AdminUsersPage() {
  const currentUser = useSessionUser();
  const membersQuery = useMembers();
  const facultyQuery = useFaculty();
  const members = useMemo(() => membersQuery.data ?? [], [membersQuery.data]);
  const faculty = useMemo(() => facultyQuery.data ?? [], [facultyQuery.data]);
  const { plans } = usePricing();
  const me = members.find((member) => member.id === currentUser.id);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "student" | "admin" | "suspended">("all");
  const [facultyQueryText, setFacultyQueryText] = useState("");
  const [designationFilter, setDesignationFilter] = useState<Designation | "all" | "none">("all");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<{ id: string | null; draft: FacultyDraft } | null>(null);
  const [drawerError, setDrawerError] = useState("");
  const [busy, setBusy] = useState(false);
  const [addingAdmin, setAddingAdmin] = useState(false);
  const [adminDraft, setAdminDraft] = useState({ name: "", email: "" });
  const [adjusting, setAdjusting] = useState<Member | null>(null);
  const [adjustment, setAdjustment] = useState({ amount: "1", reason: "" });
  const [adjustError, setAdjustError] = useState("");

  const visibleMembers = useMemo(() => members.filter((member) => {
    if (filter === "suspended" ? member.status !== "suspended" : filter !== "all" && member.role !== filter) return false;
    return !query.trim() || `${member.name} ${member.email}`.toLowerCase().includes(query.trim().toLowerCase());
  }), [filter, members, query]);

  const visibleFaculty = useMemo(() => faculty.filter((member) => {
    if (designationFilter === "none" ? !!member.designation : designationFilter !== "all" && member.designation !== designationFilter) return false;
    return !facultyQueryText.trim() || `${member.name} ${member.email ?? ""} ${member.credentials} ${designationTitle(member)}`.toLowerCase().includes(facultyQueryText.trim().toLowerCase());
  }), [designationFilter, faculty, facultyQueryText]);

  const report = (message: string) => { setError(""); setNotice(message); };
  const fail = (reason: unknown, fallback: string) => { setNotice(""); setError(errorMessage(reason, fallback)); };

  const openAdjust = (member: Member) => { setAdjusting(member); setAdjustment({ amount: "1", reason: "" }); setAdjustError(""); };
  const submitAdjust = async () => {
    if (!adjusting || busy) return;
    const amount = Number(adjustment.amount);
    const reason = adjustment.reason.trim();
    if (!Number.isInteger(amount) || amount === 0 || Math.abs(amount) > 100) return setAdjustError("Enter a whole number of attempts between -100 and 100 (not 0).");
    if (!reason) return setAdjustError("Add a short reason — it appears in the member's billing history.");
    setBusy(true);
    setAdjustError("");
    try {
      const result = await grantTokens(adjusting.id, amount, reason);
      report(`${adjusting.name}: ${amount > 0 ? "+" : ""}${amount} Examiner attempt${Math.abs(amount) === 1 ? "" : "s"} (${result.remaining} remaining).`);
      setAdjusting(null);
    } catch (reason) {
      setAdjustError(errorMessage(reason, "The attempts couldn't be adjusted. Please try again."));
    } finally {
      setBusy(false);
    }
  };

  const toggleStatus = async (member: Member) => {
    const status = member.status === "active" ? "suspended" : "active";
    if (status === "suspended" && !window.confirm(`Suspend ${member.name}? They are signed out everywhere and lose access until reactivated.`)) return;
    try {
      await setMemberStatus(member.id, status);
      report(`${member.name} ${status === "active" ? "reactivated" : "suspended"}.`);
    } catch (reason) {
      fail(reason, "The member's status couldn't be changed.");
    }
  };

  const sendSetupLink = async (member: Member) => {
    try {
      await resendSetupLink(member.id);
      report(`A new setup link was sent to ${member.email}.`);
    } catch (reason) {
      fail(reason, "The setup link couldn't be sent.");
    }
  };

  const addAdmin = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    if (!adminDraft.name.trim()) return setError("Enter the new admin's name.");
    if (!emailPattern.test(adminDraft.email.trim())) return setError("Enter a valid email address.");
    setBusy(true);
    try {
      const member = await createAdmin(adminDraft.name.trim(), adminDraft.email.trim().toLowerCase());
      report(`${member.name} added as an admin. They'll receive an email link to choose their password.`);
      setAddingAdmin(false);
      setAdminDraft({ name: "", email: "" });
    } catch (reason) {
      fail(reason, "The admin couldn't be added.");
    } finally {
      setBusy(false);
    }
  };

  const openFaculty = (member: Faculty | null) => {
    setDrawerError("");
    setEditing(member
      ? { id: member.id, draft: { name: member.name, email: member.email ?? "", credentials: member.credentials ?? "", designation: member.designation ?? "", founding: !!member.founding, active: member.active } }
      : { id: null, draft: { name: "", email: "", credentials: "", designation: "", founding: false, active: true } });
  };
  const setDraft = (changes: Partial<FacultyDraft>) => setEditing((current) => (current ? { ...current, draft: { ...current.draft, ...changes } } : current));
  const selected = editing?.id ? faculty.find((member) => member.id === editing.id) : undefined;
  const credits = useFacultyCredits(editing?.id ?? null);

  const saveFaculty = async () => {
    if (!editing || busy) return;
    const { draft } = editing;
    const name = draft.name.trim();
    const email = draft.email.trim().toLowerCase();
    if (!name) return setDrawerError("Name is required.");
    if (email && !emailPattern.test(email)) return setDrawerError("Enter a valid email address, or leave it empty.");
    const body = { name, email: email || null, credentials: draft.credentials.trim(), designation: draft.designation || null, founding: !!draft.designation && draft.founding };
    setBusy(true);
    setDrawerError("");
    try {
      const saved = editing.id ? await updateFaculty(editing.id, { ...body, active: draft.active }) : await createFaculty(body);
      report(`${saved.name} ${editing.id ? "updated" : "added to the faculty"}${saved.designation ? ` · ${designationTitle(saved)}` : ""}.`);
      setEditing(null);
    } catch (reason) {
      setDrawerError(errorMessage(reason, "The faculty member couldn't be saved."));
    } finally {
      setBusy(false);
    }
  };

  const removeFaculty = async () => {
    if (!selected || busy) return;
    if (!window.confirm(`Delete ${selected.name}? This only works when they aren't credited on any case — otherwise set them inactive.`)) return;
    setBusy(true);
    try {
      await deleteFaculty(selected.id);
      report(`${selected.name} deleted.`);
      setEditing(null);
    } catch (reason) {
      setDrawerError(errorMessage(reason, "The faculty member couldn't be deleted. Set them inactive instead."));
    } finally {
      setBusy(false);
    }
  };

  const loadError = (!!membersQuery.error && !membersQuery.data) || (!!facultyQuery.error && !facultyQuery.data);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 text-white sm:px-6 lg:px-8">
      <Link href="/admin/dashboard" className="inline-flex items-center gap-2 text-xs font-semibold text-brand-400"><ArrowLeft className="h-4 w-4" /> Admin Dashboard</Link>
      <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Admin · Users</p>
          <h1 className="mt-2 text-3xl font-bold">User Management</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/60">Review member accounts and their access, and manage the faculty credited on cases. Suspended members are signed out and blocked until reactivated.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {me?.superAdmin && <button type="button" onClick={() => { setAddingAdmin((open) => !open); setError(""); }} className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border-subtle px-4 py-2.5 text-xs font-semibold text-white/80 hover:border-brand-400"><UserPlus className="h-4 w-4" /> Add admin</button>}
          <button type="button" onClick={() => openFaculty(null)} className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-xs font-bold text-background hover:brightness-110"><Plus className="h-4 w-4" /> Add faculty member</button>
        </div>
      </div>
      {notice && <p role="status" className="mt-5 rounded-lg border border-brand-400/30 bg-brand-400/10 px-4 py-2.5 text-xs text-brand-300">{notice}</p>}
      {error && <p role="alert" className="mt-5 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200">{error}</p>}
      {loadError && <p role="alert" className="mt-5 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200">{errorMessage(membersQuery.error ?? facultyQuery.error, "We couldn't load the members.")} <button type="button" onClick={() => { membersQuery.refetch(); facultyQuery.refetch(); }} className="font-semibold underline">Try again</button></p>}

      {addingAdmin && (
        <form onSubmit={addAdmin} className="mt-5 grid gap-3 rounded-xl border border-border-subtle bg-surface p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end" noValidate>
          <label className="block"><span className="mb-1.5 block text-xs font-semibold text-white/80">Name</span><input value={adminDraft.name} onChange={(event) => setAdminDraft((current) => ({ ...current, name: event.target.value }))} maxLength={120} className={fieldClass} /></label>
          <label className="block"><span className="mb-1.5 block text-xs font-semibold text-white/80">Email</span><input type="email" value={adminDraft.email} onChange={(event) => setAdminDraft((current) => ({ ...current, email: event.target.value }))} maxLength={254} className={fieldClass} /></label>
          <button type="submit" disabled={busy} className="h-[42px] rounded-lg bg-brand-500 px-4 text-xs font-bold text-background disabled:opacity-50">{busy ? "Adding…" : "Send invitation"}</button>
          <p className="text-[11px] text-white/45 sm:col-span-3">The new admin gets an email link (valid 72 hours) to choose their own password. Students sign up themselves.</p>
        </form>
      )}

      <h2 className="mt-8 text-lg font-bold">Member accounts</h2>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or email…" aria-label="Search members" className={`${fieldClass} pl-9`} /></label>
        <select value={filter} onChange={(event) => setFilter(event.target.value as typeof filter)} aria-label="Filter by role" className={`${fieldClass} sm:w-44`}><option value="all">All members</option><option value="student">Students</option><option value="admin">Admins</option><option value="suspended">Suspended</option></select>
      </div>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border-subtle bg-surface">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="border-b border-border-subtle text-[10px] uppercase tracking-wider text-white/50"><tr><th className="px-3 py-3">Member</th><th className="px-3 py-3">Role · Access</th><th className="px-3 py-3">Activity</th><th className="px-3 py-3">Status</th><th className="px-3 py-3 text-right">Actions</th></tr></thead>
          <tbody className="divide-y divide-border-subtle">
            {membersQuery.loading ? <tr><td colSpan={5} className="px-3 py-6 text-center"><BrandLoader variant="inline" label="Loading" /></td></tr> : visibleMembers.length === 0 ? <tr><td colSpan={5} className="px-3 py-8 text-center text-xs text-white/50">No members match.</td></tr> : visibleMembers.map((member) => (
              <tr key={member.id} className="align-middle">
                <td className="px-3 py-3"><div className="flex items-center gap-3"><MemberAvatar member={{ name: member.name }} size="sm" /><div className="min-w-0"><p className="font-semibold">{member.name}</p><p className="max-w-[260px] truncate text-[11px] text-white/55" title={member.email}>{member.email}</p></div></div></td>
                <td className="whitespace-nowrap px-3 py-3 text-[11px] leading-5 text-white/70">{member.role === "admin" ? (member.superAdmin ? "Super admin" : "Admin") : "Student"}<br /><span className="text-white/50">{(plans[member.plan] ?? plans.free).name}</span></td>
                <td className="whitespace-nowrap px-3 py-3 text-[11px] leading-5 text-white/70">Joined {formatDate(member.joinedAt)}<br /><span className="text-white/50">{member.lastActiveAt ? `Active ${formatDate(member.lastActiveAt)}` : member.canSignIn ? "Not signed in yet" : "Invitation pending"}</span></td>
                <td className="px-3 py-3"><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${member.status === "active" ? "bg-brand-400/15 text-brand-300" : "bg-red-500/15 text-red-300"}`}>{member.status === "active" ? "Active" : "Suspended"}</span></td>
                <td className="px-3 py-3 text-right"><div className="flex items-center justify-end gap-1">{member.role === "student" && <button type="button" onClick={() => openAdjust(member)} className="rounded-md px-3 py-1.5 text-[11px] font-semibold text-white/75 hover:bg-white/5">Attempts</button>}{me?.superAdmin && member.role === "admin" && !member.canSignIn && member.status === "active" && <button type="button" onClick={() => sendSetupLink(member)} className="rounded-md px-3 py-1.5 text-[11px] font-semibold text-white/75 hover:bg-white/5">Resend link</button>}{member.id === currentUser.id ? <span className="px-3 py-1.5 text-[11px] text-white/40">You</span> : (member.role === "admin" && !me?.superAdmin) ? <span className="px-3 py-1.5 text-[11px] text-white/40" title="Only a super admin can suspend admins">—</span> : <button type="button" onClick={() => toggleStatus(member)} className={`rounded-md px-3 py-1.5 text-[11px] font-semibold ${member.status === "active" ? "text-red-300 hover:bg-red-500/10" : "text-brand-300 hover:bg-white/5"}`}>{member.status === "active" ? "Suspend" : "Reactivate"}</button>}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[11px] text-white/45">{members.length} accounts · {members.filter((member) => member.status === "suspended").length} suspended.</p>

      <h2 className="mt-10 text-lg font-bold">Faculty</h2>
      <p className="mt-1 text-xs text-white/55">Contributors, reviewers and advisors credited on cases. Faculty records don&apos;t sign in.</p>
      {!facultyQuery.loading && <FacultyOverview users={faculty} active={designationFilter === "none" ? "all" : designationFilter} onSelect={setDesignationFilter} />}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" /><input value={facultyQueryText} onChange={(event) => setFacultyQueryText(event.target.value)} placeholder="Search by name, email, post-nominals or designation…" aria-label="Search faculty" className={`${fieldClass} pl-9`} /></label>
        <select value={designationFilter} onChange={(event) => setDesignationFilter(event.target.value as typeof designationFilter)} aria-label="Filter by designation" className={`${fieldClass} sm:w-60`}><option value="all">All designations</option>{designations.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}<option value="none">No designation</option></select>
      </div>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border-subtle bg-surface">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="border-b border-border-subtle text-[10px] uppercase tracking-wider text-white/50"><tr><th className="px-3 py-3">Faculty member</th><th className="px-3 py-3">Designation</th><th className="px-3 py-3">Cases</th><th className="px-3 py-3">Status</th><th className="px-3 py-3 text-right">Actions</th></tr></thead>
          <tbody className="divide-y divide-border-subtle">
            {facultyQuery.loading ? <tr><td colSpan={5} className="px-3 py-6 text-center"><BrandLoader variant="inline" label="Loading" /></td></tr> : visibleFaculty.length === 0 ? <tr><td colSpan={5} className="px-3 py-8 text-center text-xs text-white/50">No faculty match.</td></tr> : visibleFaculty.map((member) => (
              <tr key={member.id} className="align-middle">
                <td className="px-3 py-3"><div className="flex items-center gap-3"><MemberAvatar member={member} size="sm" /><div className="min-w-0"><p className="font-semibold">{member.name}</p><p className="max-w-[260px] truncate text-[11px] text-white/55">{[member.credentials, member.email].filter(Boolean).join(" · ") || "—"}</p></div></div></td>
                <td className="px-3 py-3"><DesignationBadge member={member} /></td>
                <td className="px-3 py-3 text-xs text-white/70">{member.caseCount}</td>
                <td className="px-3 py-3"><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${member.active ? "bg-brand-400/15 text-brand-300" : "bg-white/10 text-white/60"}`}>{member.active ? "Active" : "Inactive"}</span></td>
                <td className="px-3 py-3 text-right"><button type="button" onClick={() => openFaculty(member)} className="rounded-md px-3 py-1.5 text-[11px] font-semibold text-white/80 hover:bg-white/5 hover:text-white">Manage</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[11px] text-white/45">{faculty.length} faculty · {faculty.filter((member) => member.designation).length} with a designation · {faculty.filter((member) => !member.active).length} inactive.</p>

      {editing && (
        <div role="dialog" aria-modal="true" aria-label={editing.id ? "Faculty member" : "Add faculty member"} className="fixed inset-0 z-50 flex justify-end bg-black/60" onClick={() => setEditing(null)}>
          <div className="flex h-full w-full max-w-xl flex-col border-l border-border-subtle bg-surface" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4"><h2 className="text-lg font-bold">{editing.id ? "Faculty member" : "Add faculty member"}</h2><button type="button" onClick={() => setEditing(null)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-md hover:bg-white/5"><X className="h-4 w-4" /></button></div>
            <form className="flex-1 space-y-5 overflow-y-auto px-6 py-5" onSubmit={(event) => { event.preventDefault(); saveFaculty(); }}>
              {drawerError && <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">{drawerError}</p>}
              {selected && (
                <div className="flex items-center gap-4 rounded-xl border border-border-subtle bg-background p-4">
                  <MemberAvatar member={{ name: editing.draft.name || selected.name, designation: editing.draft.designation || null }} size="lg" />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">{editing.draft.name || selected.name}</p>
                    <p className="text-xs text-white/55">Added {formatDate(selected.createdAt)} · {selected.caseCount} case{selected.caseCount === 1 ? "" : "s"}</p>
                    <DesignationBadge member={{ designation: editing.draft.designation || null, founding: editing.draft.founding }} className="mt-2" />
                  </div>
                </div>
              )}
              <div className="grid gap-4">
                <label className="block"><span className="mb-1.5 block text-xs font-semibold text-white/80">Full name<span className="text-brand-400"> *</span></span><input value={editing.draft.name} onChange={(event) => setDraft({ name: event.target.value })} maxLength={120} placeholder="e.g. Dr. Jane Smith" className={fieldClass} /></label>
                <label className="block"><span className="mb-1.5 block text-xs font-semibold text-white/80">Email <span className="font-normal text-white/45">— optional</span></span><input type="email" value={editing.draft.email} onChange={(event) => setDraft({ email: event.target.value })} maxLength={254} placeholder="name@institution.edu.au" className={fieldClass} /></label>
                <label className="block"><span className="mb-1.5 block text-xs font-semibold text-white/80">Post-nominals</span><input value={editing.draft.credentials} onChange={(event) => setDraft({ credentials: event.target.value })} maxLength={160} placeholder="e.g. BMedSc (Hons), DACBR" className={fieldClass} /></label>
              </div>
              <fieldset>
                <legend className="mb-2 text-xs font-semibold text-white/80">Academic designation</legend>
                <div className="grid gap-2">
                  {[{ id: "" as const, label: "No designation", description: "Remove any designation from this member." }, ...designations].map((item) => {
                    const isSelected = editing.draft.designation === item.id;
                    const Icon = item.id ? designationIcons[item.id] : X;
                    return (
                      <label key={item.id || "none"} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition ${isSelected ? "border-brand-400 bg-brand-400/[0.07]" : "border-border-subtle bg-background hover:border-white/30"}`}>
                        <input type="radio" name="designation" value={item.id} checked={isSelected} onChange={() => setDraft({ designation: item.id, founding: item.id ? editing.draft.founding : false })} className="sr-only" />
                        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${isSelected ? "bg-brand-400/15 text-brand-300" : "bg-white/5 text-white/50"}`}><Icon className="h-4 w-4" /></span>
                        <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{item.label}</span><span className="block text-[11px] text-white/50">{item.description}</span></span>
                        <span className={`h-4 w-4 shrink-0 rounded-full border-2 ${isSelected ? "border-brand-400 bg-brand-400 shadow-[inset_0_0_0_3px_var(--color-surface)]" : "border-white/30"}`} aria-hidden="true" />
                      </label>
                    );
                  })}
                </div>
                <label className={`mt-3 flex items-center gap-2.5 text-xs ${editing.draft.designation ? "text-white/80" : "text-white/35"}`}>
                  <input type="checkbox" checked={editing.draft.founding} disabled={!editing.draft.designation} onChange={(event) => setDraft({ founding: event.target.checked })} className="h-4 w-4 accent-[#2eb5a1]" />
                  Founding member — shown as “Founding {designations.find((item) => item.id === editing.draft.designation)?.label ?? "…"}”
                </label>
              </fieldset>
              {editing.id && (
                <label className="flex items-center gap-2.5 text-xs text-white/80"><input type="checkbox" checked={editing.draft.active} onChange={(event) => setDraft({ active: event.target.checked })} className="h-4 w-4 accent-[#2eb5a1]" /> Active — available in the contributor / reviewer picker (existing case credits stay either way)</label>
              )}
              {editing.id && (
                <div>
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/80"><Award className="h-4 w-4 text-amber-300" /> Credited on cases</p>
                  {credits.loading ? <BrandLoader variant="inline" label="Loading" /> : credits.data?.length ? <ul className="space-y-1.5">{credits.data.map((item) => <li key={`${item.id}-${item.as}`} className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-background px-3 py-2 text-xs"><span className="min-w-0 truncate"><b className="text-brand-300">{item.code}</b> · {item.title}{item.status === "draft" ? " (draft)" : ""}</span><span className="shrink-0 text-white/50">{item.as === "contributor" ? "Contributor" : "Reviewer"}</span></li>)}</ul> : <p className="text-xs text-white/45">Not credited on any case yet. Assign faculty from Case Management.</p>}
                </div>
              )}
            </form>
            <div className="flex items-center justify-between gap-2 border-t border-border-subtle px-6 py-4">
              {selected ? <button type="button" onClick={removeFaculty} disabled={busy || selected.caseCount > 0} title={selected.caseCount > 0 ? "Credited on cases — set inactive instead" : undefined} className="rounded-lg px-3 py-2.5 text-xs font-semibold text-red-300 hover:bg-red-500/10 disabled:opacity-40">Delete</button> : <span />}
              <div className="flex gap-2">
                <button type="button" onClick={() => setEditing(null)} className="rounded-lg border border-border-subtle px-4 py-2.5 text-xs font-semibold">Cancel</button>
                <button type="button" onClick={saveFaculty} disabled={busy} className="rounded-lg bg-brand-500 px-4 py-2.5 text-xs font-bold text-background disabled:opacity-50">{busy ? "Saving…" : editing.id ? "Save changes" : "Add faculty member"}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Dialog
        open={!!adjusting}
        onClose={() => (busy ? undefined : setAdjusting(null))}
        title="Adjust Examiner attempts"
        description={adjusting ? <>Add or remove Examiner attempts for <b>{adjusting.name}</b>. Use a positive number to add and a negative number to remove; the balance can&apos;t go below zero.</> : undefined}
        footer={<><button type="button" onClick={() => setAdjusting(null)} disabled={busy} className="rounded-lg border border-border-subtle px-4 py-2 text-xs font-semibold text-white/80 disabled:opacity-50">Cancel</button><button type="button" onClick={submitAdjust} disabled={busy} className="rounded-lg bg-brand-500 px-4 py-2 text-xs font-bold text-background hover:brightness-110 disabled:opacity-50">{busy ? "Saving…" : "Apply adjustment"}</button></>}
      >
        <div className="space-y-3">
          <label className="block"><span className="mb-1.5 block text-xs font-semibold text-white/80">Attempts (-100 to 100)</span><input type="number" step={1} min={-100} max={100} value={adjustment.amount} onChange={(event) => setAdjustment((current) => ({ ...current, amount: event.target.value }))} className={fieldClass} /></label>
          <label className="block"><span className="mb-1.5 block text-xs font-semibold text-white/80">Reason</span><input value={adjustment.reason} maxLength={160} onChange={(event) => setAdjustment((current) => ({ ...current, reason: event.target.value }))} placeholder="e.g. Goodwill credit after a technical issue" className={fieldClass} /></label>
          {adjustError && <p role="alert" className="text-xs text-red-200">{adjustError}</p>}
        </div>
      </Dialog>
    </main>
  );
}
