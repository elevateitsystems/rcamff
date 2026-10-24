"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AuthCard } from "../(auth)/components/AuthCard";
import { AuthSubmitButton } from "../(auth)/components/AuthSubmitButton";
import { FormMessage } from "../(auth)/components/FormMessage";
import { PasswordField } from "../(auth)/components/PasswordField";
import { resetPassword } from "@/lib/auth/store";

function ResetPasswordForm() {
  const [email, setEmail] = useState(useSearchParams().get("email") ?? "");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return setError("Please enter your email address.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setPending(true);
    const result = await resetPassword(email, password);
    setPending(false);
    if (!result.ok) return setError(result.error);
    setDone(true);
  };

  return (
    <AuthCard title="Choose a new password" subtitle="Enter your email and a new password for your WriteXrayReports account.">
      {done ? (
        <div className="space-y-5 text-center">
          <FormMessage type="success">Your password has been updated.</FormMessage>
          <Link href="/login" className="inline-flex rounded-xl bg-brand-500 px-5 py-2.5 text-xs font-bold text-background">Continue to log in</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4" noValidate>
          {error && <FormMessage type="error">{error}</FormMessage>}
          <div>
            <label htmlFor="reset-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80">Email</label>
            <input id="reset-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required className="w-full rounded-xl border border-white/10 bg-background px-4 py-2.5 text-xs text-white placeholder-white/40 outline-none focus:border-teal-400" />
          </div>
          <PasswordField name="password" label="New password" autoComplete="new-password" minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} />
          <PasswordField name="confirmPassword" label="Confirm new password" autoComplete="new-password" minLength={8} value={confirm} onChange={(event) => setConfirm(event.target.value)} />
          <AuthSubmitButton pending={pending} pendingLabel="Updating password…">Update password</AuthSubmitButton>
        </form>
      )}
    </AuthCard>
  );
}

export default function ResetPasswordPage() {
  return <Suspense fallback={null}><ResetPasswordForm /></Suspense>;
}
