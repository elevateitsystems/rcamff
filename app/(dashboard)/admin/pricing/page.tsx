"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, RotateCcw, Save } from "lucide-react";
import { planIds, plans, topUpIds, type PlanId, type ProductId } from "@/lib/plans";
import { errorMessage } from "@/lib/api/errors";
import { formatAud, resetPricing, savePricing, useAdminPricing, type PricingConfig } from "@/lib/store/pricing";

const fieldClass = "w-full rounded-lg border border-border-subtle bg-background px-3 py-2.5 text-sm text-white outline-none focus:border-brand-400";
const labelClass = "mb-1.5 block text-xs font-semibold text-white/80";

const productOrder: ProductId[] = [...topUpIds, "exam-elite"];

export default function AdminPricingPage() {
  const pricing = useAdminPricing();
  if (!pricing.data) {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 py-8 text-white sm:px-6 lg:px-8">
        <Link href="/admin/dashboard" className="inline-flex items-center gap-2 text-xs font-semibold text-brand-400"><ArrowLeft className="h-4 w-4" /> Admin Dashboard</Link>
        <h1 className="mt-4 text-3xl font-bold">Pricing Management</h1>
        {pricing.error ? <p role="alert" className="mt-5 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200">{errorMessage(pricing.error, "We couldn't load the pricing settings.")} <button type="button" onClick={() => pricing.refetch()} className="font-semibold underline">Try again</button></p> : <p className="mt-5 text-sm text-white/60">Loading pricing…</p>}
      </main>
    );
  }
  return <PricingEditor stored={pricing.data} />;
}

function PricingEditor({ stored }: { stored: PricingConfig }) {
  const [draft, setDraft] = useState<PricingConfig | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const config = draft ?? stored;

  const setPlan = (id: PlanId, changes: Partial<PricingConfig["plans"][PlanId]>) => setDraft({ ...config, plans: { ...config.plans, [id]: { ...config.plans[id], ...changes } } });
  const setProduct = (id: ProductId, changes: Partial<PricingConfig["products"][ProductId]>) => setDraft({ ...config, products: { ...config.products, [id]: { ...config.products[id], ...changes } } });
  const num = (value: string) => (value === "" ? NaN : Number(value));

  const save = () => {
    for (const id of planIds) {
      const plan = config.plans[id];
      if (!plan.name.trim()) return setError("Every plan needs a name.");
      if (!(plan.priceAud >= 0)) return setError(`${plan.name}: enter a valid price.`);
      if (!Number.isInteger(plan.examinerAttempts) || plan.examinerAttempts < 0) return setError(`${plan.name}: Examiner attempts must be a whole number (0 or more).`);
      if (plan.durationDays !== null && (!Number.isInteger(plan.durationDays) || plan.durationDays < 1)) return setError(`${plan.name}: access length must be at least 1 day.`);
    }
    for (const id of productOrder) {
      const product = config.products[id];
      if (!(product.priceAud >= 0)) return setError(`${product.name}: enter a valid price.`);
      if (!Number.isInteger(product.tokens) || product.tokens < 1) return setError(`${product.name}: attempts must be a whole number of at least 1.`);
    }
    setBusy(true);
    setError("");
    savePricing(config).then(() => {
      setDraft(null);
      setNotice("Pricing saved. New purchases use these prices straight away; existing passes and tokens are unchanged.");
    }, (reason) => setError(errorMessage(reason, "The pricing couldn't be saved. Please try again."))).finally(() => setBusy(false));
  };

  const reset = () => {
    if (!window.confirm("Restore the shipped default prices, allowances and plan features? Your saved pricing edits will be replaced.")) return;
    setBusy(true);
    setError("");
    resetPricing().then(() => {
      setDraft(null);
      setNotice("Default pricing restored.");
    }, (reason) => setError(errorMessage(reason, "The default prices couldn't be restored."))).finally(() => setBusy(false));
  };

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 text-white sm:px-6 lg:px-8">
      <Link href="/admin/dashboard" className="inline-flex items-center gap-2 text-xs font-semibold text-brand-400"><ArrowLeft className="h-4 w-4" /> Admin Dashboard</Link>
      <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Admin · Pricing</p>
          <h1 className="mt-2 text-3xl font-bold">Pricing Management</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/60">Set plan prices, access length, included Examiner attempts, top-up bundles and Exam Elite™. All prices are in AUD and appear immediately on the public Pricing page, home page, checkout and student billing.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={reset} disabled={busy} className="inline-flex items-center gap-2 rounded-lg border border-border-subtle px-4 py-2.5 text-xs font-semibold text-white/70 hover:text-white disabled:opacity-50"><RotateCcw className="h-4 w-4" /> Restore defaults</button>
          <button type="button" onClick={save} disabled={!draft || busy} className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-xs font-bold text-background hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"><Save className="h-4 w-4" /> Save changes</button>
        </div>
      </div>

      {notice && !draft && <p role="status" className="mt-5 rounded-lg border border-brand-400/30 bg-brand-400/10 px-4 py-2.5 text-xs text-brand-300">{notice}</p>}
      {error && <p role="alert" className="mt-5 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200">{error}</p>}

      <h2 className="mt-8 text-base font-bold">Plans</h2>
      <div className="mt-3 grid gap-4 lg:grid-cols-3">
        {planIds.map((id) => {
          const plan = config.plans[id];
          const paid = plan.durationDays !== null;
          return (
            <section key={id} className="space-y-4 rounded-xl border border-border-subtle bg-surface p-5" aria-label={`${plan.name} plan`}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-brand-400">{id === "free" ? "Free plan" : "Paid plan"} · currently {formatAud(plan.priceAud)}</p>
              <label className="block"><span className={labelClass}>Plan name</span><input value={plan.name} onChange={(event) => setPlan(id, { name: event.target.value })} className={fieldClass} /></label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block"><span className={labelClass}>Price (AUD)</span><input type="number" min={0} step="0.01" value={Number.isNaN(plan.priceAud) ? "" : plan.priceAud} disabled={!paid} onChange={(event) => setPlan(id, { priceAud: num(event.target.value) })} className={`${fieldClass} disabled:opacity-50`} /></label>
                <label className="block"><span className={labelClass}>Access (days)</span><input type="number" min={1} value={plan.durationDays === null ? "" : Number.isNaN(plan.durationDays) ? "" : plan.durationDays} disabled={!paid} placeholder={paid ? "" : "No expiry"} onChange={(event) => setPlan(id, { durationDays: num(event.target.value) })} className={`${fieldClass} disabled:opacity-50`} /></label>
              </div>
              <label className="block"><span className={labelClass}>Included Examiner attempts</span><input type="number" min={0} value={Number.isNaN(plan.examinerAttempts) ? "" : plan.examinerAttempts} onChange={(event) => setPlan(id, { examinerAttempts: num(event.target.value) })} className={fieldClass} /></label>
              <label className="block"><span className={labelClass}>Description</span><textarea rows={3} value={plan.summary} onChange={(event) => setPlan(id, { summary: event.target.value })} className={`${fieldClass} leading-6`} /></label>
              <label className="block"><span className={labelClass}>Features shown on the pricing card</span><textarea rows={8} value={plan.features.join("\n")} onChange={(event) => setPlan(id, { features: event.target.value.split("\n").map((line) => line.trim()).filter(Boolean) })} className={`${fieldClass} leading-6`} /><span className="mt-1 block text-[11px] text-white/45">One feature per line.</span></label>
              {!paid && <p className="text-[11px] text-white/45">Free Access is limited to the free cases and has no price or expiry.</p>}
            </section>
          );
        })}
      </div>

      <h2 className="mt-8 text-base font-bold">Examiner top-ups & Exam Elite™</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {productOrder.map((id) => {
          const product = config.products[id];
          return (
            <section key={id} className="space-y-4 rounded-xl border border-border-subtle bg-surface p-5" aria-label={product.name}>
              <label className="block"><span className={labelClass}>Name</span><input value={product.name} onChange={(event) => setProduct(id, { name: event.target.value })} className={fieldClass} /></label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block"><span className={labelClass}>Price (AUD)</span><input type="number" min={0} step="0.01" value={Number.isNaN(product.priceAud) ? "" : product.priceAud} onChange={(event) => setProduct(id, { priceAud: num(event.target.value) })} className={fieldClass} /></label>
                <label className="block"><span className={labelClass}>Attempts</span><input type="number" min={1} value={Number.isNaN(product.tokens) ? "" : product.tokens} onChange={(event) => setProduct(id, { tokens: num(event.target.value) })} className={fieldClass} /></label>
              </div>
              <p className="text-[11px] text-white/45">{Number.isFinite(product.priceAud / product.tokens) ? `${formatAud(Math.round((product.priceAud / product.tokens) * 100) / 100)} per attempt` : ""} · non-expiring</p>
            </section>
          );
        })}
      </div>
      <p className="mt-4 text-[11px] text-white/45">Changes apply to future purchases and new plan selections. Receipts and balances students already have are not changed. Shipped defaults: {planIds.map((id) => `${plans[id].name} ${formatAud(plans[id].priceAud)}`).join(" · ")}.</p>
    </main>
  );
}
