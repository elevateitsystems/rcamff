import { demoCases } from "@/lib/demo-data";
import { ArrowRightIcon, EyeIcon, FileTextIcon, RocketIcon } from "@/app/components/icons";
import Link from "next/link";
import Image from "next/image";

export function RecentReportsSection() {
  return (
    <section className="py-16 border-t border-white/10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
            Practice Case Exemplars
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-white tracking-tight">
            Featured Practice Cases
          </h2>
          <p className="mt-1 text-sm text-white/60">
            Select a case to launch the dual-pane DICOM report-writing workspace.
          </p>
        </div>
        <Link
          href="/cases"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-300 hover:text-teal-200 transition-colors"
        >
          View All Library Cases ({demoCases.length})
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {demoCases.slice(0, 3).map((c) => (
          <div
            key={c.id}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-surface/90 transition-all hover:border-teal-500/40 hover:shadow-xl"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <Image
                  src={c.imageUrl}
                  alt={c.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-slate-950 bg-teal-400 px-2 py-0.5 rounded">
                    {c.modality}
                  </span>
                  <span className="text-[10px] font-bold text-white bg-slate-950/80 px-2 py-0.5 rounded border border-white/10">
                    {c.region}
                  </span>
                </div>
                <span className="absolute bottom-3 right-3 text-[10px] font-bold text-emerald-400 bg-slate-950/90 px-2 py-0.5 rounded border border-emerald-500/30">
                  {c.difficulty}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-base font-bold text-white group-hover:text-teal-300 transition-colors line-clamp-1">
                  {c.title}
                </h3>
                <p className="mt-1 text-xs text-teal-400/80 font-medium">
                  {c.subtitle}
                </p>
                <p className="mt-3 text-xs text-white/60 line-clamp-2">
                  {c.patient.clinicalHistory}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {c.targetProfessions.map((prof) => (
                    <span
                      key={prof}
                      className="text-[10px] font-semibold text-white/50 bg-white/5 px-2 py-0.5 rounded"
                    >
                      {prof}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 pt-0 flex gap-2">
              <Link
                href={`/workspace/${c.id}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-500 px-3 py-2 text-xs font-bold text-slate-950 hover:bg-teal-400 transition-colors shadow"
              >
                <FileTextIcon className="h-3.5 w-3.5" />
                Write Report
              </Link>
              <Link
                href={`/workspace/${c.id}/feedback`}
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-surface-hover px-3 py-2 text-xs font-semibold text-white border border-white/10 hover:border-white/20 transition-colors"
                title="View Exemplar Gold Standard"
              >
                <EyeIcon className="h-3.5 w-3.5 text-teal-300" />
                Gold Standard
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
