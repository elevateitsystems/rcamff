import { Button } from "./Button";
import { AiFeedbackCard } from "./AiFeedbackCard";
import { EyeIcon, FileTextIcon } from "./icons";
import { startReportingHref, viewExampleReportHref } from "../lib/navigation";
import Image from "next/image";
import { XrayPlaceholder } from "./XrayPlaceholder";

const heroBadges = ["AI-Powered", "Evidence-Based", "Student-Focused"];

export function Hero() {
  return (
    <section className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/25 bg-brand-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand-300">
          {heroBadges.join(" • ")}
        </div>

        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Write better radiographic reports
          <span className="text-brand-400">.</span>
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/50 sm:text-lg">
          Get instant AI feedback on your reports, learn from exemplar reports,
          and build the skills and confidence you need to excel in your studies
          and clinical practice.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            href={startReportingHref}
            rounded="xl"
            fullWidth
            icon={<FileTextIcon className="h-4 w-4" />}
            className="sm:w-auto"
          >
            Start Reporting
          </Button>
          <Button
            href={viewExampleReportHref}
            variant="secondary"
            rounded="xl"
            fullWidth
            icon={<EyeIcon className="h-4 w-4" />}
            className="sm:w-auto"
          >
            View Example Report
          </Button>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-sm pb-6 pr-6 lg:max-w-none">
        <div className="relative aspect-[4/3.4] overflow-hidden rounded-2xl border border-border-subtle bg-linear-to-br from-surface to-background">
          <Image
            src="/assets/xray_black.png"
            alt="Sample chest X-ray report"
            fill
            className="object-cover"
            priority
          />
        </div>
        <AiFeedbackCard className="absolute -bottom-0 -right-0" />
      </div>
    </section>
  );
}
