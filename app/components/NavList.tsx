"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { getNavGroups } from "../lib/navigation";

interface NavListProps {
  role: "student" | "admin";
  onNavigate?: () => void;
}

export function NavList({ role, onNavigate }: NavListProps) {
  const pathname = usePathname();
  const tab = useSearchParams().get("tab");
  const navGroups = getNavGroups(role);
  // The most specific matching item wins, so "/admin/cases" doesn't also highlight "/admin".
  // Items with a ?tab= query (e.g. Billing) only match that tab of the page.
  const matches = (href: string) => {
    const [path, query] = href.split("?");
    const itemTab = query ? new URLSearchParams(query).get("tab") : null;
    if (!(pathname === path || pathname.startsWith(`${path}/`))) return false;
    return itemTab ? tab === itemTab : !navGroups.some((group) => group.items.some((item) => item.href.startsWith(`${path}?`) && tab === new URLSearchParams(item.href.split("?")[1]).get("tab")));
  };
  const activeHref = navGroups.flatMap((group) => group.items.map((item) => item.href))
    .filter(matches)
    .sort((a, b) => b.length - a.length)[0];

  return (
    <nav className="flex flex-col gap-5">
      {navGroups.map((group) => (
        <div key={group.title}>
          <h3 className="px-3 text-[11px] font-bold uppercase tracking-wider text-white/40">
            {group.title}
          </h3>
          <ul className="mt-1.5 flex flex-col gap-0.5">
            {group.items.map((item) => {
              const isActive = item.href === activeHref;
              const Icon = item.icon;
              return (
                <li key={`${group.title}-${item.href}`}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl border-l-2 py-2 pl-3 pr-3 text-xs transition-colors duration-150 ${
                      isActive
                        ? "border-brand-400 bg-brand-500/10 font-bold text-brand-300"
                        : "border-transparent text-white/60 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`h-4 w-4 shrink-0 ${isActive ? "text-brand-400" : "text-white/40"}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="text-[9px] font-bold text-brand-400 bg-brand-500/15 px-1.5 py-0.5 rounded border border-brand-500/20">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
