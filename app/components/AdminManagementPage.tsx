import Link from "next/link";

export function AdminManagementPage({ title, description, itemLabel }: { title: string; description: string; itemLabel: string }) {
  return (
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Admin</p>
          <h1 className="mt-2 text-3xl font-extrabold text-white">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/60">{description}</p>
        </div>
        <button type="button" className="rounded-xl bg-brand-400 px-5 py-2.5 text-xs font-bold text-[#172738] hover:bg-brand-300">Add {itemLabel}</button>
      </div>
      <div className="mt-8 rounded-2xl border border-white/10 bg-surface/80 p-6">
        <div className="grid grid-cols-[1fr_auto_auto] items-center gap-5 border-b border-white/10 pb-4 text-xs font-bold uppercase tracking-wider text-white/50">
          <span>Content</span><span>Status</span><span>Actions</span>
        </div>
        <div className="grid grid-cols-[1fr_auto_auto] items-center gap-5 py-5 text-sm text-white">
          <span>Manage existing {itemLabel.toLowerCase()} content</span>
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">Published</span>
          <div className="flex gap-2"><button type="button" className="text-xs font-bold text-brand-300">Edit</button><button type="button" className="text-xs font-bold text-white/55">Unpublish</button><button type="button" className="text-xs font-bold text-red-300">Remove</button></div>
        </div>
      </div>
      <Link href="/admin" className="mt-6 inline-flex text-xs font-bold text-brand-300 hover:text-brand-300">← Back to Admin Dashboard</Link>
    </main>
  );
}
