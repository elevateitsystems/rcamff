import Link from "next/link";
import { CircularProgress } from "./CircularProgress";
import { CheckIcon, ChevronRightIcon } from "./icons";

const checklist = [
  "Accurate anatomy",
  "Appropriate terminology",
  "Clear clinical correlation",
  "Well structured report",
];

export function AiFeedbackCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-64 rounded-2xl border border-border-subtle bg-surface p-5 shadow-2xl shadow-black/40 ${className}`}
    >
      <p className="text-sm font-semibold text-white">AI Feedback</p>

      <div className="mt-4 flex justify-center">
        <div className="relative flex items-center justify-center">
          <CircularProgress value={82} />
          <span className="absolute text-xl font-bold text-white">82%</span>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-white/40">Overall Competency</p>
      <p className="text-center text-sm font-semibold text-white">Very Good</p>

      <ul className="mt-4 flex flex-col gap-2">
        {checklist.map((item) => (
          <li key={item} className="flex items-center gap-2 text-xs text-white/60">
            <CheckIcon className="h-3.5 w-3.5 shrink-0 text-brand-400" />
            {item}
          </li>
        ))}
      </ul>

      <Link
        href="#"
        className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-400 transition-colors duration-150 hover:text-brand-300"
      >
        View Feedback
        <ChevronRightIcon className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
