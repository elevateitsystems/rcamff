"use client";

import Link from "next/link";
import { useActionState } from "react";
import { AuthCard } from "../(auth)/components/AuthCard";
import { AuthSubmitButton } from "../(auth)/components/AuthSubmitButton";
import { FormMessage } from "../(auth)/components/FormMessage";
import { PasswordField } from "../(auth)/components/PasswordField";
import { updatePassword, type AuthActionState } from "@/lib/actions/auth";

const initialState: AuthActionState = {};

export default function ResetPasswordPage() {
  const [state, formAction] = useActionState(updatePassword, initialState);

  return (
    <AuthCard title="Choose a new password" subtitle="Enter and confirm a secure password for your WriteXrayReports account.">
      {state?.message ? (
        <div className="space-y-5 text-center">
          <FormMessage type="success">{state.message}</FormMessage>
          <Link href="/login" className="inline-flex rounded-xl bg-brand-500 px-5 py-2.5 text-xs font-bold text-background">Continue to log in</Link>
        </div>
      ) : (
        <form action={formAction} className="space-y-4">
          {state?.error && <FormMessage type="error">{state.error}</FormMessage>}
          <PasswordField name="password" label="New password" autoComplete="new-password" minLength={8} />
          <PasswordField name="confirmPassword" label="Confirm new password" autoComplete="new-password" minLength={8} />
          <AuthSubmitButton pendingLabel="Updating password…">Update password</AuthSubmitButton>
        </form>
      )}
    </AuthCard>
  );
}
