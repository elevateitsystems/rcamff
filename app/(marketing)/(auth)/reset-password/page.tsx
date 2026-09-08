"use client";

import { useState } from "react";
import Link from "next/link";
import { AuthCard } from "../components/AuthCard";
import { PasswordField } from "../components/PasswordField";

export default function ResetPasswordPage() {
  const [complete, setComplete] = useState(false);

  return (
    <AuthCard title="Choose a new password" subtitle="Enter and confirm a secure password for your WriteXrayReports account.">
      {complete ? (
        <div className="text-center">
          <p className="text-sm font-bold text-emerald-300">Your password has been updated.</p>
          <Link href="/login" className="mt-5 inline-flex rounded-xl bg-teal-400 px-5 py-2.5 text-xs font-bold text-[#172738]">Return to login</Link>
        </div>
      ) : (
        <form onSubmit={(event) => { event.preventDefault(); setComplete(true); }} className="space-y-4">
          <PasswordField name="password" label="New password" autoComplete="new-password" minLength={8} />
          <PasswordField name="confirmPassword" label="Confirm new password" autoComplete="new-password" minLength={8} />
          <button type="submit" className="w-full rounded-xl bg-teal-400 px-5 py-2.5 text-xs font-bold text-[#172738] hover:bg-teal-300">Update password</button>
        </form>
      )}
    </AuthCard>
  );
}
