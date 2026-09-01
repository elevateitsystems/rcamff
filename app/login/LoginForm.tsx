"use client";

import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { AuthSubmitButton } from "../components/AuthSubmitButton";
import { FormMessage } from "../components/FormMessage";
import { PasswordField } from "../components/PasswordField";
import { LoginIcon } from "../components/icons";
import { login, type AuthActionState } from "@/lib/actions/auth";

const initialState: AuthActionState = {};

export function LoginForm() {
  const [state, formAction] = useActionState(login, initialState);
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") ?? "/";

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {state?.error && <FormMessage type="error">{state.error}</FormMessage>}

      <input type="hidden" name="redirectTo" value={redirectTo} />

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
        autoComplete="current-password"
        placeholder="Your password"
      />

      <AuthSubmitButton
        pendingLabel="Logging in…"
        icon={<LoginIcon className="h-4 w-4" />}
      >
        Log in
      </AuthSubmitButton>
    </form>
  );
}
