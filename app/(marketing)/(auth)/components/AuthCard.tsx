import type { ReactNode } from "react";
import { BrandLogo } from "@/app/components/BrandLogo";

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
  return (
    <div className="flex min-h-[calc(100dvh-4rem)] w-full flex-col items-center justify-center px-4 py-12 lg:min-h-dvh">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <BrandLogo />
        </div>
        <div className="rounded-2xl border border-border-subtle bg-surface p-8 shadow-xl shadow-black/20">
          <h1 className="text-xl font-bold text-white">{title}</h1>
          <p className="mt-1.5 text-sm text-white/55">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </div>
        {footer && (
          <p className="mt-6 text-center text-sm text-white/55">{footer}</p>
        )}
      </div>
    </div>
  );
}
