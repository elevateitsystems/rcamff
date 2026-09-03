import { Button } from "@/app/components/Button";
import { AiFeedbackCard } from "./AiFeedbackCard";
import { EyeIcon, FileTextIcon, RocketIcon, ShieldCheckIcon } from "@/app/components/icons";
import { startReportingHref } from "@/app/lib/navigation";
import Image from "next/image";
import Link from "next/link";

const targetProfessions = ["Radiography", "Chiropractic", "Podiatry", "OSCE Exam Ready"];

export function Hero() {
  return (
    <section className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12 py-4">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-300">
          <span className="flex h-2 w-2 rounded-full bg-teal-400 animate-pulse"></span>
          Initial Launch: Australia 🇦🇺 &bull; {targetProfessions.join(" • ")}
        </div>

        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
          Become exam-ready in{" "}
          <span className="bg-gradient-to-r from-teal-300 via-emerald-400 to-teal-500 bg-clip-text text-transparent">
            radiographic reporting.
          </span>
        </h1>

        <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
          The student writes the report. <strong className="text-white">WriteXrayReports</strong> teaches you how to make the next one better. Built specifically for Radiography, Chiropractic, and Podiatry students preparing for OSCEs and clinical placements.
        </p>

        <div className="mt-6 flex flex-wrap gap-2 text-xs text-white/60">
          <span className="flex items-center gap-1 bg-surface px-2.5 py-1 rounded-md border border-white/10">
            <ShieldCheckIcon className="h-3.5 w-3.5 text-teal-400" />
            Confidence
          </span>
          <span className="flex items-center gap-1 bg-surface px-2.5 py-1 rounded-md border border-white/10">
            <ShieldCheckIcon className="h-3.5 w-3.5 text-teal-400" />
            Competence
          </span>
          <span className="flex items-center gap-1 bg-surface px-2.5 py-1 rounded-md border border-white/10">
            <ShieldCheckIcon className="h-3.5 w-3.5 text-teal-400" />
            Clinical Readiness
          </span>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            href={startReportingHref}
            rounded="xl"
            fullWidth
            icon={<RocketIcon className="h-4 w-4" />}
            className="sm:w-auto text-slate-950 font-bold bg-teal-400 hover:bg-teal-300 shadow-lg shadow-teal-500/20"
          >
            Try Practice Workspace Demo
          </Button>
          <Button
            href="/cases"
            variant="secondary"
            rounded="xl"
            fullWidth
            icon={<EyeIcon className="h-4 w-4" />}
            className="sm:w-auto"
          >
            Browse Case Library
          </Button>
        </div>

        <div className="mt-6 flex items-center gap-4 text-xs text-white/40">
          <span>Aligned with AU Universities:</span>
          <span className="font-semibold text-white/60">USYD &bull; Monash &bull; UQ &bull; QUT &bull; RMIT &bull; UniSA</span>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-sm pb-6 pr-6 lg:max-w-none">
        <div className="relative aspect-[4/3.4] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-surface via-[#12161a] to-background shadow-2xl">
          <Image
            src="/assets/chest_xray.png"
            alt="Diagnostic Chest X-ray Report Workspace"
            fill
            className="object-cover opacity-90 hover:opacity-100 transition-opacity"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-slate-950/80 backdrop-blur border border-white/10 px-3 py-1.5 rounded-lg text-xs text-white font-medium">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            Case #01: Chest PA View &bull; Coach Mode
          </div>
        </div>
        <AiFeedbackCard className="absolute -bottom-2 -right-2 max-w-xs shadow-2xl border border-teal-500/30" />
      </div>
    </section>
  );
}
