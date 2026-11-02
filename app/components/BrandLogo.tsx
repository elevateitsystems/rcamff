"use client";

import Image from "next/image";
import Link from "next/link";
import { useAuth } from "./SessionProvider";

export function BrandLogo({ className = "" }: { className?: string }) {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  return (
    <Link
      href={isAdmin ? "/admin/dashboard" : "/"}
      aria-label={isAdmin ? "WriteXrayReports admin dashboard" : "WriteXrayReports home"}
      className={`group flex max-w-full items-center gap-2.5 text-white transition-opacity hover:opacity-90 ${className}`}
    >
      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md transition-transform duration-200 group-hover:scale-105">
        <Image
          src="/assets/WXR-White-Logo-Transparent.png"
          alt=""
          fill
          priority
          sizes="44px"
          className="object-cover"
        />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="truncate text-base font-bold tracking-tight text-white">
          Write<span className="text-brand-400">Xray</span>Reports
        </span>
        <span className="text-[8px] font-semibold uppercase tracking-[0.15em] text-white/70">
          Radiographic Reporting Education
        </span>
      </span>
    </Link>
  );
}
