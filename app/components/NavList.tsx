"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getNavGroups } from "../lib/navigation";

interface NavListProps {
  isAuthenticated: boolean;
  onNavigate?: () => void;
}

export function NavList({ isAuthenticated, onNavigate }: NavListProps) {
  const pathname = usePathname();
  const navGroups = getNavGroups(isAuthenticated);

  return (
    <nav className="flex flex-col gap-6">
      {navGroups.map((group) => (
        <div key={group.title}>
          <h3 className="px-3 text-xs font-bold uppercase tracking-wider text-white/40">
            {group.title}
          </h3>
          <ul className="mt-2 flex flex-col gap-0.5">
            {group.items.map((item) => {
              const isActive = item.href === pathname;
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-lg border-l-2 py-2 pl-3 pr-3 text-sm transition-colors duration-150 ${
                      isActive
                        ? "border-brand-400 bg-white/6 font-medium text-brand-400"
                        : "border-transparent text-white/55 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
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
