"use client";

import { useState } from "react";
import { Copy, Gift, Send, UserCheck, Users } from "lucide-react";
import { useSessionUser } from "@/app/components/SessionProvider";
import { toast } from "@/app/components/ui/Toast";
import { NEW_STUDENT_REWARD, REFERRER_REWARD } from "@/lib/plans";
import { formatDate } from "@/lib/progress";
import { inviteBuddy, simulateBuddyJoin, useEntitlements } from "@/lib/store/account";
import { Card, CardHead } from "./ProfileCard";

export function StudyBuddyTab() {
  const user = useSessionUser();
  const { account } = useEntitlements(user);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const code = `WXR-${user.name.replace(/[^a-z]/gi, "").slice(0, 5).toUpperCase() || "BUDDY"}-${user.id.length % 90 + 10}`;
  const earned = account.grants.filter((grant) => grant.source === "referral").reduce((sum, grant) => sum + grant.amount, 0);

  const invite = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return setError("Enter your study buddy's name.");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError("Enter a valid email address.");
    if (account.referrals.some((item) => item.email.toLowerCase() === email.trim().toLowerCase())) return setError("You've already invited this email address.");
    inviteBuddy(user.id, name.trim(), email.trim());
    setName(""); setEmail(""); setError("");
    toast(`Demo invite recorded for ${name.trim()} — no email was sent.`);
  };

  return (
    <div className="pf-grid pf-overview">
      <div className="pf-col">
        <Card>
          <CardHead icon={Gift} title="Study Buddy rewards" hint="Learn together. Test yourselves. Get exam-ready." />
          <div className="pf-stats">
            <div className="pf-stat"><b>+{REFERRER_REWARD}</b><span>Examiner tokens for you, as an eligible referrer</span></div>
            <div className="pf-stat purple"><b>+{NEW_STUDENT_REWARD}</b><span>Examiner tokens for your eligible new student</span></div>
          </div>
          <ul className="pf-note" style={{ marginTop: 16, paddingLeft: 18, lineHeight: 1.7 }}>
            <li>Rewards apply when your buddy joins with an eligible Semester Pass or Professional Annual.</li>
            <li>Tokens are added to the Examiner attempt balance in Billing & Payments.</li>
            <li>Simulated in Phase 1: invites aren&apos;t emailed and rewards are demo tokens.</li>
          </ul>
          <div className="pf-pay"><div style={{ flex: 1, minWidth: 0 }}><b>Your referral code</b><small>{code}</small></div><button type="button" className="pf-btn secondary sm" onClick={() => { navigator.clipboard?.writeText(code).catch(() => undefined); toast("Referral code copied."); }}><Copy size={14} /> Copy</button></div>
          <p className="pf-note">Tokens earned from referrals: <b style={{ color: "var(--wx-accent)" }}>{earned}</b></p>
        </Card>
        <Card>
          <CardHead icon={Send} title="Invite a study buddy" hint="Demo only — no email is sent." />
          <form onSubmit={invite} noValidate>
            <label className="pf-field"><span>Name</span><input value={name} onChange={(event) => setName(event.target.value)} className="pf-control" autoComplete="off" /></label>
            <label className="pf-field"><span>Email</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="pf-control" autoComplete="off" /></label>
            {error && <p role="alert" className="pf-alert error">{error}</p>}
            <div className="pf-actions"><button type="submit" className="pf-btn primary"><Send size={16} /> Send demo invite</button></div>
          </form>
        </Card>
      </div>
      <Card>
        <CardHead icon={Users} title="Your referrals" hint={`${account.referrals.length} invited · ${account.referrals.filter((item) => item.status === "joined").length} joined`} />
        {account.referrals.length ? (
          <ul className="pf-list">{account.referrals.map((referral) => (
            <li key={referral.id} className="pf-row" style={{ gridTemplateColumns: "minmax(0,1fr) auto" }}>
              <div style={{ minWidth: 0 }}><b>{referral.name}{referral.sample && <span className="pf-badge plain" style={{ marginLeft: 8 }}>Sample</span>}</b><small>{referral.email} · invited {formatDate(referral.createdAt)}</small><small>{referral.status === "joined" ? `Joined ${referral.joinedAt ? formatDate(referral.joinedAt) : ""} on ${referral.plan === "annual" ? "Professional Annual" : referral.plan === "semester" ? "Semester Pass" : "Free Access"}` : "Invite pending"}</small></div>
              {referral.status === "joined" ? <span className="pf-badge"><UserCheck size={14} /> Joined</span> : (
                <button type="button" className="pf-btn secondary sm" onClick={() => {
                  const result = simulateBuddyJoin(user.id, referral.id, "semester");
                  if (result) toast(`Demo: ${referral.name} joined with a Semester Pass — you received ${result.referrerReward} Examiner tokens and they received ${result.newStudentReward}.`);
                }}>Simulate join</button>
              )}
            </li>
          ))}</ul>
        ) : <p className="pf-note" style={{ marginTop: 16 }}>No invites yet.</p>}
      </Card>
    </div>
  );
}
