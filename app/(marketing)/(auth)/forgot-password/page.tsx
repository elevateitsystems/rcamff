"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthCard } from "../components/AuthCard";
import { AuthSubmitButton } from "../components/AuthSubmitButton";
import { FormMessage } from "../components/FormMessage";
import { LoginIcon } from "@/app/components/icons";
import { errorMessage } from "@/lib/api/errors";
import { requestPasswordReset } from "@/lib/auth/store";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);

  // The backend always answers the same way, so this never reveals whether an account exists.
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (pending) return;
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError("Please enter a valid email address.");
    setPending(true);
    setError("");
    try {
      await requestPasswordReset(email);
      setSent(true);
    } catch (reason) {
      setError(errorMessage(reason, "We couldn't send the reset email. Please try again."));
    } finally {
      setPending(false);
    }
  };

  return (
    <AuthCard
      title="Reset your password"
      subtitle="Enter the email you use for WriteXrayReports and we'll send you a link to choose a new password."
      footer={<>Remembered your password?{" "}<Link href="/login" className="font-semibold text-brand-400 hover:text-brand-300">Back to log in</Link></>}
    >
      {sent ? (
        <div className="space-y-4">
          <FormMessage type="success">If an account exists for {email.trim()}, we&apos;ve emailed a link to reset your password. It can be used once.</FormMessage>
          <p className="text-xs leading-5 text-white/60">Didn&apos;t get it? Check your spam folder, or <button type="button" onClick={() => setSent(false)} className="font-semibold text-brand-400 hover:text-brand-300">try again</button>.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
          {error && <FormMessage type="error">{error}</FormMessage>}
          <div>
            <label htmlFor="email" className="mb-2 block text-xs font-bold text-white/80">Email</label>
            <input id="email" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" placeholder="e.g. name@example.edu" required className="h-12 w-full rounded-xl border border-white/15 bg-background px-4 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-brand-400" />
          </div>
          <AuthSubmitButton pending={pending} pendingLabel="Sending…" icon={<LoginIcon className="h-4 w-4" />} className="h-12 text-sm">Send reset link</AuthSubmitButton>
        </form>
      )}
    </AuthCard>
  );
}
