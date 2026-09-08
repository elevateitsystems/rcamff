"use client";

import { useActionState, useState } from "react";
import { AuthSubmitButton } from "../../components/AuthSubmitButton";
import { FormMessage } from "../../components/FormMessage";
import { PasswordField } from "../../components/PasswordField";
import { RocketIcon, UserPlusIcon } from "@/app/components/icons";
import { signup, type AuthActionState } from "@/lib/actions/auth";
import { GoogleAuthButton } from "../../components/GoogleAuthButton";

const initialState: AuthActionState = {};

export function SignupForm() {
  const [state, formAction] = useActionState(signup, initialState);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const fillDemoStudent = () => {
    setFullName("Sarah Jenkins");
    setEmail("student@writexray.edu.au");
  };

  return (
    <div>
      <GoogleAuthButton next="/onboarding" variant="auth-panel" />
      <form action={formAction} className="flex flex-col gap-5">
        {state?.error && <FormMessage type="error">{state.error}</FormMessage>}
        {state?.message && (
          <FormMessage type="success">{state.message}</FormMessage>
        )}

        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block text-xs font-bold text-white/80"
          >
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            autoComplete="name"
            placeholder="e.g. Sarah Jenkins"
            required
            className="h-12 w-full rounded-xl border border-white/15 bg-[#101d2a] px-4 text-sm text-white placeholder-white/30 outline-none transition-colors hover:border-white/25 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/10"
          />
        </div>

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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="e.g. s.jenkins@student.usyd.edu.au"
            required
            className="h-12 w-full rounded-xl border border-white/15 bg-[#101d2a] px-4 text-sm text-white placeholder-white/30 outline-none transition-colors hover:border-white/25 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/10"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="signup-role" className="mb-2 block text-xs font-bold text-white/80">
              Target Profession
            </label>
            <select
              name="role"
              id="signup-role"
              className="h-12 w-full rounded-xl border border-white/15 bg-[#101d2a] px-3 text-xs text-white outline-none transition-colors hover:border-white/25 focus:border-brand-400"
            >
              <option value="student">Radiography / Medical Imaging</option>
              <option value="chiro">Chiropractic Student</option>
              <option value="podiatry">Podiatry Student</option>
              <option value="student">Medical Student / Intern</option>
            </select>
          </div>

          <div>
            <label htmlFor="signup-institution" className="mb-2 block text-xs font-bold text-white/80">
              Australian Institution
            </label>
            <select
              name="institution"
              id="signup-institution"
              className="h-12 w-full rounded-xl border border-white/15 bg-[#101d2a] px-3 text-xs text-white outline-none transition-colors hover:border-white/25 focus:border-brand-400"
            >
              <option value="USYD">University of Sydney (USYD)</option>
              <option value="Monash">Monash University</option>
              <option value="UQ">University of Queensland (UQ)</option>
              <option value="QUT">QUT (Brisbane)</option>
              <option value="RMIT">RMIT University (Melbourne)</option>
              <option value="UniSA">University of South Australia</option>
              <option value="Curtin">Curtin University (Perth)</option>
              <option value="Other">Other Higher Education Institution</option>
            </select>
          </div>
        </div>

        <PasswordField
          id="signup-password"
          name="password"
          label="Password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          minLength={8}
          variant="auth-panel"
        />

        <PasswordField
          id="signup-confirm-password"
          name="confirmPassword"
          label="Confirm Password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          minLength={8}
          variant="auth-panel"
        />

        <AuthSubmitButton
          pendingLabel="Creating account…"
          icon={<UserPlusIcon className="h-4 w-4" />}
          className="h-12 text-sm font-extrabold text-slate-950 bg-teal-400 hover:bg-teal-300"
        >
          Create Student Account
        </AuthSubmitButton>
      </form>

      <div className="mt-5 border-t border-white/10 pt-4 text-center">
        <button
          type="button"
          onClick={fillDemoStudent}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 hover:underline"
        >
          <RocketIcon className="h-3.5 w-3.5" />
          Fill Quick Demo Registration Details
        </button>
      </div>
    </div>
  );
}
