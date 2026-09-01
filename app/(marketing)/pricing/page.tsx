import { DollarCircleIcon } from "@/app/components/icons";

export default function PricingPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-6xl flex-col items-center justify-center px-5 py-10 text-center sm:px-8 lg:min-h-dvh lg:px-16">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border-subtle bg-surface text-brand-400">
        <DollarCircleIcon className="h-6 w-6" />
      </div>
      <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
        Pricing
      </h1>
      <p className="mt-3 max-w-md text-white/50">
        This page is currently being built. Check back soon.
      </p>
    </main>
  );
}
