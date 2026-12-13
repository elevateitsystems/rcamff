import Link from "next/link";
import { CheckCircle2, Clock3, GraduationCap, Layers, Lock, Square, Timer } from "lucide-react";
import { caseThumbnail, caseTypeLabel } from "@/lib/demo-data";
import type { StudentCase as CaseItem } from "@/lib/api/types";
import { XrayImage } from "./XrayImage";
import { Chip } from "./Primitives";

interface CaseCardProps {
  caseItem: CaseItem;
  locked: boolean;
  bestScore?: number;
  hasDraft?: boolean;
}

/** Case Library card. Previewing a case is always free and never uses an Examiner attempt. */
export function CaseCard({ caseItem, locked, bestScore = -1, hasDraft }: CaseCardProps) {
  const thumb = caseThumbnail(caseItem);
  return (
    <Link href={`/cases/${caseItem.id}`} className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface transition hover:border-brand-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-400">
      <div className="relative aspect-[16/9] overflow-hidden bg-black">
        <XrayImage src={thumb} alt="" label={`${caseItem.region} · ${caseItem.views[0]?.label ?? "X-ray"}`} sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" fit="cover" compact className={`opacity-90 transition-transform duration-300 group-hover:scale-105 ${locked ? "opacity-50" : ""}`} />
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded bg-background/90 px-2 py-0.5 text-[10px] font-bold text-white">{caseItem.code}</span>
          {caseItem.access === "free" ? <Chip tone="free">Free case</Chip> : locked ? <Chip tone="locked"><Lock className="h-3 w-3" /> Full library</Chip> : null}
        </div>
        {bestScore >= 0 && <span className="absolute right-3 top-3 flex items-center gap-1 rounded bg-background/90 px-2 py-0.5 text-[10px] font-bold text-brand-300"><CheckCircle2 className="h-3 w-3" /> Best {bestScore}%</span>}
        {hasDraft && <span className="absolute bottom-3 left-3 rounded bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-[#1b1500]">Draft saved</span>}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[10px] font-bold uppercase tracking-wider text-brand-400">{caseItem.region}</p>
        <h2 className="mt-1 text-sm font-bold text-white transition-colors group-hover:text-brand-300">{caseItem.title}</h2>
        <p className="mt-2 line-clamp-2 text-xs leading-5 text-white/60">{caseItem.patient.clinicalHistory}</p>
        <div className="mb-4 mt-3 flex flex-wrap gap-1.5">
          <Chip>{caseItem.difficulty}</Chip>
          <Chip>{caseItem.caseType === "single" ? <Square className="h-3 w-3" /> : <Layers className="h-3 w-3" />}{caseTypeLabel(caseItem)}</Chip>
          <Chip><Clock3 className="h-3 w-3" />~{caseItem.averageCompletionMinutes} min</Chip>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border-subtle pt-3">
          <span className="flex gap-1.5">
            {caseItem.modes.includes("coach") && <Chip tone="coach"><GraduationCap className="h-3 w-3" /> Coach</Chip>}
            {caseItem.modes.includes("exam") && <Chip tone="exam"><Timer className="h-3 w-3" /> Examiner</Chip>}
          </span>
          <span className="text-[11px] font-bold text-brand-400">{locked ? "Preview" : bestScore >= 0 ? "Practise again" : "View case"} →</span>
        </div>
      </div>
    </Link>
  );
}
