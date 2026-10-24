"use client";

import Link from "next/link";
import { useActionState } from "react";
import { AuthCard } from "../components/AuthCard";
import { AuthSubmitButton } from "../components/AuthSubmitButton";
import { FormMessage } from "../components/FormMessage";
import { LoginIcon } from "@/app/components/icons";
import { requestPasswordReset, type AuthActionState } from "@/lib/actions/auth";

const initialState: AuthActionState = {};

export default function ForgotPasswordPage() {
  const [state, formAction] = useActionState(requestPasswordReset, initialState);

  return (
    <AuthCard
      title="Reset your password"
      subtitle="Enter the email you use for WriteXrayReports and we'll send you a reset link."
      footer={<>Remembered your password?{" "}<Link href="/login" className="font-semibold text-brand-400 hover:text-brand-300">Back to log in</Link></>}
    >
      {state?.message ? (
        <div className="space-y-4">
          <FormMessage type="success">{state.message}</FormMessage>
          <p className="text-xs leading-5 text-white/60">In the live product you would open the emailed link to choose a new password. For this demo you can continue to the reset step directly.</p>
          <Link href="/reset-password" className="inline-flex rounded-xl bg-brand-500 px-5 py-2.5 text-xs font-bold text-background">Continue to reset password (demo)</Link>
        </div>
      ) : (
        <form action={formAction} className="flex flex-col gap-4">
          {state?.error && <FormMessage type="error">{state.error}</FormMessage>}
          <div>
            <label htmlFor="email" className="mb-2 block text-xs font-bold text-white/80">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="e.g. student@writexray.edu.au" required className="h-12 w-full rounded-xl border border-white/15 bg-background px-4 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-brand-400" />
          </div>
          <AuthSubmitButton pendingLabel="Sending reset link…" icon={<LoginIcon className="h-4 w-4" />} className="h-12 text-sm">Send reset link</AuthSubmitButton>
        </form>
      )}
    </AuthCard>
  );
}
