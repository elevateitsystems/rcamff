"use client";

import { useState } from "react";
import { AuthCard } from "../components/AuthCard";
import { AuthSubmitButton } from "../components/AuthSubmitButton";
import { CheckIcon, LoginIcon } from "@/app/components/icons";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AuthCard
      title="Reset Your Password"
      subtitle="Enter your student or university email to receive password recovery instructions."
      footer={
        <>
          Remembered your password?{" "}
          <Link
            href="/reset-password"
            className="font-semibold text-teal-400 hover:text-teal-300"
          >
            Back to Sign in
          </Link>
        </>
      }
    >
      {submitted ? (
        <div className="rounded-2xl border border-teal-500/30 bg-teal-500/10 p-5 text-center space-y-3">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-teal-400 text-slate-950">
            <CheckIcon className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-bold text-white">Reset Link Sent</h3>
          <p className="text-xs text-white/70">
            We have sent password recovery instructions to <strong className="text-white">{email || "your email"}</strong>.
          </p>
          <Link
            href="/login"
            className="mt-3 inline-flex items-center justify-center rounded-xl bg-teal-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-teal-300"
          >
            Set a New Password
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@writexray.edu.au"
              required
              className="w-full rounded-xl border border-white/10 bg-background px-4 py-2.5 text-xs text-white placeholder-white/40 outline-none transition-colors focus:border-teal-400"
            />
          </div>

          <AuthSubmitButton
            pendingLabel="Sending reset link…"
            icon={<LoginIcon className="h-4 w-4" />}
            className="mt-2 text-slate-950 font-bold bg-teal-400 hover:bg-teal-300"
          >
            Send Reset Instructions
          </AuthSubmitButton>
        </form>
      )}
    </AuthCard>
  );
}
