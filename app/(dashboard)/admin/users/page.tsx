"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { useSessionUser } from "@/app/components/SessionProvider";
import { usePricing } from "@/lib/store/pricing";
import { formatDate } from "@/lib/progress";
import { useHydrated } from "@/lib/store/local";
import { saveUsers, useUsers } from "@/lib/store/users";

export default function AdminUsersPage() {
  const currentUser = useSessionUser();
  const hydrated = useHydrated();
  const users = useUsers();
  const { plans } = usePricing();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "student" | "admin" | "suspended">("all");
  const [notice, setNotice] = useState("");

  const visible = useMemo(() => users.filter((user) => {
    if (filter === "suspended" ? user.status !== "suspended" : filter !== "all" && user.role !== filter) return false;
    return !query.trim() || `${user.name} ${user.email}`.toLowerCase().includes(query.trim().toLowerCase());
  }), [filter, query, users]);

  const toggleStatus = (id: string) => {
    const target = users.find((user) => user.id === id);
    if (!target) return;
    const status = target.status === "active" ? "suspended" : "active";
    if (status === "suspended" && !window.confirm(`Suspend ${target.name}? They will lose access until reactivated.`)) return;
    saveUsers(users.map((user) => (user.id === id ? { ...user, status } : user)));
    setNotice(`${target.name} ${status === "active" ? "reactivated" : "suspended"}.`);
  };

  const fieldClass = "w-full rounded-lg border border-border-subtle bg-background px-3 py-2.5 text-sm text-white outline-none focus:border-brand-400";

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 text-white sm:px-6 lg:px-8">
      <Link href="/admin/dashboard" className="inline-flex items-center gap-2 text-xs font-semibold text-brand-400"><ArrowLeft className="h-4 w-4" /> Admin Dashboard</Link>
      <p className="mt-4 text-xs font-bold uppercase tracking-wider text-brand-400">Admin · Users</p>
      <h1 className="mt-2 text-3xl font-bold">User Management</h1>
      <p className="mt-2 max-w-2xl text-sm text-white/60">Review members, their access and activity. Suspended members are blocked from the platform until reactivated.</p>
      {notice && <p role="status" className="mt-5 rounded-lg border border-brand-400/30 bg-brand-400/10 px-4 py-2.5 text-xs text-brand-300">{notice}</p>}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or email…" aria-label="Search users" className={`${fieldClass} pl-9`} /></label>
        <select value={filter} onChange={(event) => setFilter(event.target.value as typeof filter)} aria-label="Filter users" className={`${fieldClass} sm:w-48`}><option value="all">All members</option><option value="student">Students</option><option value="admin">Admins</option><option value="suspended">Suspended</option></select>
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-border-subtle bg-surface">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-border-subtle text-[10px] uppercase tracking-wider text-white/50"><tr><th className="px-4 py-3">Member</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Access</th><th className="px-4 py-3">Joined</th><th className="px-4 py-3">Last active</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr></thead>
          <tbody className="divide-y divide-border-subtle">
            {!hydrated ? <tr><td colSpan={7} className="px-4 py-8 text-center text-xs text-white/50">Loading…</td></tr> : visible.length === 0 ? <tr><td colSpan={7} className="px-4 py-8 text-center text-xs text-white/50">No members match.</td></tr> : visible.map((user) => (
              <tr key={user.id}>
                <td className="px-4 py-3"><p className="font-semibold">{user.name}</p><p className="text-[11px] text-white/55">{user.email}</p></td>
                <td className="px-4 py-3 text-xs capitalize text-white/70">{user.role}</td>
                <td className="px-4 py-3 text-xs text-white/70">{(plans[user.plan] ?? plans.free).name}</td>
                <td className="px-4 py-3 text-xs text-white/70">{formatDate(user.joinedAt)}</td>
                <td className="px-4 py-3 text-xs text-white/70">{formatDate(user.lastActiveAt)}</td>
                <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${user.status === "active" ? "bg-brand-400/15 text-brand-300" : "bg-red-500/15 text-red-300"}`}>{user.status === "active" ? "Active" : "Suspended"}</span></td>
                <td className="px-4 py-3 text-right">{user.id === currentUser.id ? <span className="text-[11px] text-white/40">You</span> : <button type="button" onClick={() => toggleStatus(user.id)} className={`rounded-md px-3 py-1.5 text-[11px] font-semibold ${user.status === "active" ? "text-red-300 hover:bg-red-500/10" : "text-brand-300 hover:bg-white/5"}`}>{user.status === "active" ? "Suspend" : "Reactivate"}</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[11px] text-white/45">{users.length} members · {users.filter((user) => user.status === "suspended").length} suspended.</p>
    </main>
  );
}
