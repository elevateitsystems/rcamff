import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export function ScoreRing({ score, size = 96, label }: { score: number | null; size?: number; label?: string }) {
  const value = score ?? 0;
  const color = score === null ? "#304456" : value >= 75 ? "#2eb5a1" : value >= 50 ? "#f3c95b" : "#f87171";
  return (
    <div className="relative grid shrink-0 place-items-center rounded-full p-[6px]" style={{ width: size, height: size, background: `conic-gradient(${color} 0 ${value}%, #172738 ${value}% 100%)` }} role="img" aria-label={score === null ? "No score yet" : `${score}%${label ? ` ${label}` : ""}`}>
      <div className="grid h-full w-full place-items-center rounded-full bg-surface text-center">
        <div>
          <p className="font-bold leading-none text-white" style={{ fontSize: size * 0.24 }}>{score === null ? "–" : `${score}%`}</p>
          {label && <p className="mt-1 text-[10px] font-semibold text-white/55">{label}</p>}
        </div>
      </div>
    </div>
  );
}

export function Panel({ children, className = "", as: Tag = "section" }: { children: ReactNode; className?: string; as?: "section" | "article" | "div" | "aside" }) {
  return <Tag className={`rounded-xl border border-border-subtle bg-surface ${className}`}>{children}</Tag>;
}

export function PanelHeader({ icon: Icon, title, subtitle, action }: { icon?: React.ComponentType<{ className?: string }>; title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <h2 className="flex items-center gap-2 text-sm font-bold text-white">{Icon && <Icon className="h-4 w-4 shrink-0 text-brand-400" />}{title}</h2>
        {subtitle && <p className="mt-1 text-xs leading-5 text-white/55">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-400 transition hover:text-brand-300">{children} <ChevronRight className="h-3.5 w-3.5" /></Link>;
}

export function PageHeader({ eyebrow, title, description, actions, breadcrumbs }: { eyebrow?: string; title: string; description?: string; actions?: ReactNode; breadcrumbs?: Array<{ label: string; href?: string }> }) {
  return (
    <header className="rounded-xl border border-border-subtle bg-surface p-5 sm:p-6">
      {breadcrumbs && (
        <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1 text-[11px] text-white/50">
          {breadcrumbs.map((crumb, index) => (
            <span key={crumb.label} className="flex items-center gap-1">
              {index > 0 && <ChevronRight className="h-3 w-3" />}
              {crumb.href ? <Link href={crumb.href} className="text-brand-400 hover:text-brand-300">{crumb.label}</Link> : <span className="text-white/70">{crumb.label}</span>}
            </span>
          ))}
        </nav>
      )}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="min-w-0">
          {eyebrow && <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-400">{eyebrow}</p>}
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h1>
          {description && <p className="mt-2 max-w-2xl text-sm leading-6 text-white/60">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </header>
  );
}

export function EmptyState({ icon: Icon, title, description, action }: { icon: React.ComponentType<{ className?: string }>; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-border-subtle px-6 py-10 text-center">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-400/10 text-brand-400"><Icon className="h-5 w-5" /></span>
      <p className="mt-3 text-sm font-semibold text-white">{title}</p>
      <p className="mt-1 max-w-md text-xs leading-5 text-white/55">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export const buttonStyles = {
  primary: "inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 text-xs font-bold text-background transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50",
  secondary: "inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-background/40 px-4 text-xs font-semibold text-white transition hover:border-brand-400/60 disabled:cursor-not-allowed disabled:opacity-50",
  coach: "inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 text-xs font-bold text-[#1b1500] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50",
  exam: "inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#b57bff] px-4 text-xs font-bold text-[#170633] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50",
  ghost: "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-white/70 transition hover:bg-white/5 hover:text-white",
} as const;

export function Chip({ children, tone = "neutral", className = "" }: { children: ReactNode; tone?: "neutral" | "brand" | "coach" | "exam" | "warn" | "free" | "locked"; className?: string }) {
  const tones = {
    neutral: "border-border-subtle bg-background/70 text-white/75",
    brand: "border-brand-400/40 bg-brand-400/10 text-brand-300",
    coach: "border-amber-400/40 bg-amber-400/10 text-amber-200",
    exam: "border-[#b57bff]/45 bg-[#b57bff]/10 text-[#dcc2ff]",
    warn: "border-amber-400/40 bg-amber-400/10 text-amber-200",
    free: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200",
    locked: "border-white/15 bg-black/40 text-white/70",
  };
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold ${tones[tone]} ${className}`}>{children}</span>;
}
