import type { ReactNode } from "react";

interface FormMessageProps {
  type: "error" | "success";
  children: ReactNode;
}

export function FormMessage({ type, children }: FormMessageProps) {
  const styles =
    type === "error"
      ? "border-red-500/20 bg-red-500/10 text-red-400"
      : "border-brand-500/20 bg-brand-500/10 text-brand-400";

  return (
    <p role="alert" className={`rounded-lg border px-4 py-2.5 text-sm ${styles}`}>
      {children}
    </p>
  );
}
