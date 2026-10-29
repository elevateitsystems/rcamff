import Link from "next/link";
import { BrandLogo } from "./components/BrandLogo";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-4 text-center text-white">
      <div className="max-w-md">
        <div className="flex justify-center"><BrandLogo /></div>
        <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Page not found</p>
        <h1 className="mt-3 text-3xl font-bold">We couldn&apos;t find that page.</h1>
        <p className="mt-3 text-sm leading-6 text-white/60">It may have moved or been removed. Here are some places to continue.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/student/dashboard" className="rounded-xl bg-brand-500 px-5 py-3 text-xs font-bold text-background">Go to Dashboard</Link>
          <Link href="/" className="rounded-xl border border-border-subtle px-5 py-3 text-xs font-semibold">Home</Link>
          <Link href="/support" className="rounded-xl border border-border-subtle px-5 py-3 text-xs font-semibold">Help & Support</Link>
        </div>
      </div>
    </main>
  );
}
