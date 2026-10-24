import type { ReactNode } from "react";
import type { UserRound } from "lucide-react";

type Icon = typeof UserRound;

export function Card({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`pf-card ${className}`}>{children}</section>;
}

export function CardHead({ icon: CardIcon, title, hint, action }: { icon: Icon; title: string; hint?: string; action?: ReactNode }) {
  return <div className="pf-card-head"><div className="pf-title"><span className="pf-icon"><CardIcon size={20} /></span><div><h2>{title}</h2>{hint && <p>{hint}</p>}</div></div>{action}</div>;
}

export function Stat({ icon: StatIcon, value, label, tone = "" }: { icon: Icon; value: string; label: string; tone?: "purple" | "blue" | "amber" | "" }) {
  return <div className={`pf-stat ${tone}`}><StatIcon size={20} /><b>{value}</b><span>{label}</span></div>;
}
