"use client";

import { useState } from "react";
import { Copy, Gift, Link2, Send, UserCheck, Users } from "lucide-react";
import { toast } from "@/app/components/ui/Toast";
import { errorMessage } from "@/lib/api/errors";
import { NEW_STUDENT_REWARD, REFERRER_REWARD } from "@/lib/plans";
import { formatDate } from "@/lib/progress";
import { inviteBuddy, useReferrals } from "@/lib/store/account";
import { Card, CardHead } from "./ProfileCard";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

const copy = (text: string, message: string) => {
  navigator.clipboard?.writeText(text).then(() => toast(message), () => toast("Copy isn't available in this browser — select the text instead.", "info"));
};

export function StudyBuddyTab() {
  const referrals = useReferrals();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const data = referrals.data;
  const rewards = data?.rewards ?? { referrer: REFERRER_REWARD, newStudent: NEW_STUDENT_REWARD };
  const list = data?.referrals ?? [];
  const signupLink = data?.code && typeof window !== "undefined" ? `${window.location.origin}/signup?ref=${encodeURIComponent(data.code)}` : "";

  const invite = async (event: React.FormEvent) => {
    event.preventDefault();
    if (sending) return;
    if (!name.trim()) return setError("Enter your study buddy's name.");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError("Enter a valid email address.");
    if (list.some((item) => item.email.toLowerCase() === email.trim().toLowerCase())) return setError("You've already invited this email address.");
    setSending(true);
    setError("");
    try {
      await inviteBuddy(name.trim(), email.trim());
      setName("");
      setEmail("");
    } catch (reason) {
      setError(errorMessage(reason, "We couldn't send the invitation. Please try again."));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="pf-grid pf-overview">
      <div className="pf-col">
        <Card>
          <CardHead icon={Gift} title="Study Buddy rewards" hint="Learn together. Test yourselves. Get exam-ready." />
          <div className="pf-stats">
            <div className="pf-stat"><b>+{rewards.referrer}</b><span>Examiner tokens for you, as an eligible referrer</span></div>
            <div className="pf-stat purple"><b>+{rewards.newStudent}</b><span>Examiner tokens for your eligible new student</span></div>
          </div>
          <ul className="pf-note" style={{ marginTop: 16, paddingLeft: 18, lineHeight: 1.7 }}>
            <li>Your buddy signs up with your referral code (or your invite link).</li>
            <li>Rewards apply once, when they buy a Semester Pass or Professional Annual.</li>
            <li>Tokens are added to the Examiner attempt balance in Billing & Payments.</li>
          </ul>
          <div className="pf-pay">
            <div style={{ flex: 1, minWidth: 0 }}><b>Your referral code</b><small>{data?.code ?? (referrals.error ? "Unavailable" : "Loading…")}</small></div>
            <button type="button" className="pf-btn secondary sm" disabled={!data?.code} onClick={() => data?.code && copy(data.code, "Referral code copied.")}><Copy size={14} /> Copy</button>
          </div>
          {signupLink && (
            <div className="pf-pay">
              <div style={{ flex: 1, minWidth: 0 }}><b>Invite link</b><small style={{ overflowWrap: "anywhere" }}>{signupLink}</small></div>
              <button type="button" className="pf-btn secondary sm" onClick={() => copy(signupLink, "Invite link copied.")}><Link2 size={14} /> Copy</button>
            </div>
          )}
          <p className="pf-note">Tokens earned from referrals: <b style={{ color: "var(--wx-accent)" }}>{data?.tokensEarned ?? 0}</b></p>
        </Card>
        <Card>
          <CardHead icon={Send} title="Invite a study buddy" hint="We email them your referral code (up to 10 invitations a day)." />
          <form onSubmit={invite} noValidate>
            <label className="pf-field"><span>Name</span><input value={name} onChange={(event) => setName(event.target.value)} maxLength={120} className="pf-control" autoComplete="off" /></label>
            <label className="pf-field"><span>Email</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} maxLength={254} className="pf-control" autoComplete="off" /></label>
            {error && <p role="alert" className="pf-alert error">{error}</p>}
            <div className="pf-actions"><button type="submit" disabled={sending} className="pf-btn primary"><Send size={16} /> {sending ? "Sending…" : "Send invitation"}</button></div>
          </form>
        </Card>
      </div>
      <Card>
        <CardHead icon={Users} title="Your referrals" hint={`${list.length} invited · ${list.filter((item) => item.status === "joined").length} joined`} />
        {referrals.loading ? <BrandLoader variant="inline" label="Loading your referrals" />
          : referrals.error && !data ? <p role="alert" className="pf-alert error" style={{ marginTop: 16 }}>{errorMessage(referrals.error, "We couldn't load your referrals.")} <button type="button" className="pf-link" onClick={() => referrals.refetch()}>Try again</button></p>
          : list.length ? (
          <ul className="pf-list">{list.map((referral) => (
            <li key={referral.id} className="pf-row" style={{ gridTemplateColumns: "minmax(0,1fr) auto" }}>
              <div style={{ minWidth: 0 }}><b>{referral.name}</b><small>{referral.email} · invited {formatDate(referral.createdAt)}</small>{referral.status === "joined" && <small>Joined {referral.joinedAt ? formatDate(referral.joinedAt) : ""}{referral.plan ? ` · ${referral.plan === "annual" ? "Professional Annual" : referral.plan === "semester" ? "Semester Pass" : "Free Access"}` : ""}</small>}</div>
              {referral.status === "joined" ? <span className="pf-badge"><UserCheck size={14} /> Joined</span> : <span className="pf-badge plain">Invited</span>}
            </li>
          ))}</ul>
        ) : <p className="pf-note" style={{ marginTop: 16 }}>No invites yet.</p>}
      </Card>
    </div>
  );
}
