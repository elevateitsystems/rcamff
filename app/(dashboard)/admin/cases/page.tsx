import { demoCases } from "@/lib/demo-data";
import { EyeIcon, FileTextIcon, RocketIcon, ShieldCheckIcon } from "@/app/components/icons";
import Link from "next/link";

export default function AdminCasesManagerPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
            Educator CMS &bull; Case Management
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Case Content Library CMS
          </h1>
          <p className="mt-1 text-sm text-white/60">
            Create, edit, and publish radiographic cases, Gold Standard reports, and marking rubrics for students.
          </p>
        </div>
        <Link
          href="/admin/cases/new"
          className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-teal-300 transition-colors shadow"
        >
          <RocketIcon className="h-4 w-4" />
          Create New Case
        </Link>
      </div>

      <div className="rounded-3xl border border-white/10 bg-surface/90 p-6 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-white">
            <thead>
              <tr className="border-b border-white/10 text-white/50 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Case Title & Region</th>
                <th className="py-3 px-4">Modality</th>
                <th className="py-3 px-4">Difficulty</th>
                <th className="py-3 px-4">Target Professions</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {demoCases.map((c) => (
                <tr key={c.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-bold text-white">
                    {c.title}
                    <span className="block text-[11px] font-normal text-teal-400">
                      {c.subtitle}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-[10px] font-bold text-slate-950 bg-teal-400 px-2 py-0.5 rounded">
                      {c.modality}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20">
                      {c.difficulty}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1">
                      {c.targetProfessions.map((p) => (
                        <span key={p} className="text-[9px] font-medium text-white/60 bg-white/5 px-1.5 py-0.5 rounded">
                          {p}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right space-x-2">
                    <Link
                      href={`/workspace/${c.id}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface-hover text-white font-semibold border border-white/10 hover:bg-white/10"
                    >
                      <EyeIcon className="h-3.5 w-3.5" />
                      Preview
                    </Link>
                    <Link
                      href="/admin/cases/new"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-500/10 text-teal-300 font-semibold border border-teal-500/20 hover:bg-teal-500/20"
                    >
                      Edit Case
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
