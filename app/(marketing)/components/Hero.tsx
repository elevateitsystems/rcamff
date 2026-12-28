import { Button } from "@/app/components/Button";
import { AiFeedbackCard } from "./AiFeedbackCard";
import { EyeIcon, RocketIcon, ShieldCheckIcon } from "@/app/components/icons";
import Image from "next/image";

export function Hero() {
  return (
    <section className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12 py-4 min-h-[calc(100vh-80px)]">
      <div>
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-surface/50 text-xs font-medium text-teal-400 tracking-wide uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-400"></span>
          Radiographic Reporting Exam Preparation
        </div>

        <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
          Pass your reporting exam <br />
          <span className="text-teal-400">with confidence.</span>
        </h1>

        <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg max-w-lg">
          Review radiographic cases, write your own structured reports, then get
          educational feedback and compare your work with a Gold Standard — so you
          know exactly what to improve before exam day.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            href="/signup"
            rounded="xl"
            fullWidth
            icon={<RocketIcon className="h-4 w-4" />}
            className="sm:w-auto text-slate-950 font-bold bg-teal-400 hover:bg-teal-300 shadow-lg shadow-teal-500/20"
          >
            Start Free Practice
          </Button>
          <Button
            href="/knowledge-base"
            variant="secondary"
            rounded="xl"
            fullWidth
            icon={<EyeIcon className="h-4 w-4" />}
            className="sm:w-auto"
          >
            Explore Learning Resources
          </Button>
        </div>

        {/* Small trust strip beneath CTA */}
        <p className="mt-4 text-sm text-white/50">
          Elbow + Knee cases free · Full feedback workflow · No payment card required
        </p>

        <div className="mt-6 flex flex-wrap gap-4 text-xs text-white/60">
          <span className="flex items-center gap-1.5">
            <ShieldCheckIcon className="h-4 w-4 text-teal-400" />
            You write every report
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheckIcon className="h-4 w-4 text-teal-400" />
            AABCS rubric feedback
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheckIcon className="h-4 w-4 text-teal-400" />
            Built for Exam Preparation
          </span>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-sm pb-6 pr-6 max-sm:mt-16 lg:max-w-none">
        <div className="relative aspect-[4/3.4] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-surface via-[#172738] to-background shadow-2xl">
          <Image
            src="/assets/chest_xray1.png"
            alt="Elbow X-ray in the report workspace"
            fill
            className="object-cover opacity-90 hover:opacity-100 transition-opacity"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-slate-950/80 backdrop-blur border border-white/10 px-3 py-1.5 rounded-lg text-xs text-white font-medium">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            Sample feedback preview
          </div>
        </div>
        <AiFeedbackCard className="absolute -bottom-2 right-2 xl:-right-20 max-w-xs shadow-2xl border border-teal-500/30" />
      </div>
    </section>
  );
}
