import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./icons";

interface PhasePageProps {
  eyebrow: string;
  title: string;
  description: string;
  userQuestion?: string;
  primaryAction?: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
  children?: ReactNode;
  width?: "standard" | "wide";
}

export function PhasePage({
  eyebrow,
  title,
  description,
  userQuestion,
  primaryAction,
  secondaryAction,
  children,
  width = "standard",
}: PhasePageProps) {
  return (
    <main className={`mx-auto px-5 py-10 sm:px-8 sm:py-14 lg:px-12 ${width === "wide" ? "max-w-6xl" : "max-w-4xl"}`}>
      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">{eyebrow}</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">{description}</p>
        {userQuestion && (
          <p className="mt-5 border-l-2 border-brand-400 pl-4 text-sm font-semibold text-brand-300">
            {userQuestion}
          </p>
        )}
      </header>

      {children && <div className="mt-10">{children}</div>}

      {(primaryAction || secondaryAction) && (
        <div className="mt-10 flex flex-wrap gap-3">
          {primaryAction && (
            <Link
              href={primaryAction.href}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-400 px-5 py-3 text-xs font-bold text-[#172738] transition-colors hover:bg-brand-300"
            >
              {primaryAction.label}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          )}
          {secondaryAction && (
            <Link
              href={secondaryAction.href}
              className="inline-flex items-center rounded-xl border border-white/15 bg-surface px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-surface-hover"
            >
              {secondaryAction.label}
            </Link>
          )}
        </div>
      )}
    </main>
  );
}

export function PageCard({ title, description, href }: { title: string; description: string; href?: string }) {
  const content = (
    <>
      <h2 className="text-sm font-bold text-white">{title}</h2>
      <p className="mt-2 text-xs leading-6 text-white/60">{description}</p>
      {href && <span className="mt-4 inline-flex text-xs font-bold text-brand-300">Open resource →</span>}
    </>
  );

  return href ? (
    <Link href={href} className="block rounded-2xl border border-white/10 bg-surface/80 p-5 transition-colors hover:border-brand-400/50 hover:bg-surface">
      {content}
    </Link>
  ) : (
    <article className="rounded-2xl border border-white/10 bg-surface/80 p-5">{content}</article>
  );
}
