"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { designationMeta, type Designation } from "@/lib/faculty";
import { useFaculty, type Faculty } from "@/lib/store/users";
import { DesignationBadge, MemberAvatar } from "@/app/components/ui/Attribution";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

interface MemberSelectProps {
  value: string;
  onChange: (id: string) => void;
  label: string;
  /** Members holding this designation are listed first. */
  preferred?: Designation;
  placeholder?: string;
}

const searchText = (member: Faculty) => `${member.name} ${member.credentials ?? ""} ${member.email ?? ""} ${designationMeta(member.designation)?.label ?? ""}`.toLowerCase();

/** Searchable faculty dropdown (GET /admin/faculty) showing each member's name, post-nominals and designation. */
export function MemberSelect({ value, onChange, label, preferred, placeholder = "Select a member…" }: MemberSelectProps) {
  const faculty = useFaculty();
  const users = useMemo(() => faculty.data ?? [], [faculty.data]);
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);

  const selected = users.find((user) => user.id === value);
  const options = useMemo(() => {
    const term = query.trim().toLowerCase();
    return users
      .filter((member) => member.active || member.id === value)
      .filter((member) => !term || searchText(member).includes(term))
      .sort((a, b) => Number(b.designation === preferred) - Number(a.designation === preferred) || a.name.localeCompare(b.name));
  }, [preferred, query, users, value]);

  useEffect(() => {
    if (!open) return;
    search.current?.focus();
    const close = (event: MouseEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  const choose = (id: string) => {
    onChange(id);
    setOpen(false);
    setQuery("");
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") { event.preventDefault(); setOpen(false); }
    if (event.key === "ArrowDown") { event.preventDefault(); setCursor((index) => Math.min(index + 1, options.length - 1)); }
    if (event.key === "ArrowUp") { event.preventDefault(); setCursor((index) => Math.max(index - 1, 0)); }
    if (event.key === "Enter" && options[cursor]) { event.preventDefault(); choose(options[cursor].id); }
  };

  return (
    <div ref={root} className="relative">
      <button type="button" onClick={() => { setOpen((current) => !current); setCursor(0); }} aria-haspopup="listbox" aria-expanded={open} aria-label={`${label}: ${selected ? selected.name : "none selected"}`}
        className={`flex w-full items-center gap-3 rounded-lg border bg-background px-3 py-2 text-left text-sm transition ${open ? "border-brand-400" : "border-border-subtle hover:border-white/30"}`}>
        {selected ? (
          <>
            <MemberAvatar member={selected} size="sm" />
            <span className="min-w-0 flex-1"><span className="block truncate font-semibold text-white">{selected.name}</span><span className="block truncate text-[11px] text-white/55">{selected.credentials || selected.email || ""}</span></span>
            <DesignationBadge member={selected} className="hidden sm:inline-flex" />
          </>
        ) : <span className="flex-1 py-1.5 text-white/45">{placeholder}</span>}
        <ChevronDown className={`h-4 w-4 shrink-0 text-white/50 transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-border-subtle bg-[#142536] shadow-2xl" onKeyDown={onKeyDown}>
          <label className="flex items-center gap-2 border-b border-border-subtle px-3">
            <Search className="h-4 w-4 shrink-0 text-white/40" />
            <input ref={search} value={query} onChange={(event) => { setQuery(event.target.value); setCursor(0); }} placeholder="Search name, post-nominals or designation…" aria-label={`Search ${label.toLowerCase()}`} aria-controls={listId} className="h-11 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40" />
          </label>
          <ul id={listId} role="listbox" aria-label={label} className="max-h-72 overflow-y-auto p-1.5">
            {faculty.loading ? <li className="px-3 py-4 text-center"><BrandLoader variant="inline" label="Loading faculty" /></li> : faculty.error && !faculty.data ? <li className="px-3 py-4 text-center text-xs text-red-200">Faculty couldn&apos;t be loaded.</li> : options.length === 0 && <li className="px-3 py-4 text-center text-xs text-white/50">{query ? <>No faculty match “{query}”.</> : "No active faculty yet — add them in User Management."}</li>}
            {options.map((member, index) => (
              <li key={member.id} role="option" aria-selected={member.id === value}>
                <button type="button" onClick={() => choose(member.id)} onMouseEnter={() => setCursor(index)}
                  className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition ${index === cursor ? "bg-white/[0.07]" : ""}`}>
                  <MemberAvatar member={member} size="sm" />
                  <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-white">{member.name}</span><span className="block truncate text-[11px] text-white/55">{member.credentials || member.email || ""}</span></span>
                  <DesignationBadge member={member} />
                  {member.id === value && <Check className="h-4 w-4 shrink-0 text-brand-400" />}
                </button>
              </li>
            ))}
          </ul>
          {value && (
            <button type="button" onClick={() => choose("")} className="flex w-full items-center justify-center gap-1.5 border-t border-border-subtle px-3 py-2.5 text-xs font-semibold text-white/60 hover:bg-white/5 hover:text-white"><X className="h-3.5 w-3.5" /> Clear selection</button>
          )}
        </div>
      )}
    </div>
  );
}
