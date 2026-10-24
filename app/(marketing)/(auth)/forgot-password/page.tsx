"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthCard } from "../components/AuthCard";
import { AuthSubmitButton } from "../components/AuthSubmitButton";
import { FormMessage } from "../components/FormMessage";
import { LoginIcon } from "@/app/components/icons";
import { accountExists } from "@/lib/auth/store";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [found, setFound] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return setError("Please enter your email address.");
    if (!accountExists(email)) return setError("No account was found for that email address on this device.");
    setError("");
    setFound(true);
  };

  return (
    <AuthCard
      title="Reset your password"
      subtitle="Enter the email you use for WriteXrayReports to choose a new password."
      footer={<>Remembered your password?{" "}<Link href="/login" className="font-semibold text-brand-400 hover:text-brand-300">Back to log in</Link></>}
    >
      {found ? (
        <div className="space-y-4">
          <FormMessage type="success">Account found. No email is sent in this demo — continue to choose a new password.</FormMessage>
          <Link href={`/reset-password?email=${encodeURIComponent(email.trim())}`} className="inline-flex rounded-xl bg-brand-500 px-5 py-2.5 text-xs font-bold text-background">Continue to reset password</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
          {error && <FormMessage type="error">{error}</FormMessage>}
          <div>
            <label htmlFor="email" className="mb-2 block text-xs font-bold text-white/80">Email</label>
            <input id="email" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" placeholder="e.g. name@example.edu" required className="h-12 w-full rounded-xl border border-white/15 bg-background px-4 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-brand-400" />
          </div>
          <AuthSubmitButton icon={<LoginIcon className="h-4 w-4" />} className="h-12 text-sm">Continue</AuthSubmitButton>
        </form>
      )}
    </AuthCard>
  );
}
