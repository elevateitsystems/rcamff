import Link from "next/link";
import { CircularProgress } from "./CircularProgress";
import { CheckIcon, ChevronRightIcon } from "@/app/components/icons";

const checklist = [
  "Gold Standard report comparison",
  "Missed findings & clinical impact",
  "Accepted terminology dictionary",
  "OSCE rubric score breakdown",
];

export function AiFeedbackCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-64 rounded-2xl border border-teal-500/30 bg-surface/95 p-4 shadow-2xl backdrop-blur-md ${className}`}
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-white uppercase tracking-wider">AI Coach Assessment</p>
        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded border border-emerald-400/20">
          Grade A
        </span>
      </div>

      <div className="mt-3 flex justify-center">
        <div className="relative flex items-center justify-center">
          <CircularProgress value={86} />
          <span className="absolute text-lg font-extrabold text-white">86%</span>
        </div>
      </div>

      <p className="mt-2 text-center text-[11px] text-white/50">Exam Readiness Score</p>
      <p className="text-center text-xs font-bold text-teal-300">OSCE Exam Ready 🎯</p>

      <ul className="mt-3 flex flex-col gap-1.5 border-t border-white/10 pt-2.5">
        {checklist.map((item) => (
          <li key={item} className="flex items-center gap-1.5 text-[11px] text-white/70">
            <CheckIcon className="h-3.5 w-3.5 shrink-0 text-teal-400" />
            {item}
          </li>
        ))}
      </ul>

      <Link
        href="/workspace/chest-case-01/feedback"
        className="mt-3 flex items-center justify-between rounded-lg bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-300 transition-colors hover:bg-teal-500/20 border border-teal-500/20"
      >
        <span>View Full Assessment</span>
        <ChevronRightIcon className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
