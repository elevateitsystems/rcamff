import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { demoCases } from "@/lib/demo-data";
import { CheckIcon } from "@/app/components/icons";

export default async function CaseOverviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const caseData = demoCases.find((item) => item.id === id);
  if (!caseData) notFound();

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-12">
      <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Case overview</p>
      <div className="mt-3 grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#172738]">
          <Image src={caseData.imageUrl} alt={caseData.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">{caseData.title}</h1>
          <p className="mt-2 text-sm font-semibold text-brand-300">{caseData.subtitle}</p>
          <p className="mt-5 text-sm leading-7 text-white/70">{caseData.patient.clinicalHistory}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-surface p-4 text-xs text-white/70"><strong className="block text-white">Examination</strong>{caseData.modality} · {caseData.viewsAvailable.join(", ")}</div>
            <div className="rounded-xl border border-white/10 bg-surface p-4 text-xs text-white/70"><strong className="block text-white">Estimated time</strong>{caseData.averageCompletionMinutes} minutes</div>
          </div>
          <h2 className="mt-7 text-sm font-bold text-white">Choose reporting mode</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Link href={`/workspace/${caseData.id}?mode=coach`} className="rounded-xl border border-brand-400 bg-brand-400 p-4 text-xs font-bold text-[#172738] hover:bg-brand-300"><CheckIcon className="mb-2 h-4 w-4" />Coach Mode<span className="mt-1 block font-medium opacity-75">Progressive guidance without giving the answer.</span></Link>
            <Link href={`/workspace/${caseData.id}?mode=examiner`} className="rounded-xl border border-white/15 bg-surface p-4 text-xs font-bold text-white hover:bg-surface-hover"><CheckIcon className="mb-2 h-4 w-4 text-brand-400" />Examiner Mode<span className="mt-1 block font-medium text-white/60">Independent, assessment-style reporting.</span></Link>
          </div>
        </div>
      </div>
    </main>
  );
}
