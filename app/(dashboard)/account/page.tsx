"use client";

import { useState } from "react";
import { demoStudentProfile, type StudentProfile } from "@/lib/demo-data";
import { CheckIcon, LockIcon, ShieldCheckIcon } from "@/app/components/icons";

export default function AccountSettingsPage() {
  const [profile, setProfile] = useState(demoStudentProfile);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <main className="mx-auto max-w-4xl px-5 py-8 sm:px-8 lg:px-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-400 bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
            Account Management
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white">
            Student Profile & Preferences
          </h1>
          <p className="mt-1 text-sm text-white/60">
            Update your academic details, exam targets, and active subscription plan.
          </p>
        </div>
      </div>

      {saved && (
        <div className="mb-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-center text-xs font-bold text-emerald-400 animate-fadeIn">
          ✓ Profile settings successfully updated!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Card */}
        <div className="rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white uppercase tracking-wider text-brand-400 flex items-center gap-2">
            <LockIcon className="h-4 w-4 text-brand-400" />
            Academic Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-background px-4 py-2.5 text-xs text-white outline-none focus:border-brand-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-background px-4 py-2.5 text-xs text-white outline-none focus:border-brand-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1">
                Target Profession
              </label>
              <select
                value={profile.profession}
                onChange={(e) => setProfile({ ...profile, profession: e.target.value as StudentProfile["profession"] })}
                className="w-full rounded-xl border border-white/10 bg-background px-3 py-2 text-xs text-white outline-none focus:border-brand-400"
              >
                <option value="Radiography">Radiography / Medical Imaging</option>
                <option value="Chiropractic">Chiropractic</option>
                <option value="Podiatry">Podiatry</option>
                <option value="Medical">Medical Student</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1">
                Australian Institution
              </label>
              <input
                type="text"
                value={profile.institution}
                onChange={(e) => setProfile({ ...profile, institution: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-background px-4 py-2.5 text-xs text-white outline-none focus:border-brand-400"
              />
            </div>
          </div>
        </div>

        {/* Active Subscription Status */}
        <div className="rounded-3xl border border-brand-500/30 bg-brand-500/10 p-6 shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldCheckIcon className="h-5 w-5 text-brand-300" />
                Active Subscription Status
              </h2>
              <p className="text-xs text-brand-300/80 mt-0.5">
                Semester Pass &bull; Unlimited Coach Mode &bull; 3 Examiner Attempts
              </p>
            </div>
            <span className="text-xs font-extrabold text-slate-950 bg-brand-400 px-3 py-1 rounded-full shadow">
              ACTIVE
            </span>
          </div>

          <div className="pt-2 text-xs text-white/70 flex items-center justify-between border-t border-brand-500/20">
            <span>One-time payment: $99 / 120 days</span>
            <span>Access ends: 15 Nov 2026</span>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-400 text-xs font-bold text-slate-950 hover:bg-brand-300 transition-colors shadow-lg"
          >
            <CheckIcon className="h-4 w-4" />
            Save Profile Changes
          </button>
        </div>
      </form>
    </main>
  );
}
