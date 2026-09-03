"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useState } from "react";
import { AuthSubmitButton } from "../../components/AuthSubmitButton";
import { FormMessage } from "../../components/FormMessage";
import { PasswordField } from "../../components/PasswordField";
import { LoginIcon, RocketIcon, ShieldCheckIcon } from "@/app/components/icons";
import { login, type AuthActionState } from "@/lib/actions/auth";
import { DEMO_ACCOUNTS } from "@/lib/auth-demo";
import Link from "next/link";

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
    <div className="space-y-6">
      <form action={formAction} className="flex flex-col gap-4">
        {state?.error && <FormMessage type="error">{state.error}</FormMessage>}

        <input type="hidden" name="redirectTo" value={redirectTo} />

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
          >
            Email Address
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
            className="w-full rounded-xl border border-white/10 bg-background px-4 py-2.5 text-xs text-white placeholder-white/40 outline-none transition-colors focus:border-teal-400"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="password"
              className="block text-xs font-semibold uppercase tracking-wider text-white/80"
            >
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-[11px] font-medium text-teal-400 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <PasswordField
            name="password"
            label=""
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            autoComplete="current-password"
            placeholder="Enter your password"
          />
        </div>

        <AuthSubmitButton
          pendingLabel="Signing in to WriteXrayReports…"
          icon={<LoginIcon className="h-4 w-4" />}
          className="mt-2 text-slate-950 font-bold bg-teal-400 hover:bg-teal-300"
        >
          Sign In
        </AuthSubmitButton>
      </form>

      {/* Demo Credentials Box */}
      <div className="rounded-2xl border border-teal-500/30 bg-teal-500/10 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <RocketIcon className="h-4 w-4 text-teal-400" />
            1-Click Demo Logins
          </span>
          <span className="text-[10px] font-extrabold text-teal-300 bg-teal-500/20 px-2 py-0.5 rounded">
            Instant Demo Access
          </span>
        </div>
        <p className="text-[11px] text-white/60">
          Click any account below to auto-fill credentials and explore student or admin workspaces:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {DEMO_ACCOUNTS.map((acc) => (
            <button
              key={acc.role}
              type="button"
              onClick={() => handleQuickDemoFill(acc)}
              className="flex flex-col items-start p-2.5 rounded-xl border border-white/10 bg-surface/90 hover:border-teal-400/50 hover:bg-surface text-left transition-all group"
            >
              <span className="text-xs font-bold text-white group-hover:text-teal-300">
                {acc.label}
              </span>
              <span className="text-[10px] text-white/50 truncate w-full mt-0.5">
                {acc.email}
              </span>
              <span className="text-[9px] text-teal-400/80 font-medium mt-0.5">
                {acc.uni}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
