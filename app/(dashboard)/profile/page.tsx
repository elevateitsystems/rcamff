"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Bookmark, CreditCard, GraduationCap, SlidersHorizontal, UserRound, Users } from "lucide-react";
import { BillingTab } from "./BillingTab";
import { OverviewTab } from "./OverviewTab";
import { PreferencesTab } from "./PreferencesTab";
import { SavedTab } from "./SavedTab";
import { StudyBuddyTab } from "./StudyBuddyTab";
import "./profile.css";

const tabs = [
  { id: "overview", label: "Overview", icon: UserRound },
  { id: "preferences", label: "Preferences", icon: SlidersHorizontal },
  { id: "saved", label: "Saved Content", icon: Bookmark },
  { id: "billing", label: "Billing & Payments", icon: CreditCard },
  { id: "buddy", label: "Study Buddy", icon: Users },
] as const;
type TabId = (typeof tabs)[number]["id"];

function Profile() {
  const params = useSearchParams();
  const requested = params.get("tab");
  const tab: TabId = tabs.some((item) => item.id === requested) ? (requested as TabId) : "overview";

  return (
    <div className="pf-page"><div className="pf-wrap">
      <header className="pf-header">
        <div><h1>My Profile</h1><p>Your account, preferences, saved learning and billing in one place.</p></div>
        <div className="pf-motto"><GraduationCap size={28} /><span>Consistent practice today.<br />Confident reporting tomorrow.</span></div>
      </header>
      <nav className="pf-tabs" aria-label="Profile sections">
        {tabs.map(({ id, label, icon: Icon }) => <Link key={id} href={`/profile?tab=${id}`} scroll={false} aria-current={tab === id ? "page" : undefined}><Icon size={16} />{label}</Link>)}
      </nav>
      {tab === "overview" && <OverviewTab />}
      {tab === "preferences" && <PreferencesTab />}
      {tab === "saved" && <SavedTab />}
      {tab === "billing" && <BillingTab updated={params.get("updated") === "1"} />}
      {tab === "buddy" && <StudyBuddyTab />}
    </div></div>
  );
}

export default function ProfilePage() {
  return <Suspense fallback={<div className="pf-page" />}><Profile /></Suspense>;
}
