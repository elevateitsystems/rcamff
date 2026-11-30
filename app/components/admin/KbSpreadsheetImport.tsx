"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, ArrowLeft, Check, CheckCircle2, FileSpreadsheet, Loader2, Lock, Upload, X } from "lucide-react";
import { Dialog } from "@/app/components/ui/Dialog";
import { analyseRows, applyImport, demoSheetColumns, demoSheetRows, DEMO_SHEET_NAME, type AnalysedRow, type RowStatus } from "@/lib/content/kb-import-demo";
import type { KnowledgeArticle } from "@/lib/content/knowledge-base";
import { saveCollection, useCollection } from "@/lib/store/content";
import { useStoredValue, writeValue } from "@/lib/store/local";
import { slugify } from "./AdminCollectionManager";

type Step = "source" | "reading" | "preview" | "confirm" | "importing" | "done";

interface LastImport { at: string; file: string; added: number; updated: number; skipped: number }

const LAST_IMPORT_KEY = "wxr:kb:last-import";
const ACCEPTED = [".xlsx", ".xls", ".csv"];
const readingSteps = ["Reading spreadsheet", "Checking columns", "Matching KB IDs"];

const statusStyle: Record<RowStatus, { label: string; className: string }> = {
  new: { label: "New", className: "border-brand-400/40 bg-brand-400/10 text-brand-300" },
  update: { label: "Update", className: "border-sky-400/40 bg-sky-400/10 text-sky-200" },
  unchanged: { label: "Unchanged", className: "border-white/15 bg-white/5 text-white/55" },
  error: { label: "Error", className: "border-red-400/40 bg-red-500/10 text-red-200" },
};

const sizeLabel = (bytes: number) => (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);
const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

/** Shows when the Knowledge Base was last updated from a spreadsheet. */
export function KbLastImport() {
  const last = useStoredValue<LastImport | null>(LAST_IMPORT_KEY, null);
  if (!last) return null;
  return <p className="mt-2 flex items-center gap-1.5 text-[11px] text-white/50"><FileSpreadsheet className="h-3.5 w-3.5 text-brand-400" /> Last spreadsheet import {new Date(last.at).toLocaleString("en-AU", { dateStyle: "medium", timeStyle: "short" })} · {last.file} · {last.added} added, {last.updated} updated, {last.skipped} skipped</p>;
}

/** Demo spreadsheet import/sync for Knowledge Base Management (frontend only, sample rows). */
export function KbSpreadsheetImport({ blank }: { blank: () => KnowledgeArticle }) {
  const articles = useCollection("articles");
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("source");
  const [file, setFile] = useState<{ name: string; size: number; demo: boolean } | null>(null);
  const [fileError, setFileError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [asDrafts, setAsDrafts] = useState(true);
  const [summary, setSummary] = useState<{ added: string[]; updated: number; skipped: number } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const cancelled = useRef(false);

  const rows: AnalysedRow[] = useMemo(() => analyseRows(demoSheetRows, articles), [articles]);
  const count = (status: RowStatus) => rows.filter((row) => row.status === status).length;
  const importable = count("new") + count("update");

  useEffect(() => {
    cancelled.current = false;
    return () => { cancelled.current = true; };
  }, []);

  const reset = () => {
    setStep("source");
    setFile(null);
    setFileError("");
    setProgress(0);
    setSummary(null);
    setAsDrafts(true);
  };
  const close = () => {
    if (step === "reading" || step === "importing") return;
    setOpen(false);
    reset();
  };

  const choose = (picked: File | undefined) => {
    if (!picked) return;
    const extension = picked.name.slice(picked.name.lastIndexOf(".")).toLowerCase();
    if (!ACCEPTED.includes(extension)) {
      setFile(null);
      setFileError(`“${picked.name}” isn't a spreadsheet. Choose an .xlsx, .xls or .csv file.`);
      return;
    }
    setFileError("");
    setFile({ name: picked.name, size: picked.size, demo: false });
  };

  const read = async () => {
    setStep("reading");
    for (let index = 0; index < readingSteps.length; index += 1) {
      setProgress(index);
      await sleep(650);
      if (cancelled.current) return;
    }
    setProgress(readingSteps.length);
    setStep("preview");
  };

  const runImport = async () => {
    setStep("importing");
    await sleep(1200);
    if (cancelled.current || !file) return;
    const added = rows.filter((row) => row.status === "new").map((row) => row.title);
    const result = { added, updated: count("update"), skipped: count("error") };
    saveCollection("articles", applyImport(articles, rows, blank, asDrafts, slugify));
    writeValue<LastImport>(LAST_IMPORT_KEY, { at: new Date().toISOString(), file: file.name, added: added.length, updated: result.updated, skipped: result.skipped });
    setSummary(result);
    setStep("done");
  };

  const footer = (() => {
    const secondary = "h-10 rounded-xl border border-border-subtle px-4 text-xs font-semibold text-white/80 transition hover:border-white/30 hover:text-white disabled:opacity-50";
    const primary = "inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 text-xs font-bold text-background transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50";
    if (step === "source") return <><button type="button" onClick={close} className={secondary}>Cancel</button><button type="button" onClick={read} disabled={!file} className={primary}><Upload className="h-4 w-4" /> Upload &amp; preview</button></>;
    if (step === "preview") return <><button type="button" onClick={() => setStep("source")} className={secondary}><ArrowLeft className="mr-1 inline h-3.5 w-3.5" />Choose another file</button><button type="button" onClick={() => setStep("confirm")} disabled={!importable} className={primary}>Import {importable} row{importable === 1 ? "" : "s"}</button></>;
    if (step === "confirm") return <><button type="button" onClick={() => setStep("preview")} className={secondary}>Back to preview</button><button type="button" data-autofocus onClick={runImport} className={primary}><Check className="h-4 w-4" /> Confirm import</button></>;
    if (step === "done") return <button type="button" onClick={close} className={primary}>Done</button>;
    return null;
  })();

  const titles: Record<Step, string> = { source: "Import Spreadsheet", reading: "Reading spreadsheet…", preview: "Review import", confirm: "Confirm import", importing: "Importing…", done: "Import complete" };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-lg border border-brand-400/50 px-4 py-2.5 text-xs font-semibold text-brand-300 hover:border-brand-400 hover:text-white"><FileSpreadsheet className="h-4 w-4" /> Import Spreadsheet</button>
      <Dialog open={open} onClose={close} size="xl" dismissible={step !== "reading" && step !== "importing"} title={titles[step]}
        description={step === "source" ? "Update Knowledge Base articles from your master spreadsheet. Rows are matched to existing articles by their permanent KB ID." : step === "preview" ? `${file?.name} · ${rows.length} rows · ${demoSheetColumns.length} columns detected` : undefined}
        footer={footer}>
        <p className="mb-4 flex items-start gap-2 rounded-lg border border-amber-400/30 bg-amber-400/[0.06] px-3 py-2 text-[11px] leading-5 text-amber-100/85"><AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />Demo import: your file isn&apos;t read in Phase 1 — the preview always uses sample rows, and nothing is sent to Google Sheets or any other service.</p>

        {step === "source" && (
          <div className="space-y-3">
            <div role="button" tabIndex={0} onClick={() => input.current?.click()} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); input.current?.click(); } }}
              onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(event) => { event.preventDefault(); setDragging(false); choose(event.dataTransfer.files[0]); }}
              className={`flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition ${dragging ? "border-brand-400 bg-brand-400/[0.06]" : "border-border-subtle hover:border-white/30"}`}>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-400/10 text-brand-400"><Upload className="h-6 w-6" /></span>
              <p className="mt-3 text-sm font-semibold text-white">Drop your spreadsheet here, or <span className="text-brand-300 underline">choose a file</span></p>
              <p className="mt-1 text-xs text-white/50">.xlsx, .xls or .csv · one article per row · first row holds the column names</p>
              <input ref={input} type="file" accept={ACCEPTED.join(",")} className="sr-only" aria-label="Choose spreadsheet file" onChange={(event) => { choose(event.target.files?.[0]); event.target.value = ""; }} />
            </div>
            {fileError && <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">{fileError}</p>}
            {file ? (
              <div className="flex items-center gap-3 rounded-xl border border-brand-400/40 bg-brand-400/[0.05] p-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-500/15 text-emerald-300"><FileSpreadsheet className="h-5 w-5" /></span>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-white">{file.name}</p><p className="text-[11px] text-white/50">{sizeLabel(file.size)}{file.demo ? " · demo spreadsheet" : " · ready to preview"}</p></div>
                <button type="button" onClick={() => setFile(null)} aria-label="Remove file" className="grid h-8 w-8 place-items-center rounded-lg text-white/50 hover:bg-white/5 hover:text-white"><X className="h-4 w-4" /></button>
              </div>
            ) : (
              <button type="button" onClick={() => { setFileError(""); setFile({ name: DEMO_SHEET_NAME, size: 48 * 1024, demo: true }); }} className="flex w-full items-center justify-center gap-2 rounded-xl border border-border-subtle px-4 py-3 text-xs font-semibold text-white/80 hover:border-brand-400 hover:text-white"><FileSpreadsheet className="h-4 w-4 text-brand-400" /> Use the demo spreadsheet ({DEMO_SHEET_NAME})</button>
            )}
            <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-background/60 p-3 opacity-70">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/5 text-white/50"><Lock className="h-4 w-4" /></span>
              <div><p className="text-sm font-semibold text-white/80">Sync from Google Sheets</p><p className="text-[11px] text-white/50">Live sync with a shared sheet arrives in a later phase.</p></div>
              <span className="ml-auto rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white/50">Coming soon</span>
            </div>
            <p className="text-[11px] leading-5 text-white/45">Expected columns: {demoSheetColumns.join(" · ")}</p>
          </div>
        )}

        {step === "reading" && (
          <div className="py-4" aria-live="polite">
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-brand-400 transition-all duration-500" style={{ width: `${((progress + 1) / readingSteps.length) * 100}%` }} /></div>
            <ul className="mt-5 space-y-3">
              {readingSteps.map((label, index) => (
                <li key={label} className={`flex items-center gap-3 text-sm ${index <= progress ? "text-white" : "text-white/40"}`}>
                  {index < progress ? <CheckCircle2 className="h-4 w-4 text-brand-400" /> : index === progress ? <Loader2 className="h-4 w-4 animate-spin text-brand-400" /> : <span className="h-4 w-4 rounded-full border border-white/20" />}
                  {label}{index === 2 && index <= progress ? ` (${articles.length} articles in the Knowledge Base)` : ""}
                </li>
              ))}
            </ul>
          </div>
        )}

        {step === "preview" && (
          <div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {[["Rows", rows.length, "text-white"], ["New", count("new"), "text-brand-300"], ["Updates", count("update"), "text-sky-200"], ["Unchanged", count("unchanged"), "text-white/60"], ["Errors", count("error"), "text-red-200"]].map(([label, value, tone]) => (
                <div key={label as string} className="rounded-xl border border-border-subtle bg-background p-3"><p className="text-[10px] font-bold uppercase tracking-wider text-white/45">{label}</p><p className={`mt-1 text-xl font-bold ${tone}`}>{value}</p></div>
              ))}
            </div>
            <div className="mt-4 overflow-x-auto rounded-xl border border-border-subtle">
              <table className="w-full min-w-[640px] text-left text-xs">
                <thead className="bg-background/60 text-[10px] uppercase tracking-wider text-white/45"><tr><th className="px-3 py-2.5">Row</th><th className="px-3 py-2.5">KB ID</th><th className="px-3 py-2.5">Title</th><th className="px-3 py-2.5">Region · Type</th><th className="px-3 py-2.5">Result</th></tr></thead>
                <tbody className="divide-y divide-border-subtle">
                  {rows.map((row) => (
                    <tr key={row.row} className="align-top">
                      <td className="px-3 py-2.5 text-white/45">{row.row}</td>
                      <td className="whitespace-nowrap px-3 py-2.5 font-semibold text-brand-300">{row.kbId}</td>
                      <td className="px-3 py-2.5"><p className="font-semibold text-white">{row.title}</p>{row.changes.map((change) => <p key={change.field} className="mt-0.5 text-[11px] text-sky-200/80">{change.field}: <span className="text-white/45 line-through">{change.from}</span> → {change.to}</p>)}{row.error && <p className="mt-0.5 text-[11px] text-red-200">{row.error}</p>}</td>
                      <td className="px-3 py-2.5 text-white/65">{row.region}<br /><span className="text-white/45">{row.knowledgeType}</span></td>
                      <td className="px-3 py-2.5"><span className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${statusStyle[row.status].className}`}>{statusStyle[row.status].label}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <label className="mt-4 flex items-center gap-2.5 text-xs text-white/80"><input type="checkbox" checked={asDrafts} onChange={(event) => setAsDrafts(event.target.checked)} className="h-4 w-4 accent-[#2eb5a1]" /> Add new articles as drafts so they can be reviewed before students see them</label>
            {count("error") > 0 && <p className="mt-2 text-[11px] text-white/50">Rows with errors are skipped. Fix them in the spreadsheet and import again.</p>}
            {!importable && <p className="mt-2 text-[11px] text-brand-300">Everything in this sheet is already up to date.</p>}
          </div>
        )}

        {step === "confirm" && (
          <div className="space-y-3">
            <p className="text-sm text-white/80">This will change the Knowledge Base:</p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-brand-400" /> <b className="text-white">{count("new")}</b> new article{count("new") === 1 ? "" : "s"} added {asDrafts ? "as drafts" : "and published"}</li>
              <li className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-sky-300" /> <b className="text-white">{count("update")}</b> existing article{count("update") === 1 ? "" : "s"} updated</li>
              <li className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-red-300" /> <b className="text-white">{count("error")}</b> row{count("error") === 1 ? "" : "s"} skipped because of errors</li>
              <li className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-white/30" /> <b className="text-white">{count("unchanged")}</b> unchanged</li>
            </ul>
            <p className="text-[11px] text-white/50">Changes are saved in this browser. Use “Restore defaults” to undo them.</p>
          </div>
        )}

        {step === "importing" && <p className="flex items-center gap-3 py-6 text-sm text-white/80" aria-live="polite"><Loader2 className="h-5 w-5 animate-spin text-brand-400" /> Importing {importable} rows into the Knowledge Base…</p>}

        {step === "done" && summary && (
          <div className="py-2 text-center" aria-live="polite">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-400/15 text-brand-400"><CheckCircle2 className="h-7 w-7" /></span>
            <p className="mt-3 text-base font-bold text-white">Knowledge Base updated</p>
            <p className="mt-1 text-xs text-white/60">{summary.added.length} added{asDrafts && summary.added.length ? " as drafts" : ""} · {summary.updated} updated · {summary.skipped} skipped</p>
            {summary.added.length > 0 && <ul className="mx-auto mt-4 max-w-sm space-y-1.5 text-left">{summary.added.map((title) => <li key={title} className="flex items-center gap-2 rounded-lg border border-border-subtle bg-background px-3 py-2 text-xs"><Check className="h-3.5 w-3.5 text-brand-400" /> {title}{asDrafts && <span className="ml-auto text-[10px] text-white/45">Draft</span>}</li>)}</ul>}
          </div>
        )}
      </Dialog>
    </>
  );
}
