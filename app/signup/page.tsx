"use client";

import Link from "next/link";
import { useActionState } from "react";
import { AuthCard } from "../components/AuthCard";
import { AuthSubmitButton } from "../components/AuthSubmitButton";
import { FormMessage } from "../components/FormMessage";
import { PasswordField } from "../components/PasswordField";
import { UserPlusIcon } from "../components/icons";
import { signup, type AuthActionState } from "@/lib/actions/auth";

const initialState: AuthActionState = {};

export default function SignupPage() {
  const [state, formAction] = useActionState(signup, initialState);

  return (
    <AuthCard
      title="Create your account"
      subtitle="Start getting AI feedback on your radiographic reports."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-brand-400 hover:text-brand-300">
            Log in
          </Link>
        </>
      }
    >
      <form action={formAction} className="flex flex-col gap-4">
        {state?.error && <FormMessage type="error">{state.error}</FormMessage>}
        {state?.message && (
          <FormMessage type="success">{state.message}</FormMessage>
        )}

        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-sm font-medium text-white/80"
          >
            Full name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Jane Doe"
            required
            className="w-full rounded-lg border border-border-subtle bg-background px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-brand-400"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-white/80"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            className="w-full rounded-lg border border-border-subtle bg-background px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-brand-400"
          />
        </div>

        <PasswordField
          name="password"
          label="Password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          minLength={8}
        />

        <PasswordField
          name="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          minLength={8}
        />

        <AuthSubmitButton
          pendingLabel="Creating account…"
          icon={<UserPlusIcon className="h-4 w-4" />}
        >
          Sign up
        </AuthSubmitButton>
      </form>
    </AuthCard>
  );
}
