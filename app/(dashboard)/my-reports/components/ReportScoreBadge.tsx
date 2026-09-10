const scoreStyles = (score: number) => {
  if (score >= 80) return "border-emerald-400/40 bg-emerald-500/10 text-emerald-400";
  if (score >= 60) return "border-indigo-400/40 bg-indigo-500/10 text-indigo-400";
  return "border-red-400/40 bg-red-500/10 text-red-400";
};

export function ReportScoreBadge({ score }: { score: number }) {
  return (
    <span
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${scoreStyles(
        score,
      )}`}
    >
      {score}%
    </span>
  );
}