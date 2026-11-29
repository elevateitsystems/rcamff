"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Activity, ArrowRight, BarChart3, CalendarDays, Coins, FileText, FlaskConical, Mail, Save, Settings2, Target, UserRound, WalletCards } from "lucide-react";
import { useSessionUser } from "@/app/components/SessionProvider";
import { initials } from "@/app/components/SidebarContent";
import { ResetDemoDataButton } from "@/app/components/ui/Demo";
import { updateUser } from "@/lib/auth/store";
import { formatDate, summariseProgress } from "@/lib/progress";
import { useEntitlements } from "@/lib/store/account";
import { useReports } from "@/lib/store/reports";
import { Card, CardHead, Stat } from "./ProfileCard";
import { institutions } from "@/lib/institutions";

const accountTypeLabel = { student: "Student", educator: "Educator", professional: "Healthcare Professional" } as const;

export function OverviewTab({ adminOnly = false }: { adminOnly?: boolean }) {
  const user = useSessionUser();
  const reports = useReports(user.id);
  const entitlements = useEntitlements(user);
  const [state, setState] = useState<{ error?: string; message?: string }>({});
  const save = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    if (!text("name")) return setState({ error: "Please enter your name." });
    updateUser(user.id, { name: text("name"), profession: text("profession"), institution: text("institution"), studyYear: text("studyYear") });
    setState({ message: "Your details have been saved." });
  };
  const progress = useMemo(() => summariseProgress(reports), [reports]);
  const isStudent = user.accountType === "student";

  return (
    <div className="pf-grid pf-overview"><div className="pf-col">
      <Card>
        <CardHead icon={UserRound} title="Account details" hint={adminOnly ? "Your administrator account." : "Shown on your dashboard and reports."} />
        <div className="pf-body pf-person"><div className="pf-avatar" aria-hidden="true">{initials(user.name)}</div><div><h3>{user.name}</h3><span className="pf-badge">{user.role === "admin" ? "Educator / Admin" : accountTypeLabel[user.accountType]}</span></div></div>
        <form onSubmit={save} className="pf-form">
          {state?.error && <p role="alert" className="pf-alert error">{state.error}</p>}
          {state?.message && <p role="status" className="pf-alert">{state.message}</p>}
          <label className="pf-field"><span>Full name</span><input name="name" defaultValue={user.name} required autoComplete="name" className="pf-control" /></label>
          <label className="pf-field"><span>Email</span><span className="pf-control placeholder"><Mail size={16} /> {user.email}</span><small className="pf-note">Your sign-in email can&apos;t be changed in this demo.</small></label>
          <div className="pf-field"><span>Account type</span><span className="pf-control placeholder">{accountTypeLabel[user.accountType]}</span></div>
          <div className="pf-form-row">
            <label className="pf-field"><span>{isStudent ? "Field of study" : user.accountType === "educator" ? "Role" : "Profession"}</span><input name="profession" defaultValue={user.profession} className="pf-control" /></label>
            {isStudent ? <label className="pf-field"><span>Year of study</span><input name="studyYear" defaultValue={user.studyYear} placeholder="e.g. Year 3" className="pf-control" /></label> : <input type="hidden" name="studyYear" value={user.studyYear} />}
          </div>
          <label className="pf-field"><span>{user.accountType === "professional" ? "Workplace / organisation" : "Institution"}</span><input name="institution" defaultValue={user.institution} list={user.accountType === "professional" ? undefined : "institution-options"} autoComplete="off" className="pf-control" />{user.accountType !== "professional" && <datalist id="institution-options">{institutions.map((name) => <option key={name} value={name} />)}</datalist>}</label>
          <div className="pf-actions"><button type="submit" className="pf-btn primary"><Save size={16} /> Save details</button>{!adminOnly && <Link href="/settings" className="pf-btn secondary"><Settings2 size={16} /> Settings</Link>}</div>
        </form>
      </Card>
      {!adminOnly && <>
      <Card>
        <CardHead icon={BarChart3} title="Quick stats" action={<Link href="/progress" className="pf-link">Progress <ArrowRight size={14} /></Link>} />
        <div className="pf-stats"><Stat icon={FileText} value={String(progress.totalReports)} label="Reports completed" /><Stat icon={Target} value={progress.averageScore === null ? "–" : `${progress.averageScore}%`} label="Average score" tone="purple" /><Stat icon={Activity} value={String(progress.casesCompleted)} label="Cases completed" tone="blue" /><Stat icon={CalendarDays} value={`${progress.streakDays} day${progress.streakDays === 1 ? "" : "s"}`} label="Current streak" tone="amber" /></div>
      </Card>
      </>}
    </div>{!adminOnly && <div className="pf-col">
      <Card>
        <CardHead icon={WalletCards} title="Current access" action={<span className="pf-badge">{entitlements.planActive ? "Active" : "Expired"}</span>} />
        <dl className="pf-details">
          <div><dt>Plan</dt><dd>{entitlements.plan.name}</dd></div>
          {entitlements.startedAt && <div><dt>Started</dt><dd>{formatDate(entitlements.startedAt)}</dd></div>}
          <div><dt>Access until</dt><dd>{entitlements.endsAt ? `${formatDate(entitlements.endsAt)} (${entitlements.daysLeft} days)` : "No expiry"}</dd></div>
          <div><dt>Case library</dt><dd>{entitlements.fullLibrary ? "Full library · unlimited Coach Mode" : "Free cases: Elbow + Knee"}</dd></div>
          <div><dt>Examiner attempts</dt><dd><Coins size={14} style={{ display: "inline", marginRight: 4, color: "#cfa6ff" }} />{entitlements.examiner.remaining} remaining</dd></div>
        </dl>
        <div className="pf-foot"><p className="pf-note">Plans, top-ups and receipts</p><Link href="/profile?tab=billing" className="pf-link">Billing & Payments <ArrowRight size={14} /></Link></div>
      </Card>
      <Card id="demo-data">
        <CardHead icon={FlaskConical} title="Demo data" hint="This Phase 1 demo stores everything in this browser." />
        <p className="pf-note" style={{ marginTop: 16 }}>Sign-in, marking, coaching, payments and referrals are simulated. Built-in demo accounts start with clearly labelled sample history. Resetting restores that starting point and removes anything you have added.</p>
        <div className="pf-actions"><ResetDemoDataButton userId={user.id} /></div>
      </Card>
    </div>}</div>
  );
}
