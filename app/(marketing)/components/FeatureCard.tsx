import Link from "next/link";
import type { FeatureCardData } from "@/app/lib/content";
import { ChevronRightIcon } from "@/app/components/icons";

export function FeatureCard({ title, description, href, icon: Icon }: FeatureCardData) {
  return (
    <div className="group flex flex-col rounded-2xl border border-border-subtle bg-white/2 p-6 transition-colors duration-200 ease-out hover:border-border-strong hover:bg-white/4">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-white/50">
        {description}
      </p>
      <Link
        href={href}
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-400 transition-colors duration-150 hover:text-brand-300"
      >
        Learn more
        <ChevronRightIcon className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}
