"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Award, GraduationCap, Plus, Search, ShieldCheck, SquarePen, X, type LucideIcon } from "lucide-react";
import { useSessionUser } from "@/app/components/SessionProvider";
import { DesignationBadge, MemberAvatar } from "@/app/components/ui/Attribution";
import { designations, designationTitle, type Designation } from "@/lib/faculty";
import { usePricing } from "@/lib/store/pricing";
import { formatDate } from "@/lib/progress";
import { useCollection } from "@/lib/store/content";
import { useHydrated } from "@/lib/store/local";
import { createMember, saveUsers, updateMember, useUsers, type UserRecord } from "@/lib/store/users";

const designationIcons: Record<Designation, LucideIcon> = {
  "gold-standard-contributor": SquarePen,
  "senior-clinical-reviewer": ShieldCheck,
  "educational-advisor": GraduationCap,
};
const roleLabels: Record<UserRecord["role"], string> = { student: "Student", educator: "Faculty", admin: "Admin" };
const fieldClass = "w-full rounded-lg border border-border-subtle bg-background px-3 py-2.5 text-sm text-white outline-none focus:border-brand-400";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Draft {
  name: string;
  email: string;
  role: UserRecord["role"];
  credentials: string;
  designation: Designation | "";
  founding: boolean;
}

/** Founding Faculty overview: the three academic designations and how many members hold each. */
function FacultyOverview({ users, active, onSelect }: { users: UserRecord[]; active: Designation | "all"; onSelect: (designation: Designation | "all") => void }) {
  return (
    <section className="mt-6 rounded-xl border border-border-subtle bg-surface px-5 pb-5 pt-6 text-center" aria-label="Founding Faculty">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">WriteXrayReports</p>
      <h2 className="mt-1.5 text-xl font-bold">Founding Faculty</h2>
      <p className="mt-1 text-xs text-white/55">Clinical excellence · Educational integrity</p>
      <div aria-hidden="true" className="mx-auto mt-3 hidden w-2/3 md:block"><div className="mx-auto h-4 w-px bg-white/25" /><div className="relative h-4 border-x border-t border-white/25"><div className="absolute left-1/2 top-0 h-full w-px bg-white/25" /></div></div>
      <div className="mt-4 grid gap-3 md:mt-0 md:grid-cols-3">
        {designations.map((item) => {
          const Icon = designationIcons[item.id];
          const count = users.filter((user) => user.designation === item.id).length;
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
  const hydrated = useHydrated();
  const users = useUsers();
  const cases = useCollection("cases");
  const { plans } = usePricing();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "student" | "educator" | "admin" | "suspended">("all");
  const [designationFilter, setDesignationFilter] = useState<Designation | "all" | "none">("all");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<{ id: string | null; draft: Draft } | null>(null);
  const [error, setError] = useState("");

  const visible = useMemo(() => users.filter((user) => {
    if (filter === "suspended" ? user.status !== "suspended" : filter !== "all" && user.role !== filter) return false;
    if (designationFilter === "none" ? !!user.designation : designationFilter !== "all" && user.designation !== designationFilter) return false;
    return !query.trim() || `${user.name} ${user.email} ${user.credentials ?? ""} ${designationTitle(user)}`.toLowerCase().includes(query.trim().toLowerCase());
  }), [designationFilter, filter, query, users]);

  const toggleStatus = (id: string) => {
    const target = users.find((user) => user.id === id);
    if (!target) return;
    const status = target.status === "active" ? "suspended" : "active";
    if (status === "suspended" && !window.confirm(`Suspend ${target.name}? They will lose access until reactivated.`)) return;
    saveUsers(users.map((user) => (user.id === id ? { ...user, status } : user)));
    setNotice(`${target.name} ${status === "active" ? "reactivated" : "suspended"}.`);
  };

  const openMember = (user: UserRecord | null) => {
    setError("");
    setEditing(user
      ? { id: user.id, draft: { name: user.name, email: user.email, role: user.role, credentials: user.credentials ?? "", designation: user.designation ?? "", founding: !!user.founding } }
      : { id: null, draft: { name: "", email: "", role: "educator", credentials: "", designation: "", founding: false } });
  };

  const member = editing?.id ? users.find((user) => user.id === editing.id) : undefined;
  const credited = member ? cases.filter((item) => item.contributorId === member.id || item.reviewerId === member.id) : [];
  const setDraft = (changes: Partial<Draft>) => setEditing((current) => (current ? { ...current, draft: { ...current.draft, ...changes } } : current));

  const save = () => {
    if (!editing) return;
    const { draft } = editing;
    const name = draft.name.trim();
    const email = draft.email.trim().toLowerCase();
    if (!name) return setError("Name is required.");
    if (!emailPattern.test(email)) return setError("Enter a valid email address.");
    if (users.some((user) => user.id !== editing.id && user.email.toLowerCase() === email)) return setError("Another member already uses this email address.");
    const faculty = draft.role !== "student";
    const changes = { credentials: draft.credentials.trim() || undefined, designation: faculty && draft.designation ? draft.designation : undefined, founding: faculty && !!draft.designation && draft.founding ? true : undefined };
    if (editing.id) {
      // Names and emails of sign-in accounts come from the account itself; faculty records are edited here.
      updateMember(editing.id, member?.role === "educator" ? { ...changes, name, email } : changes);
      setNotice(`${name} updated${changes.designation ? ` · ${designationTitle(changes)}` : faculty ? " · no designation" : ""}.`);
    } else {
      createMember({ name, email, role: draft.role, ...changes });
      setNotice(`${name} added to the faculty${changes.designation ? ` as ${designationTitle(changes)}` : ""}.`);
    }
    setEditing(null);
  };

  const editableIdentity = !editing?.id || member?.role === "educator";

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 text-white sm:px-6 lg:px-8">
      <Link href="/admin/dashboard" className="inline-flex items-center gap-2 text-xs font-semibold text-brand-400"><ArrowLeft className="h-4 w-4" /> Admin Dashboard</Link>
      <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Admin · Users</p>
          <h1 className="mt-2 text-3xl font-bold">User Management</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/60">Review members, their access and activity, and assign academic designations to faculty. Suspended members are blocked from the platform until reactivated.</p>
        </div>
        <button type="button" onClick={() => openMember(null)} className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-xs font-bold text-background hover:brightness-110"><Plus className="h-4 w-4" /> Add faculty member</button>
      </div>
      {notice && <p role="status" className="mt-5 rounded-lg border border-brand-400/30 bg-brand-400/10 px-4 py-2.5 text-xs text-brand-300">{notice}</p>}

      {hydrated && <FacultyOverview users={users} active={designationFilter === "none" ? "all" : designationFilter} onSelect={setDesignationFilter} />}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, email, post-nominals or designation…" aria-label="Search users" className={`${fieldClass} pl-9`} /></label>
        <select value={filter} onChange={(event) => setFilter(event.target.value as typeof filter)} aria-label="Filter by role" className={`${fieldClass} sm:w-44`}><option value="all">All members</option><option value="student">Students</option><option value="educator">Faculty</option><option value="admin">Admins</option><option value="suspended">Suspended</option></select>
        <select value={designationFilter} onChange={(event) => setDesignationFilter(event.target.value as typeof designationFilter)} aria-label="Filter by designation" className={`${fieldClass} sm:w-60`}><option value="all">All designations</option>{designations.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}<option value="none">No designation</option></select>
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-border-subtle bg-surface">
        <table className="w-full min-w-[880px] text-left text-sm">
          <thead className="border-b border-border-subtle text-[10px] uppercase tracking-wider text-white/50"><tr><th className="px-3 py-3">Member</th><th className="px-3 py-3">Role · Access</th><th className="px-3 py-3">Designation</th><th className="px-3 py-3">Activity</th><th className="px-3 py-3">Status</th><th className="px-3 py-3 text-right">Actions</th></tr></thead>
          <tbody className="divide-y divide-border-subtle">
            {!hydrated ? <tr><td colSpan={6} className="px-4 py-8 text-center text-xs text-white/50">Loading…</td></tr> : visible.length === 0 ? <tr><td colSpan={6} className="px-4 py-8 text-center text-xs text-white/50">No members match.</td></tr> : visible.map((user) => (
              <tr key={user.id} className="align-middle">
                <td className="px-3 py-3"><div className="flex items-center gap-3"><MemberAvatar member={user} size="sm" /><div className="min-w-0"><p className="font-semibold">{user.name}</p><p className="max-w-[200px] truncate text-[11px] text-white/55" title={`${user.credentials ? `${user.credentials} · ` : ""}${user.email}`}>{user.credentials ? `${user.credentials} · ` : ""}{user.email}</p></div></div></td>
                <td className="whitespace-nowrap px-3 py-3 text-[11px] leading-5 text-white/70">{roleLabels[user.role]}<br /><span className="text-white/50">{(plans[user.plan] ?? plans.free).name}</span></td>
                <td className="px-3 py-3">{user.role === "student" ? <span className="text-[11px] text-white/35">—</span> : <DesignationBadge member={user} />}</td>
                <td className="whitespace-nowrap px-3 py-3 text-[11px] leading-5 text-white/70">Joined {formatDate(user.joinedAt)}<br /><span className="text-white/50">Active {formatDate(user.lastActiveAt)}</span></td>
                <td className="px-3 py-3"><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${user.status === "active" ? "bg-brand-400/15 text-brand-300" : "bg-red-500/15 text-red-300"}`}>{user.status === "active" ? "Active" : "Suspended"}</span></td>
                <td className="px-3 py-3"><div className="flex justify-end gap-1">
                  <button type="button" onClick={() => openMember(user)} className="rounded-md px-3 py-1.5 text-[11px] font-semibold text-white/80 hover:bg-white/5 hover:text-white">Manage</button>
                  {user.id === currentUser.id ? <span className="px-3 py-1.5 text-[11px] text-white/40">You</span> : <button type="button" onClick={() => toggleStatus(user.id)} className={`rounded-md px-3 py-1.5 text-[11px] font-semibold ${user.status === "active" ? "text-red-300 hover:bg-red-500/10" : "text-brand-300 hover:bg-white/5"}`}>{user.status === "active" ? "Suspend" : "Reactivate"}</button>}
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[11px] text-white/45">{users.length} members · {users.filter((user) => user.designation).length} with a designation · {users.filter((user) => user.status === "suspended").length} suspended.</p>

      {editing && (
        <div role="dialog" aria-modal="true" aria-label={editing.id ? "Member details" : "Add faculty member"} className="fixed inset-0 z-50 flex justify-end bg-black/60" onClick={() => setEditing(null)}>
          <div className="flex h-full w-full max-w-xl flex-col border-l border-border-subtle bg-surface" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4"><h2 className="text-lg font-bold">{editing.id ? "Member details" : "Add faculty member"}</h2><button type="button" onClick={() => setEditing(null)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-md hover:bg-white/5"><X className="h-4 w-4" /></button></div>
            <form className="flex-1 space-y-5 overflow-y-auto px-6 py-5" onSubmit={(event) => { event.preventDefault(); save(); }}>
              {error && <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">{error}</p>}

              {member && (
                <div className="flex items-center gap-4 rounded-xl border border-border-subtle bg-background p-4">
                  <MemberAvatar member={{ name: editing.draft.name, designation: editing.draft.designation || undefined }} size="lg" />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">{editing.draft.name}</p>
                    <p className="text-xs text-white/55">{roleLabels[member.role]} · Joined {formatDate(member.joinedAt)} · Last active {formatDate(member.lastActiveAt)}</p>
                    {member.role !== "student" && <DesignationBadge member={{ designation: editing.draft.designation || undefined, founding: editing.draft.founding }} className="mt-2" />}
                  </div>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2"><span className="mb-1.5 block text-xs font-semibold text-white/80">Full name<span className="text-brand-400"> *</span></span><input value={editing.draft.name} disabled={!editableIdentity} onChange={(event) => setDraft({ name: event.target.value })} placeholder="e.g. Dr. Jane Smith" className={`${fieldClass} disabled:opacity-60`} /></label>
                <label className="block sm:col-span-2"><span className="mb-1.5 block text-xs font-semibold text-white/80">Email<span className="text-brand-400"> *</span></span><input type="email" value={editing.draft.email} disabled={!editableIdentity} onChange={(event) => setDraft({ email: event.target.value })} placeholder="name@institution.edu.au" className={`${fieldClass} disabled:opacity-60`} />{!editableIdentity && <span className="mt-1 block text-[11px] text-white/45">Name and email belong to this member&apos;s sign-in account.</span>}</label>
                {!editing.id && <label className="block"><span className="mb-1.5 block text-xs font-semibold text-white/80">Role</span><select value={editing.draft.role} onChange={(event) => setDraft({ role: event.target.value as UserRecord["role"] })} className={fieldClass}><option value="educator">Faculty</option><option value="admin">Admin</option></select></label>}
                <label className={`block ${editing.id ? "sm:col-span-2" : ""}`}><span className="mb-1.5 block text-xs font-semibold text-white/80">Post-nominals</span><input value={editing.draft.credentials} onChange={(event) => setDraft({ credentials: event.target.value })} placeholder="e.g. BMedSc (Hons), DACBR" className={fieldClass} /></label>
              </div>

              {(editing.draft.role !== "student") ? (
                <fieldset>
                  <legend className="mb-2 text-xs font-semibold text-white/80">Academic designation</legend>
                  <div className="grid gap-2">
                    {[{ id: "" as const, label: "No designation", description: "Remove any designation from this member." }, ...designations].map((item) => {
                      const selected = editing.draft.designation === item.id;
                      const Icon = item.id ? designationIcons[item.id] : X;
                      return (
                        <label key={item.id || "none"} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition ${selected ? "border-brand-400 bg-brand-400/[0.07]" : "border-border-subtle bg-background hover:border-white/30"}`}>
                          <input type="radio" name="designation" value={item.id} checked={selected} onChange={() => setDraft({ designation: item.id, founding: item.id ? editing.draft.founding : false })} className="sr-only" />
                          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${selected ? "bg-brand-400/15 text-brand-300" : "bg-white/5 text-white/50"}`}><Icon className="h-4 w-4" /></span>
                          <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{item.label}</span><span className="block text-[11px] text-white/50">{item.description}</span></span>
                          <span className={`h-4 w-4 shrink-0 rounded-full border-2 ${selected ? "border-brand-400 bg-brand-400 shadow-[inset_0_0_0_3px_var(--color-surface)]" : "border-white/30"}`} aria-hidden="true" />
                        </label>
                      );
                    })}
                  </div>
                  <label className={`mt-3 flex items-center gap-2.5 text-xs ${editing.draft.designation ? "text-white/80" : "text-white/35"}`}>
                    <input type="checkbox" checked={editing.draft.founding} disabled={!editing.draft.designation} onChange={(event) => setDraft({ founding: event.target.checked })} className="h-4 w-4 accent-[#2eb5a1]" />
                    Founding member — shown as “Founding {designations.find((item) => item.id === editing.draft.designation)?.label ?? "…"}”
                  </label>
                </fieldset>
              ) : <p className="rounded-lg border border-border-subtle bg-background p-3 text-xs text-white/55">Academic designations apply to faculty members. Students can&apos;t be credited on cases.</p>}

              {member && member.role !== "student" && (
                <div>
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/80"><Award className="h-4 w-4 text-amber-300" /> Credited on cases</p>
                  {credited.length ? <ul className="space-y-1.5">{credited.map((item) => <li key={item.id} className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-background px-3 py-2 text-xs"><span className="min-w-0 truncate"><b className="text-brand-300">{item.code}</b> · {item.title}</span><span className="shrink-0 text-white/50">{item.contributorId === member.id ? "Contributor" : "Reviewer"}</span></li>)}</ul> : <p className="text-xs text-white/45">Not credited on any case yet. Assign members from Case Management.</p>}
                </div>
              )}
            </form>
            <div className="flex justify-end gap-2 border-t border-border-subtle px-6 py-4">
              <button type="button" onClick={() => setEditing(null)} className="rounded-lg border border-border-subtle px-4 py-2.5 text-xs font-semibold">Cancel</button>
              <button type="button" onClick={save} className="rounded-lg bg-brand-500 px-4 py-2.5 text-xs font-bold text-background">{editing.id ? "Save changes" : "Add member"}</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
