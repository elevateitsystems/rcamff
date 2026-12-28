"use client";

import { useRef, useState } from "react";
import { ArrowLeft, Check, CheckCircle2, FileSpreadsheet, Loader2, Upload, X } from "lucide-react";
import { Dialog } from "@/app/components/ui/Dialog";
import { errorMessage } from "@/lib/api/errors";
import { invalidate, setQueryData, useQuery } from "@/lib/api/query";
import { adminApi } from "@/lib/api/services";
import type { ImportPreview, ImportResult, ImportRow, LastImport } from "@/lib/api/types";

// Knowledge Base spreadsheet import: the backend analyses a CSV (POST /admin/knowledge-base/imports),
// matches rows to articles by KB ID, and applies the preview on confirmation (…/imports/{id}/apply).

type Step = "source" | "analysing" | "preview" | "confirm" | "applying" | "done";

const LAST_IMPORT_KEY = "admin/kb-import-latest";
const MAX_BYTES = 5 * 1024 * 1024;
const COLUMNS = ["KB ID", "Title", "Category", "Region", "Knowledge Type", "Exam Relevance", "Read Time", "Summary", "Learning Objective"];

const statusStyle: Record<ImportRow["status"], { label: string; className: string }> = {
  new: { label: "New", className: "border-brand-400/40 bg-brand-400/10 text-brand-300" },
  update: { label: "Update", className: "border-sky-400/40 bg-sky-400/10 text-sky-200" },
  unchanged: { label: "Unchanged", className: "border-white/15 bg-white/5 text-white/55" },
  error: { label: "Error", className: "border-red-400/40 bg-red-500/10 text-red-200" },
};

const sizeLabel = (bytes: number) => (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);

/** When the Knowledge Base was last updated from a spreadsheet (GET …/imports/latest; 204 when never). */
export function KbLastImport() {
  const last = useQuery<LastImport | null>(LAST_IMPORT_KEY, () => adminApi.latestImport().then((data) => data ?? null)).data;
  if (!last) return null;
  return <p className="mt-2 flex items-center gap-1.5 text-[11px] text-white/50"><FileSpreadsheet className="h-3.5 w-3.5 text-brand-400" /> Last spreadsheet import {new Date(last.at).toLocaleString("en-AU", { dateStyle: "medium", timeStyle: "short" })} · {last.file} · {last.added} added, {last.updated} updated, {last.skipped} skipped</p>;
}

export function KbSpreadsheetImport() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("source");
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState<ImportPreview | null>(null);
  const [asDrafts, setAsDrafts] = useState(true);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const counts = preview?.counts ?? { rows: 0, new: 0, update: 0, unchanged: 0, error: 0 };
  const importable = counts.new + counts.update;

  const reset = () => {
    setStep("source");
    setFile(null);
    setFileError("");
    setPreview(null);
    setResult(null);
    setError("");
    setAsDrafts(true);
  };
  const close = () => {
    if (step === "analysing" || step === "applying") return;
    setOpen(false);
    reset();
  };

  const choose = (picked: File | undefined) => {
    if (!picked) return;
    const name = picked.name.toLowerCase();
    if (name.endsWith(".xlsx") || name.endsWith(".xls")) {
      setFile(null);
      setFileError("Excel files can't be read directly. In Excel choose File → Save As → “CSV UTF-8”, then upload the .csv file.");
      return;
    }
    if (!name.endsWith(".csv")) {
      setFile(null);
      setFileError(`“${picked.name}” isn't a CSV file. Choose a .csv spreadsheet.`);
      return;
    }
    if (picked.size > MAX_BYTES) {
      setFile(null);
      setFileError("That file is larger than 5 MB.");
      return;
    }
    setFileError("");
    setFile(picked);
  };

  const analyse = async () => {
    if (!file) return;
    setStep("analysing");
    setError("");
    try {
      setPreview(await adminApi.analyseImport(file));
      setStep("preview");
    } catch (reason) {
      setError(errorMessage(reason, "The spreadsheet couldn't be read. Check the columns and try again."));
      setStep("source");
    }
  };

  const apply = async () => {
    if (!preview) return;
    setStep("applying");
    setError("");
    try {
      const applied = await adminApi.applyImport(preview.id, asDrafts);
      setResult(applied);
      setQueryData<LastImport | null>(LAST_IMPORT_KEY, { at: applied.appliedAt, file: preview.fileName, added: applied.added.length, updated: applied.updated, skipped: applied.skipped });
      invalidate("admin/articles");
      invalidate("content/articles");
      invalidate("admin/dashboard");
      setStep("done");
    } catch (reason) {
      setError(errorMessage(reason, "The import couldn't be applied. Analyse the file again and retry."));
      setStep("confirm");
    }
  };

  const footer = (() => {
    const secondary = "h-10 rounded-xl border border-border-subtle px-4 text-xs font-semibold text-white/80 transition hover:border-white/30 hover:text-white disabled:opacity-50";
    const primary = "inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 text-xs font-bold text-background transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50";
    if (step === "source") return <><button type="button" onClick={close} className={secondary}>Cancel</button><button type="button" onClick={analyse} disabled={!file} className={primary}><Upload className="h-4 w-4" /> Upload &amp; preview</button></>;
    if (step === "preview") return <><button type="button" onClick={() => { setStep("source"); setPreview(null); }} className={secondary}><ArrowLeft className="mr-1 inline h-3.5 w-3.5" />Choose another file</button><button type="button" onClick={() => setStep("confirm")} disabled={!importable} className={primary}>Import {importable} row{importable === 1 ? "" : "s"}</button></>;
    if (step === "confirm") return <><button type="button" onClick={() => setStep("preview")} className={secondary}>Back to preview</button><button type="button" data-autofocus onClick={apply} className={primary}><Check className="h-4 w-4" /> Confirm import</button></>;
    if (step === "done") return <button type="button" onClick={close} className={primary}>Done</button>;
    return null;
  })();

  const titles: Record<Step, string> = { source: "Import Spreadsheet", analysing: "Reading spreadsheet…", preview: "Review import", confirm: "Confirm import", applying: "Importing…", done: "Import complete" };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-lg border border-brand-400/50 px-4 py-2.5 text-xs font-semibold text-brand-300 hover:border-brand-400 hover:text-white"><FileSpreadsheet className="h-4 w-4" /> Import Spreadsheet</button>
      <Dialog open={open} onClose={close} size="xl" dismissible={step !== "analysing" && step !== "applying"} title={titles[step]}
        description={step === "source" ? "Update Knowledge Base articles from your master spreadsheet. Rows are matched to existing articles by their permanent KB ID." : step === "preview" && preview ? `${preview.fileName} · ${counts.rows} rows · ${preview.columns.length} columns detected` : undefined}
        footer={footer}>
        {error && <p role="alert" className="mb-4 rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">{error}</p>}

        {step === "source" && (
          <div className="space-y-3">
            <div role="button" tabIndex={0} onClick={() => input.current?.click()} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); input.current?.click(); } }}
              onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(event) => { event.preventDefault(); setDragging(false); choose(event.dataTransfer.files[0]); }}
              className={`flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition ${dragging ? "border-brand-400 bg-brand-400/[0.06]" : "border-border-subtle hover:border-white/30"}`}>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-400/10 text-brand-400"><Upload className="h-6 w-6" /></span>
              <p className="mt-3 text-sm font-semibold text-white">Drop your spreadsheet here, or <span className="text-brand-300 underline">choose a file</span></p>
              <p className="mt-1 text-xs text-white/50">CSV (UTF-8) · one article per row · first row holds the column names · up to 5 MB</p>
              <input ref={input} type="file" accept=".csv,text/csv" className="sr-only" aria-label="Choose spreadsheet file" onChange={(event) => { choose(event.target.files?.[0]); event.target.value = ""; }} />
            </div>
            {fileError && <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">{fileError}</p>}
            {file && (
              <div className="flex items-center gap-3 rounded-xl border border-brand-400/40 bg-brand-400/[0.05] p-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-500/15 text-emerald-300"><FileSpreadsheet className="h-5 w-5" /></span>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-white">{file.name}</p><p className="text-[11px] text-white/50">{sizeLabel(file.size)} · ready to preview</p></div>
                <button type="button" onClick={() => setFile(null)} aria-label="Remove file" className="grid h-8 w-8 place-items-center rounded-lg text-white/50 hover:bg-white/5 hover:text-white"><X className="h-4 w-4" /></button>
              </div>
            )}
            <p className="text-[11px] leading-5 text-white/45">Expected columns: {COLUMNS.join(" · ")}. Excel users: save the sheet as “CSV UTF-8” first. Nothing changes until you confirm the preview.</p>
          </div>
        )}

        {(step === "analysing" || step === "applying") && (
          <p className="flex items-center gap-3 py-6 text-sm text-white/80" aria-live="polite"><Loader2 className="h-5 w-5 animate-spin text-brand-400" /> {step === "analysing" ? "Reading the spreadsheet and matching KB IDs…" : `Importing ${importable} rows into the Knowledge Base…`}</p>
        )}

        {step === "preview" && preview && (
          <div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {([["Rows", counts.rows, "text-white"], ["New", counts.new, "text-brand-300"], ["Updates", counts.update, "text-sky-200"], ["Unchanged", counts.unchanged, "text-white/60"], ["Errors", counts.error, "text-red-200"]] as const).map(([label, value, tone]) => (
                <div key={label} className="rounded-xl border border-border-subtle bg-background p-3"><p className="text-[10px] font-bold uppercase tracking-wider text-white/45">{label}</p><p className={`mt-1 text-xl font-bold ${tone}`}>{value}</p></div>
              ))}
            </div>
            <div className="mt-4 max-h-[46vh] overflow-auto rounded-xl border border-border-subtle">
              <table className="w-full min-w-[640px] text-left text-xs">
                <thead className="sticky top-0 bg-surface text-[10px] uppercase tracking-wider text-white/45"><tr><th className="px-3 py-2.5">Row</th><th className="px-3 py-2.5">KB ID</th><th className="px-3 py-2.5">Title</th><th className="px-3 py-2.5">Region · Type</th><th className="px-3 py-2.5">Result</th></tr></thead>
                <tbody className="divide-y divide-border-subtle">
                  {preview.rows.map((row) => (
                    <tr key={`${row.row}-${row.kbId}`} className="align-top">
                      <td className="px-3 py-2.5 text-white/45">{row.row}</td>
                      <td className="whitespace-nowrap px-3 py-2.5 font-semibold text-brand-300">{row.kbId || "—"}</td>
                      <td className="px-3 py-2.5"><p className="font-semibold text-white">{row.title || "Untitled"}</p>{row.changes.map((change) => <p key={change.field} className="mt-0.5 text-[11px] text-sky-200/80">{change.field}: <span className="text-white/45 line-through">{change.from}</span> → {change.to}</p>)}{row.error && <p className="mt-0.5 text-[11px] text-red-200">{row.error}</p>}</td>
                      <td className="px-3 py-2.5 text-white/65">{row.region ?? "—"}<br /><span className="text-white/45">{row.knowledgeType ?? ""}</span></td>
                      <td className="px-3 py-2.5"><span className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${statusStyle[row.status].className}`}>{statusStyle[row.status].label}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <label className="mt-4 flex items-center gap-2.5 text-xs text-white/80"><input type="checkbox" checked={asDrafts} onChange={(event) => setAsDrafts(event.target.checked)} className="h-4 w-4 accent-[#2eb5a1]" /> Add new articles as drafts so they can be reviewed before students see them</label>
            {counts.error > 0 && <p className="mt-2 text-[11px] text-white/50">Rows with errors are skipped. Fix them in the spreadsheet and import again.</p>}
            {!importable && <p className="mt-2 text-[11px] text-brand-300">Everything in this sheet is already up to date.</p>}
            <p className="mt-2 text-[11px] text-white/45">This preview can be applied once, within 24 hours.</p>
          </div>
        )}

        {step === "confirm" && (
          <div className="space-y-3">
            <p className="text-sm text-white/80">This will change the Knowledge Base:</p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-brand-400" /> <b className="text-white">{counts.new}</b> new article{counts.new === 1 ? "" : "s"} added {asDrafts ? "as drafts" : "and published"}</li>
              <li className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-sky-300" /> <b className="text-white">{counts.update}</b> existing article{counts.update === 1 ? "" : "s"} updated</li>
              <li className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-red-300" /> <b className="text-white">{counts.error}</b> row{counts.error === 1 ? "" : "s"} skipped because of errors</li>
              <li className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-white/30" /> <b className="text-white">{counts.unchanged}</b> unchanged</li>
            </ul>
          </div>
        )}

        {step === "done" && result && (
          <div className="py-2 text-center" aria-live="polite">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-400/15 text-brand-400"><CheckCircle2 className="h-7 w-7" /></span>
            <p className="mt-3 text-base font-bold text-white">Knowledge Base updated</p>
            <p className="mt-1 text-xs text-white/60">{result.added.length} added{asDrafts && result.added.length ? " as drafts" : ""} · {result.updated} updated · {result.skipped} skipped</p>
            {result.added.length > 0 && <ul className="mx-auto mt-4 max-w-sm space-y-1.5 text-left">{result.added.map((title) => <li key={title} className="flex items-center gap-2 rounded-lg border border-border-subtle bg-background px-3 py-2 text-xs"><Check className="h-3.5 w-3.5 text-brand-400" /> {title}{asDrafts && <span className="ml-auto text-[10px] text-white/45">Draft</span>}</li>)}</ul>}
          </div>
        )}
      </Dialog>
    </>
  );
}
