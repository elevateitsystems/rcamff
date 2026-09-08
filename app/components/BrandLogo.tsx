import Link from "next/link";

function ChestLogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect x="1.5" y="1.5" width="61" height="61" rx="9" stroke="currentColor" strokeWidth="3" />
      <path d="M31.8 12v34M26.8 50h10M27.5 55h8.6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M29.4 15.5c-5.6-3.2-12.8-3.4-18.1-.9v4.3c6.4-.4 10.7 1.1 15.7 4.2M27.8 22.6c-6.9 3-13.7 2.1-18.3-1.6M27.8 28.8C20.6 33 13 31.3 9.5 27M27.8 35.2c-6.7 4.5-14.7 2.9-18-1.5M27.8 41.3c-5.8 4.6-12.8 4.2-16.5.7M34.6 15.5c5.6-3.2 12.8-3.4 18.1-.9v4.3c-6.4-.4-10.7 1.1-15.7 4.2M36.2 22.6c6.9 3 13.7 2.1 18.3-1.6M36.2 28.8C43.4 33 51 31.3 54.5 27M36.2 35.2c6.7 4.5 14.7 2.9 18-1.5M36.2 41.3c5.8 4.6 12.8 4.2 16.5.7"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="WriteXrayReports home"
      className={`group flex items-center gap-2.5 text-white transition-opacity hover:opacity-90 ${className}`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center text-teal-400 transition-transform duration-200 group-hover:scale-105">
        <ChestLogoMark className="h-11 w-11" />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="truncate text-base font-bold tracking-tight text-white">
          Write<span className="text-teal-400">Xray</span>Reports
        </span>
        <span className="text-[8px] font-semibold uppercase tracking-[0.15em] text-white/70">
          Radiographic Reporting Education
        </span>
      </span>
    </Link>
  );
}
