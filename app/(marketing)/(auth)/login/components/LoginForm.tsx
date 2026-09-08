"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useState } from "react";
import { AuthSubmitButton } from "../../components/AuthSubmitButton";
import { FormMessage } from "../../components/FormMessage";
import { PasswordField } from "../../components/PasswordField";
import { LoginIcon, RocketIcon } from "@/app/components/icons";
import { login, type AuthActionState } from "@/lib/actions/auth";
import { DEMO_ACCOUNTS } from "@/lib/auth-demo";
import Link from "next/link";
import { GoogleAuthButton } from "../../components/GoogleAuthButton";

const initialState: AuthActionState = {};

export function LoginForm() {
  const [state, formAction] = useActionState(login, initialState);
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") ?? "/dashboard";

  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");

  const handleQuickDemoFill = (acc: typeof DEMO_ACCOUNTS[0]) => {
    setEmailInput(acc.email);
    setPasswordInput(acc.password);
  };

  return (
    <div>
      <GoogleAuthButton next="/dashboard" variant="auth-panel" />
      <form action={formAction} className="flex flex-col gap-5">
        {state?.error && <FormMessage type="error">{state.error}</FormMessage>}

        <input type="hidden" name="redirectTo" value={redirectTo} />

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-xs font-bold text-white/80"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            autoComplete="email"
            placeholder="e.g. student@writexray.edu.au"
            required
            className="h-12 w-full rounded-xl border border-white/15 bg-[#101d2a] px-4 text-sm text-white placeholder-white/30 outline-none transition-colors hover:border-white/25 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/10"
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="password"
              className="block text-xs font-bold text-white/80"
            >
              Password
            </label>
          </div>
          <PasswordField
            id="password"
            name="password"
            label=""
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            autoComplete="current-password"
            placeholder="Enter your password"
            variant="auth-panel"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-white/60">
            <input
              type="checkbox"
              name="remember"
              defaultChecked
              className="h-4 w-4 rounded border-white/20 bg-[#101d2a] accent-teal-400"
            />
            Remember me
          </label>
          <Link href="/forgot-password" className="text-xs font-semibold text-brand-400 transition-colors hover:text-brand-300">
            Forgot password?
          </Link>
        </div>

        <AuthSubmitButton
          pendingLabel="Signing in to WriteXrayReports…"
          icon={<LoginIcon className="h-4 w-4" />}
          className="h-12 text-sm font-extrabold text-slate-950 bg-teal-400 hover:bg-teal-300"
        >
          Log in
        </AuthSubmitButton>
      </form>

      <details className="group mt-5 rounded-xl border border-white/[0.08] bg-white/[0.025]">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3">
          <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <RocketIcon className="h-4 w-4 text-teal-400" />
            Explore a demo account
          </span>
          <span className="text-brand-400 transition-transform group-open:rotate-45">+</span>
        </summary>
        <div className="border-t border-white/[0.08] p-3">
          <p className="mb-3 text-[11px] leading-5 text-white/50">Choose an account to auto-fill the demo credentials.</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.role}
                type="button"
                onClick={() => handleQuickDemoFill(acc)}
                className="flex flex-col items-start rounded-lg border border-white/10 bg-background/70 p-2.5 text-left transition-all hover:border-teal-400/50"
              >
                <span className="text-xs font-bold text-white">{acc.label}</span>
                <span className="mt-0.5 w-full truncate text-[10px] text-white/45">{acc.email}</span>
              </button>
            ))}
          </div>
        </div>
      </details>
    </div>
  );
}
