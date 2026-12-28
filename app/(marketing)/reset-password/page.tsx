"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AuthCard } from "../(auth)/components/AuthCard";
import { AuthSubmitButton } from "../(auth)/components/AuthSubmitButton";
import { FormMessage } from "../(auth)/components/FormMessage";
import { PasswordField } from "../(auth)/components/PasswordField";
import { useAuth } from "@/app/components/SessionProvider";
import { errorMessage } from "@/lib/api/errors";
import { changePassword, logout, resetPassword } from "@/lib/auth/store";

function validate(password: string, confirm: string) {
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (password !== confirm) return "Passwords do not match.";
  return "";
}

/** Reset with the emailed single-use token (POST /auth/reset-password). */
function TokenReset({ token }: { token: string }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (pending) return;
    const problem = validate(password, confirm);
    if (problem) return setError(problem);
    setPending(true);
    setError("");
    try {
      await resetPassword(token, password);
      // Resetting signs out every device, including this one.
      await logout();
      setDone(true);
    } catch (reason) {
      setError(errorMessage(reason, "This reset link is invalid or has expired. Request a new one."));
    } finally {
      setPending(false);
    }
  };

  return (
    <AuthCard title="Choose a new password" subtitle="Enter a new password for your WriteXrayReports account.">
      {done ? (
        <div className="space-y-5 text-center">
          <FormMessage type="success">Your password has been updated. You&apos;ve been signed out on all devices.</FormMessage>
          <Link href="/login?reset=1" className="inline-flex rounded-xl bg-brand-500 px-5 py-2.5 text-xs font-bold text-background">Continue to log in</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4" noValidate>
          {error && <FormMessage type="error">{error} {error.toLowerCase().includes("expired") || error.toLowerCase().includes("invalid") ? <Link href="/forgot-password" className="font-semibold underline">Request a new link</Link> : null}</FormMessage>}
          <PasswordField name="password" label="New password" autoComplete="new-password" minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} />
          <PasswordField name="confirmPassword" label="Confirm new password" autoComplete="new-password" minLength={8} value={confirm} onChange={(event) => setConfirm(event.target.value)} />
          <AuthSubmitButton pending={pending} pendingLabel="Updating password…">Update password</AuthSubmitButton>
        </form>
      )}
    </AuthCard>
  );
}

/** Change the password while signed in (POST /auth/change-password). */
function ChangePassword() {
  const [current, setCurrent] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (pending) return;
    if (!current) return setError("Please enter your current password.");
    const problem = validate(password, confirm);
    if (problem) return setError(problem);
    setPending(true);
    setError("");
    try {
      await changePassword(current, password);
      setDone(true);
    } catch (reason) {
      setError(errorMessage(reason, "We couldn't change your password. Please try again."));
    } finally {
      setPending(false);
    }
  };

  return (
    <AuthCard title="Change your password" subtitle="Enter your current password, then choose a new one." footer={<Link href="/settings" className="font-semibold text-brand-400 hover:text-brand-300">Back to Settings</Link>}>
      {done ? (
        <div className="space-y-5 text-center">
          <FormMessage type="success">Your password has been changed. Other devices have been signed out.</FormMessage>
          <Link href="/settings" className="inline-flex rounded-xl bg-brand-500 px-5 py-2.5 text-xs font-bold text-background">Back to Settings</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4" noValidate>
          {error && <FormMessage type="error">{error}</FormMessage>}
          <PasswordField name="currentPassword" label="Current password" autoComplete="current-password" value={current} onChange={(event) => setCurrent(event.target.value)} />
          <PasswordField name="password" label="New password" autoComplete="new-password" minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} />
          <PasswordField name="confirmPassword" label="Confirm new password" autoComplete="new-password" minLength={8} value={confirm} onChange={(event) => setConfirm(event.target.value)} />
          <AuthSubmitButton pending={pending} pendingLabel="Changing password…">Change password</AuthSubmitButton>
        </form>
      )}
    </AuthCard>
  );
}

function ResetPasswordRouter() {
  const token = useSearchParams().get("token");
  const { user, ready } = useAuth();
  if (token) return <TokenReset token={token} />;
  if (!ready) return null;
  if (user) return <ChangePassword />;
  return (
    <AuthCard title="Reset your password" subtitle="Password reset links are sent by email.">
      <div className="space-y-4">
        <FormMessage type="error">This reset link is missing or incomplete. Open the link from your email again, or request a new one.</FormMessage>
        <Link href="/forgot-password" className="inline-flex rounded-xl bg-brand-500 px-5 py-2.5 text-xs font-bold text-background">Request a new link</Link>
      </div>
    </AuthCard>
  );
}

export default function ResetPasswordPage() {
  return <Suspense fallback={null}><ResetPasswordRouter /></Suspense>;
}
