"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Bell, Check, Eye, GraduationCap, KeyRound, Save, ShieldCheck, UserRound, WalletCards } from "lucide-react";
import { useSessionUser } from "@/app/components/SessionProvider";
import { saveSettings, useSettings, useSettingsQuery, type UserSettings } from "@/lib/store/settings";
import { errorMessage } from "@/lib/api/errors";
import "../profile/profile.css";

type Icon = typeof Bell;

function CardHead({ icon: CardIcon, title, hint }: { icon: Icon; title: string; hint: string }) {
  return <div className="pf-card-head"><div className="pf-title"><span className="pf-icon"><CardIcon size={20} /></span><div><h2>{title}</h2><p>{hint}</p></div></div></div>;
}

function ToggleRow({ label, hint, checked, onChange }: { label: string; hint: string; checked: boolean; onChange: () => void }) {
  return <div className="pf-toggle-row"><div><b>{label}</b><small>{hint}</small></div><button type="button" className="pf-switch" aria-pressed={checked} aria-label={label} onClick={onChange} /></div>;
}

export default function SettingsPage() {
  const user = useSessionUser();
  const settingsQuery = useSettingsQuery();
  const stored = useSettings(user.id);
  const [draft, setDraft] = useState<UserSettings | null>(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const settings = draft ?? stored;

  const update = (changes: Partial<UserSettings>) => {
    setDraft({ ...settings, ...changes });
    setSaved(false);
  };
  const save = async () => {
    if (saving) return;
    setSaving(true);
    setError("");
    try {
      await saveSettings(settings);
      setDraft(null);
      setSaved(true);
    } catch (reason) {
      setError(errorMessage(reason, "We couldn't save your settings. Please try again."));
    } finally {
      setSaving(false);
    }
  };

  return <div className="pf-page"><div className="pf-wrap">
    <header className="pf-header">
      <div><h1>Settings</h1><p>Customise how you practise and what we remind you about.</p></div>
      <div className="pf-actions" style={{ marginTop: 0 }}>
        {saved && !draft && <span className="pf-badge"><Check size={14} /> Saved</span>}
        <button type="button" onClick={save} disabled={!draft || !settingsQuery.data || saving} className="pf-btn primary"><Save size={16} /> {saving ? "Saving…" : "Save changes"}</button>
      </div>
    </header>
    {error && <p role="alert" className="pf-alert error">{error}</p>}

    <div className="pf-grid pf-overview"><div className="pf-col">
      <section className="pf-card">
        <CardHead icon={GraduationCap} title="Practice preferences" hint="Applied when you open a case." />
        <div className="pf-setting"><span>Default reporting mode</span><div className="pf-chips" role="radiogroup" aria-label="Default reporting mode">{(["coach", "exam"] as const).map((mode) => <button key={mode} type="button" role="radio" aria-checked={settings.defaultMode === mode} onClick={() => update({ defaultMode: mode })} className={`pf-chip ${settings.defaultMode === mode ? "selected" : ""}`}>{mode === "coach" ? "Coach Mode" : "Examiner Mode"}</button>)}</div></div>
        <div className="pf-toggles" style={{ marginTop: 16 }}>
          <ToggleRow label="Show Reporting Coach guidance" hint="Turn the section-by-section coach on by default in Coach Mode." checked={settings.coachGuidance} onChange={() => update({ coachGuidance: !settings.coachGuidance })} />
        </div>
      </section>
      <section className="pf-card">
        <CardHead icon={Bell} title="Notifications" hint="Email preferences for your account." />
        <div className="pf-toggles">
          <ToggleRow label="Practice reminders" hint="A nudge when you haven't practised for a few days." checked={settings.practiceReminders} onChange={() => update({ practiceReminders: !settings.practiceReminders })} />
          <ToggleRow label="New case releases" hint="Hear when new cases are added to the library." checked={settings.newCases} onChange={() => update({ newCases: !settings.newCases })} />
          <ToggleRow label="Weekly progress summary" hint="Your scores, strengths and focus areas each week." checked={settings.weeklySummary} onChange={() => update({ weeklySummary: !settings.weeklySummary })} />
        </div>
      </section>
    </div><div className="pf-col">
      <section className="pf-card">
        <CardHead icon={Eye} title="Accessibility" hint="Make the platform comfortable to use." />
        <div className="pf-toggles"><ToggleRow label="Reduce motion" hint="Minimise animations and transitions across the platform." checked={settings.reducedMotion} onChange={() => update({ reducedMotion: !settings.reducedMotion })} /></div>
      </section>
      <section className="pf-card">
        <CardHead icon={ShieldCheck} title="Account & security" hint="Your details, password and membership." />
        <ul className="pf-list">
          {[{ href: "/profile", label: "Personal details", icon: UserRound }, { href: "/reset-password", label: "Change password", icon: KeyRound }, { href: "/profile?tab=billing", label: "Billing & Examiner attempts", icon: WalletCards }].map(({ href, label, icon: LinkIcon }) => (
            <li key={href} className="pf-row" style={{ gridTemplateColumns: "36px minmax(0,1fr) auto" }}><span className="pf-icon"><LinkIcon size={18} /></span><b>{label}</b><Link href={href} className="pf-link">Open <ArrowRight size={14} /></Link></li>
          ))}
        </ul>
      </section>
    </div></div>
  </div></div>;
}
