import type { ReactNode } from "react";

interface SupportCardProps {
  title: string;
  description: string;
  action: ReactNode;
}

export function SupportCard({ title, description, action }: SupportCardProps) {
  return (
    <div className="rounded-2xl border border-border-subtle bg-white/[0.02] p-6 sm:p-8">
      <h3 className="text-lg font-bold text-white sm:text-xl">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/50 sm:text-base">
        {description}
      </p>
      <div className="mt-6">{action}</div>
    </div>
  );
}
