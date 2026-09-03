"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

export function AuthSubmitButton({
  children,
  pendingLabel = "Please wait…",
  icon,
  className = "",
}: {
  children: ReactNode;
  pendingLabel?: string;
  icon?: ReactNode;
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-400 px-5 py-2.5 text-xs font-bold text-slate-950 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-teal-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 shadow ${className}`}
    >
      {!pending && icon}
      {pending ? pendingLabel : children}
    </button>
  );
}
