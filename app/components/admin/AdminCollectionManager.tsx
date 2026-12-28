"use client";

import Link from "next/link";
import { useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Eye, ImagePlus, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { errorMessage } from "@/lib/api/errors";
import { invalidate, setQueryData } from "@/lib/api/query";
import { adminApi, type AdminCollection } from "@/lib/api/services";
import type { UploadPurpose } from "@/lib/api/types";
import { useAdminCollection } from "@/lib/store/content";
import { XrayImage } from "@/app/components/ui/XrayImage";
import type { Designation } from "@/lib/faculty";
import { MemberSelect } from "./MemberSelect";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

type Item = Record<string, unknown> & { status?: "published" | "draft" };

export type FieldType = "text" | "textarea" | "select" | "list" | "number" | "rows" | "views" | "image" | "member" | "pdf";

export interface FieldConfig {
  /** Dotted paths reach nested values, e.g. "patient.clinicalHistory". */
  key: string;
  label: string;
  /** For a label that depends on other values in the form (keyed by field key); wins over `label`. */
  labelFor?: (form: Record<string, string>) => string;
  type: FieldType;
  options?: string[];
  required?: boolean;
  help?: string;
  wide?: boolean;
  /** For "rows": the column names of each pipe-separated line. */
  columns?: string[];
  /** Cannot be changed once the item exists (e.g. a permanent ID). */
  lockAfterCreate?: boolean;
  /** Must be different from every other item's value. */
  unique?: boolean;
  /** For "image" / "views": what the upload is for (decides validation and storage on the backend). */
  upload?: UploadPurpose;
  /** For "member": members with this designation are suggested first. */
  designation?: Designation;
}

export interface Column {
  header: string;
  cell: (item: Item) => ReactNode;
}

/** A dropdown that narrows the list by one attribute of each item (e.g. category). */
export interface ListFilter {
  label: string;
  /** Leave out to list every value found in the items. */
  options?: string[];
  value: (item: Item) => string;
}

const PAGE_SIZE = 12;

interface AdminCollectionManagerProps {
  collection: AdminCollection;
  title: string;
  description: string;
  itemLabel: string;
  fields: FieldConfig[];
  columns: Column[];
  createItem: () => Item;
  /** Derives the id/slug for a new item from its title field. */
  idField: "id" | "slug";
  /** Kept for call-site readability; the backend now generates ids/slugs from the title. */
  titleField?: string;
  previewHref?: (item: Item) => string;
  /** Extra dropdown filters shown beside the search box. */
  filters?: ListFilter[];
  /** Extra per-row buttons shown before Edit (e.g. open a file). */
  rowActions?: (item: Item) => ReactNode;
  searchText: (item: Item) => string;
  /** Adjusts an item just before it is saved (e.g. derive one field from another). */
  transform?: (item: Item) => Item;
  /** Extra buttons shown beside "Restore defaults" (e.g. an import). */
  headerActions?: ReactNode;
  /** Shown under the page description (e.g. the last import). */
  headerNote?: ReactNode;
  /** Cross-field check run before saving; return an error message to block the save. */
  validate?: (item: Item) => string | null;
}

function getPath(item: Item, path: string): unknown {
  return path.split(".").reduce<unknown>((value, key) => (value && typeof value === "object" ? (value as Record<string, unknown>)[key] : undefined), item);
}

function setPath(item: Item, path: string, value: unknown): Item {
  const [head, ...rest] = path.split(".");
  if (!rest.length) return { ...item, [head]: value };
  return { ...item, [head]: setPath(((item[head] as Item) ?? {}) as Item, rest.join("."), value) };
}

function toText(field: FieldConfig, value: unknown): string {
  if (field.type === "views") return JSON.stringify(Array.isArray(value) ? value : []);
  if (field.type === "list") return Array.isArray(value) ? value.join("\n") : "";
  if (field.type === "rows") {
    if (!Array.isArray(value)) return "";
    const columns = field.columns ?? [];
    return value.map((row) => columns.map((column) => {
      const cell = (row as Record<string, unknown>)[column];
      return Array.isArray(cell) ? cell.join("; ") : String(cell ?? "");
    }).join(" | ")).join("\n");
  }
  return value === undefined || value === null ? "" : String(value);
}

function fromText(field: FieldConfig, text: string, previous: unknown): unknown {
  if (field.type === "views") {
    try { return JSON.parse(text); } catch { return previous; }
  }
  if (field.type === "list") return text.split("\n").map((line) => line.trim()).filter(Boolean);
  if (field.type === "number") return Number(text) || 0;
  if (field.type === "rows") {
    const columns = field.columns ?? [];
    const sample = Array.isArray(previous) && previous[0] ? (previous[0] as Record<string, unknown>) : {};
    return text.split("\n").map((line) => line.trim()).filter(Boolean).map((line) => {
      const cells = line.split("|").map((cell) => cell.trim());
      return Object.fromEntries(columns.map((column, index) => {
        const raw = cells[index] ?? "";
        if (Array.isArray(sample[column]) || column === "keyPoints" || column === "points") return [column, raw.split(";").map((part) => part.trim()).filter(Boolean)];
        if (typeof sample[column] === "number" || column === "maxPoints") return [column, Number(raw) || 0];
        return [column, raw];
      }));
    });
  }
  return text;
}

function Field({ as: Tag, children }: { as: "div" | "label"; children: ReactNode }) {
  return <Tag className="block">{children}</Tag>;
}

export function slugify(value: string) {
  return value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || `item-${Date.now().toString(36)}`;
}

const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;

/** Uploads an image to the backend's file storage and returns its public URL. */
async function uploadImage(file: File, purpose: UploadPurpose) {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file (JPG, PNG or WebP).");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("That image is larger than 20 MB. Please choose a smaller file.");
  try {
    return (await adminApi.upload(file, purpose)).url;
  } catch (error) {
    throw new Error(errorMessage(error, "That image couldn't be uploaded. Please try again."));
  }
}

/** Edits a single image: shows the current picture and lets the admin upload a replacement. */
function ImageField({ value, label, purpose, onChange, onError }: { value: string; label: string; purpose: UploadPurpose; onChange: (next: string) => void; onError: (message: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const upload = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    try {
      onChange(await uploadImage(file, purpose));
      onError("");
    } catch (reason) {
      onError(reason instanceof Error ? reason.message : "That image couldn't be added.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };
  return (
    <div className="flex gap-3 rounded-lg border border-border-subtle bg-background p-3" role="group" aria-label={label}>
      <div className="relative h-24 w-36 shrink-0 overflow-hidden rounded-md bg-black"><XrayImage src={value || undefined} alt={label} label="No image" sizes="144px" fit="cover" compact /></div>
      <div className="min-w-0 flex-1 space-y-2">
        <p className="text-[11px] text-white/55">{value ? (/^https?:/.test(value) ? "Image uploaded by an administrator." : "Current image (bundled with the site).") : "No image yet."}</p>
        <input ref={input} type="file" accept="image/*" className="sr-only" aria-label={`Upload ${label.toLowerCase()}`} onChange={(event) => upload(event.target.files?.[0])} />
        <button type="button" onClick={() => input.current?.click()} disabled={busy} className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle px-3 py-1.5 text-[11px] font-semibold text-white/85 hover:border-brand-400 disabled:opacity-60"><ImagePlus className="h-3.5 w-3.5" />{busy ? "Uploading…" : value ? "Replace image" : "Upload image"}</button>
      </div>
    </div>
  );
}

/** A PDF path or URL, with an upload button that stores the file on the backend (e.g. toolkit checklists). */
function PdfField({ value, label, onChange, onError }: { value: string; label: string; onChange: (next: string) => void; onError: (message: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const upload = async (file: File | undefined) => {
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) return onError("Please choose a PDF file.");
    if (file.size > MAX_UPLOAD_BYTES) return onError("That PDF is larger than 20 MB.");
    setBusy(true);
    try {
      onChange((await adminApi.upload(file, "toolkit-pdf")).url);
      onError("");
    } catch (reason) {
      onError(errorMessage(reason, "The PDF couldn't be uploaded. Please try again."));
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };
  return (
    <div className="flex gap-2">
      <input value={value} onChange={(event) => onChange(event.target.value)} aria-label={label} className="w-full rounded-lg border border-border-subtle bg-background px-3 py-2.5 text-sm text-white outline-none focus:border-brand-400" />
      <input ref={input} type="file" accept="application/pdf,.pdf" className="sr-only" aria-label={`Upload ${label.toLowerCase()}`} onChange={(event) => upload(event.target.files?.[0])} />
      <button type="button" onClick={() => input.current?.click()} disabled={busy} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-subtle px-3 text-[11px] font-semibold text-white/85 hover:border-brand-400 disabled:opacity-60">{busy ? "Uploading…" : "Upload PDF"}</button>
    </div>
  );
}

interface ViewValue { label: string; image?: string }

/** Edits a case's image views: rename, upload or replace a photo, remove the photo, add or remove views. */
function ViewsEditor({ value, onChange, onError }: { value: string; onChange: (next: string) => void; onError: (message: string) => void }) {
  const views: ViewValue[] = (() => { try { return JSON.parse(value) as ViewValue[]; } catch { return []; } })();
  const [busy, setBusy] = useState<number | null>(null);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const update = (next: ViewValue[]) => onChange(JSON.stringify(next));
  const change = (index: number, changes: Partial<ViewValue>) => update(views.map((view, i) => (i === index ? { ...view, ...changes } : view)));

  const upload = async (index: number, file: File | undefined) => {
    if (!file) return;
    setBusy(index);
    try {
      change(index, { image: await uploadImage(file, "case-view") });
      onError("");
    } catch (reason) {
      onError(reason instanceof Error ? reason.message : "That image couldn't be added.");
    } finally {
      setBusy(null);
      if (inputs.current[index]) inputs.current[index]!.value = "";
    }
  };

  return (
    <div className="space-y-3" role="group" aria-label="Case images">
      {views.length === 0 && <p className="rounded-lg border border-dashed border-border-subtle p-4 text-xs text-white/55">No views yet. Add at least one view for the case.</p>}
      {views.map((view, index) => (
        <div key={index} className="flex gap-3 rounded-lg border border-border-subtle bg-background p-3">
          <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-md bg-black"><XrayImage src={view.image} alt={`${view.label} photo`} label={view.label || "No image"} sizes="128px" fit="cover" compact /></div>
          <div className="min-w-0 flex-1 space-y-2">
            <input value={view.label} onChange={(event) => change(index, { label: event.target.value })} placeholder="View name, e.g. AP" aria-label={`View ${index + 1} name`} className="w-full rounded-md border border-border-subtle bg-surface px-3 py-2 text-sm text-white outline-none focus:border-brand-400" />
            <div className="flex flex-wrap gap-2">
              <input ref={(node) => { inputs.current[index] = node; }} type="file" accept="image/*" className="sr-only" aria-label={`Upload photo for view ${index + 1}`} onChange={(event) => upload(index, event.target.files?.[0])} />
              <button type="button" onClick={() => inputs.current[index]?.click()} disabled={busy === index} className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle px-3 py-1.5 text-[11px] font-semibold text-white/85 hover:border-brand-400 disabled:opacity-60"><ImagePlus className="h-3.5 w-3.5" />{busy === index ? "Uploading…" : view.image ? "Replace photo" : "Upload photo"}</button>
              {view.image && <button type="button" onClick={() => change(index, { image: undefined })} className="rounded-md px-3 py-1.5 text-[11px] font-semibold text-white/60 hover:text-white">Remove photo</button>}
              <button type="button" onClick={() => update(views.filter((_, i) => i !== index))} disabled={views.length < 2} className="ml-auto inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-[11px] font-semibold text-red-300/90 hover:bg-red-500/10 disabled:opacity-40" title={views.length < 2 ? "A case needs at least one view" : "Remove this view"}><Trash2 className="h-3.5 w-3.5" /> Remove view</button>
            </div>
          </div>
        </div>
      ))}
      <button type="button" onClick={() => update([...views, { label: `View ${views.length + 1}` }])} className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-border-subtle px-3 py-2 text-xs font-semibold text-brand-300 hover:border-brand-400"><Plus className="h-3.5 w-3.5" /> Add view</button>
      <p className="text-[11px] text-white/45">Photos are uploaded to the media store when you choose a file. A case with more than one view is shown as an image series.</p>
    </div>
  );
}

export function AdminCollectionManager(props: AdminCollectionManagerProps) {
  const { collection, title, description, itemLabel, fields, columns, createItem, idField, previewHref, filters = [], rowActions, searchText, transform, validate, headerActions, headerNote } = props;
  const collectionQuery = useAdminCollection(collection);
  const items = useMemo(() => (collectionQuery.data ?? []) as unknown as Item[], [collectionQuery.data]);
  const hydrated = !collectionQuery.loading;
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [filterValues, setFilterValues] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<{ item: Item; isNew: boolean } | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const visible = useMemo(() => items.filter((item) => {
    const status = item.status === "draft" ? "draft" : "published";
    if (statusFilter !== "all" && status !== statusFilter) return false;
    if (filters.some((filter, index) => filterValues[index] && filter.value(item) !== filterValues[index])) return false;
    return !query.trim() || searchText(item).toLowerCase().includes(query.trim().toLowerCase());
  }), [items, query, searchText, statusFilter, filters, filterValues]);
  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageItems = visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const publishedCount = items.filter((item) => item.status !== "draft").length;

  const listKey = `admin/${collection}`;
  // Keep the admin list current and let student/public pages pick up the change.
  const changed = (next: Item[], message: string) => {
    setQueryData<Item[]>(listKey, next);
    invalidate(`content/${collection}`);
    if (collection === "cases") invalidate((key) => key.startsWith("content/case"));
    invalidate("admin/dashboard");
    setNotice(message);
  };
  /** Fields the backend manages itself are not sent back. */
  const payload = (item: Item) => {
    const copy: Item = { ...item };
    delete copy.createdAt;
    delete copy.updatedAt;
    delete copy.locked;
    delete copy.contributor;
    delete copy.reviewer;
    return copy;
  };

  const itemKey = (item: Item) => String(item[idField] ?? "");

  const openEditor = (item: Item, isNew: boolean) => {
    setEditing({ item, isNew });
    setForm(Object.fromEntries(fields.map((field) => [field.key, toText(field, getPath(item, field.key))])));
    setError("");
  };

  const saveItem = async (status: "published" | "draft") => {
    if (!editing || busy) return;
    const missing = fields.find((field) => field.required && !form[field.key]?.trim());
    if (missing) {
      setError(`${missing.labelFor?.(form) ?? missing.label} is required.`);
      return;
    }
    const currentId = itemKey(editing.item);
    const duplicate = fields.find((field) => field.unique && items.some((other) => (editing.isNew || itemKey(other) !== currentId) && String(getPath(other, field.key) ?? "").trim().toLowerCase() === (form[field.key] ?? "").trim().toLowerCase()));
    if (duplicate) {
      setError(`${duplicate.label} must be unique — another item already uses it.`);
      return;
    }
    let next: Item = { ...editing.item, status };
    for (const field of fields) next = setPath(next, field.key, fromText(field, form[field.key] ?? "", getPath(editing.item, field.key)));
    const invalid = validate?.(next);
    if (invalid) {
      setError(invalid);
      return;
    }
    if (transform) next = transform(next);
    setBusy(true);
    setError("");
    try {
      if (editing.isNew) {
        // The backend generates the id / slug from the title.
        const body = payload(next);
        delete body[idField];
        const created = await adminApi.create<Item>(collection, body);
        changed([created, ...items], `${itemLabel} created${status === "draft" ? " as a draft" : " and published"}.`);
      } else {
        const saved = await adminApi.replace<Item>(collection, currentId, payload(next));
        changed(items.map((item) => (itemKey(item) === currentId ? saved : item)), `${itemLabel} saved.`);
      }
      setEditing(null);
    } catch (reason) {
      setError(errorMessage(reason, `The ${itemLabel.toLowerCase()} couldn't be saved. Please try again.`));
    } finally {
      setBusy(false);
    }
  };

  const toggleStatus = async (item: Item) => {
    const id = itemKey(item);
    const status = item.status === "draft" ? "published" : "draft";
    try {
      const saved = await adminApi.setStatus<Item>(collection, id, status);
      changed(items.map((entry) => (itemKey(entry) === id ? saved : entry)), status === "published" ? `${itemLabel} published.` : `${itemLabel} moved to drafts and hidden from students.`);
    } catch (reason) {
      setNotice("");
      setError(errorMessage(reason, "The status couldn't be changed. Please try again."));
    }
  };

  const removeItem = async (item: Item) => {
    if (!window.confirm(`Delete this ${itemLabel.toLowerCase()}? Students will no longer see it.`)) return;
    const id = itemKey(item);
    try {
      await adminApi.remove(collection, id);
      changed(items.filter((entry) => itemKey(entry) !== id), `${itemLabel} deleted.`);
    } catch (reason) {
      setNotice("");
      setError(errorMessage(reason, `The ${itemLabel.toLowerCase()} couldn't be deleted.`));
    }
  };

  const fieldClass = "w-full rounded-lg border border-border-subtle bg-background px-3 py-2.5 text-sm text-white outline-none focus:border-brand-400";

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 text-white sm:px-6 lg:px-8">
      <Link href="/admin/dashboard" className="inline-flex items-center gap-2 text-xs font-semibold text-brand-400"><ArrowLeft className="h-4 w-4" /> Admin Dashboard</Link>
      <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Admin · Content management</p>
          <h1 className="mt-2 text-3xl font-bold">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/60">{description}</p>
          {headerNote}
        </div>
        <div className="flex flex-wrap gap-2">
          {headerActions}
          <button type="button" onClick={() => openEditor(createItem(), true)} className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-xs font-bold text-background hover:brightness-110"><Plus className="h-4 w-4" /> Add {itemLabel}</button>
        </div>
      </div>

      {error && !editing && <p role="alert" className="mt-5 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200">{error}</p>}
      {!!collectionQuery.error && !collectionQuery.data && <p role="alert" className="mt-5 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200">{errorMessage(collectionQuery.error, `We couldn't load ${title.toLowerCase()}.`)} <button type="button" onClick={() => collectionQuery.refetch()} className="font-semibold underline">Try again</button></p>}
      {notice && <p role="status" className="mt-5 rounded-lg border border-brand-400/30 bg-brand-400/10 px-4 py-2.5 text-xs text-brand-300">{notice}</p>}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder={`Search ${title.toLowerCase()}…`} aria-label="Search" className={`${fieldClass} pl-9`} /></label>
        <select value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value as typeof statusFilter); setPage(1); }} aria-label="Filter by status" className={`${fieldClass} sm:w-48`}><option value="all">All statuses</option><option value="published">Published</option><option value="draft">Drafts</option></select>
        {filters.map((filter, index) => (
          <select key={filter.label} value={filterValues[index] ?? ""} onChange={(event) => { setFilterValues((current) => { const next = [...current]; next[index] = event.target.value; return next; }); setPage(1); }} aria-label={`Filter by ${filter.label.toLowerCase()}`} className={`${fieldClass} sm:w-48`}>
            <option value="">All {filter.label.toLowerCase()}</option>
            {(filter.options ?? [...new Set(items.map(filter.value).filter(Boolean))].sort()).map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        ))}
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-border-subtle bg-surface">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-border-subtle text-[10px] uppercase tracking-wider text-white/50"><tr>{columns.map((column) => <th key={column.header} className="px-4 py-3 font-semibold">{column.header}</th>)}<th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 text-right font-semibold">Actions</th></tr></thead>
          <tbody className="divide-y divide-border-subtle">
            {!hydrated ? <tr><td colSpan={columns.length + 2} className="px-4 py-6 text-center"><BrandLoader variant="inline" label="Loading" /></td></tr> : visible.length === 0 ? (
              <tr><td colSpan={columns.length + 2} className="px-4 py-8 text-center text-xs text-white/50">No {title.toLowerCase()} match.</td></tr>
            ) : pageItems.map((item) => (
              <tr key={itemKey(item)} className="align-top">
                {columns.map((column) => <td key={column.header} className="px-4 py-3">{column.cell(item)}</td>)}
                <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${item.status === "draft" ? "bg-white/10 text-white/60" : "bg-brand-400/15 text-brand-300"}`}>{item.status === "draft" ? "Draft" : "Published"}</span></td>
                <td className="px-4 py-3"><div className="flex justify-end gap-1">
                  {rowActions?.(item)}
                  {previewHref && item.status !== "draft" && <Link href={previewHref(item)} target="_blank" aria-label="Preview" title="Preview" className="grid h-8 w-8 place-items-center rounded-md text-white/60 hover:bg-white/5 hover:text-white"><Eye className="h-4 w-4" /></Link>}
                  <button type="button" onClick={() => openEditor(item, false)} aria-label="Edit" title="Edit" className="grid h-8 w-8 place-items-center rounded-md text-white/60 hover:bg-white/5 hover:text-white"><Pencil className="h-4 w-4" /></button>
                  <button type="button" onClick={() => toggleStatus(item)} className="rounded-md px-2 text-[11px] font-semibold text-brand-300 hover:bg-white/5">{item.status === "draft" ? "Publish" : "Unpublish"}</button>
                  <button type="button" onClick={() => removeItem(item)} aria-label="Delete" title="Delete" className="grid h-8 w-8 place-items-center rounded-md text-red-300/80 hover:bg-red-500/10 hover:text-red-300"><Trash2 className="h-4 w-4" /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <p className="text-[11px] text-white/45">{items.length} total · {publishedCount} published · {items.length - publishedCount} drafts · showing {visible.length}. Changes apply immediately to the student-facing pages.</p>
        {pageCount > 1 && (
          <nav aria-label="Pagination" className="flex items-center gap-2 text-xs text-white/70">
            <button type="button" onClick={() => setPage(currentPage - 1)} disabled={currentPage === 1} aria-label="Previous page" className="grid h-8 w-8 place-items-center rounded-md border border-border-subtle hover:border-brand-400 disabled:opacity-40"><ChevronLeft className="h-4 w-4" /></button>
            <span>Page {currentPage} of {pageCount}</span>
            <button type="button" onClick={() => setPage(currentPage + 1)} disabled={currentPage === pageCount} aria-label="Next page" className="grid h-8 w-8 place-items-center rounded-md border border-border-subtle hover:border-brand-400 disabled:opacity-40"><ChevronRight className="h-4 w-4" /></button>
          </nav>
        )}
      </div>

      {editing && (
        <div role="dialog" aria-modal="true" aria-label={`${editing.isNew ? "Add" : "Edit"} ${itemLabel}`} className="fixed inset-0 z-50 flex justify-end bg-black/60" onClick={() => setEditing(null)}>
          <div className="flex h-full w-full max-w-2xl flex-col border-l border-border-subtle bg-surface" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4"><h2 className="text-lg font-bold">{editing.isNew ? `Add ${itemLabel}` : `Edit ${itemLabel}`}</h2><button type="button" onClick={() => setEditing(null)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-md hover:bg-white/5"><X className="h-4 w-4" /></button></div>
            <form className="flex-1 space-y-4 overflow-y-auto px-6 py-5" onSubmit={(event) => { event.preventDefault(); saveItem("published"); }}>
              {error && <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">{error}</p>}
              {fields.map((field) => (
                <Field key={field.key} as={field.type === "views" || field.type === "image" || field.type === "member" || field.type === "pdf" ? "div" : "label"}>
                  <span className="mb-1.5 block text-xs font-semibold text-white/80">{field.labelFor?.(form) ?? field.label}{field.required && <span className="text-brand-400"> *</span>}</span>
                  {field.type === "image" ? (
                    <ImageField value={form[field.key] ?? ""} label={field.label} purpose={field.upload ?? "article-image"} onChange={(next) => setForm((current) => ({ ...current, [field.key]: next }))} onError={setError} />
                  ) : field.type === "member" ? (
                    <MemberSelect value={form[field.key] ?? ""} label={field.label} preferred={field.designation} onChange={(next) => { setForm((current) => ({ ...current, [field.key]: next })); setError(""); }} />
                  ) : field.type === "views" ? (
                    <ViewsEditor value={form[field.key] ?? "[]"} onChange={(next) => setForm((current) => ({ ...current, [field.key]: next }))} onError={setError} />
                  ) : field.type === "select" ? (
                    <select value={form[field.key] ?? ""} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} className={fieldClass}>{field.options?.map((option) => <option key={option} value={option}>{option}</option>)}</select>
                  ) : field.type === "pdf" ? (
                    <PdfField value={form[field.key] ?? ""} label={field.label} onChange={(next) => setForm((current) => ({ ...current, [field.key]: next }))} onError={setError} />
                  ) : field.type === "text" || field.type === "number" ? (
                    <input type={field.type === "number" ? "number" : "text"} disabled={!!field.lockAfterCreate && !editing.isNew} value={form[field.key] ?? ""} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} className={fieldClass} />
                  ) : (
                    <textarea rows={field.type === "rows" ? 6 : field.wide ? 5 : 3} value={form[field.key] ?? ""} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} className={`${fieldClass} font-[inherit] leading-6`} />
                  )}
                  {(field.help || field.type === "list" || field.type === "rows") && <span className="mt-1 block text-[11px] text-white/45">{field.help ?? (field.type === "list" ? "One item per line." : `One per line: ${field.columns?.join(" | ")}`)}</span>}
                </Field>
              ))}
            </form>
            <div className="flex justify-end gap-2 border-t border-border-subtle px-6 py-4">
              <button type="button" onClick={() => setEditing(null)} className="rounded-lg border border-border-subtle px-4 py-2.5 text-xs font-semibold">Cancel</button>
              <button type="button" onClick={() => saveItem("draft")} disabled={busy} className="rounded-lg border border-border-subtle px-4 py-2.5 text-xs font-semibold disabled:opacity-50">Save as draft</button>
              <button type="button" onClick={() => saveItem("published")} disabled={busy} className="rounded-lg bg-brand-500 px-4 py-2.5 text-xs font-bold text-background disabled:opacity-50">{busy ? "Saving…" : "Save & publish"}</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
