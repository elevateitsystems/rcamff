"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Contrast, Info, Maximize2, Minus, Plus, RotateCcw, X } from "lucide-react";
import type { StudentCase as CaseItem } from "@/lib/api/types";
import { XrayImage } from "./XrayImage";

interface XrayViewerProps {
  caseItem: CaseItem;
  /** Accent colour for the active view and controls (CSS colour or variable). */
  accent?: string;
  stageClassName?: string;
  priority?: boolean;
}

const MIN_ZOOM = 100;
const MAX_ZOOM = 250;

/**
 * One large primary image with view-switching controls for series cases (rather than several
 * equally small viewers), plus zoom, invert and a full-screen view.
 */
export function XrayViewer({ caseItem, accent = "#2eb5a1", stageClassName = "h-[300px] sm:h-[380px] lg:h-[440px]", priority }: XrayViewerProps) {
  const views = caseItem.views;
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [inverted, setInverted] = useState(false);
  const [enlarged, setEnlarged] = useState(false);
  const view = views[active] ?? views[0];
  const series = views.length > 1;
  const go = (step: number) => setActive((current) => (current + step + views.length) % views.length);

  useEffect(() => {
    if (!enlarged) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setEnlarged(false);
      if (event.key === "ArrowLeft" && views.length > 1) setActive((current) => (current - 1 + views.length) % views.length);
      if (event.key === "ArrowRight" && views.length > 1) setActive((current) => (current + 1) % views.length);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [enlarged, views.length]);

  const label = `${caseItem.region} · ${view?.label ?? "X-ray"}`;
  const imageStyle = { transform: `scale(${zoom / 100})`, filter: inverted ? "invert(1)" : undefined, transition: "transform .15s ease" };
  const toolClass = "inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/12 bg-black/30 px-3 text-xs font-semibold text-white/85 transition hover:text-white disabled:opacity-40";

  return (
    <div style={{ ["--viewer-accent" as string]: accent }}>
      <div className={`relative overflow-hidden rounded-lg border border-white/10 bg-black ${stageClassName}`}>
        <XrayImage src={view?.image} alt={`${caseItem.code}, ${view?.label ?? "radiograph"}`} label={label} sizes="(max-width: 1024px) 100vw, 720px" priority={priority} style={imageStyle} />
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold text-white">{view?.label}{series && ` · ${active + 1} of ${views.length}`}</span>
        <button type="button" onClick={() => setEnlarged(true)} aria-label="Open full-screen viewer" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-lg bg-black/60 text-white/85 transition hover:text-white"><Maximize2 className="h-4 w-4" /></button>
        {series && <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous view" className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border bg-black/60 text-white transition hover:brightness-125" style={{ borderColor: "var(--viewer-accent)" }}><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next view" className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border bg-black/60 text-white transition hover:brightness-125" style={{ borderColor: "var(--viewer-accent)" }}><ChevronRight className="h-5 w-5" /></button>
        </>}
      </div>

      {series && (
        <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Image views">
          {views.map((item, index) => {
            const selected = index === active;
            return (
              <button key={item.label} type="button" role="tab" aria-selected={selected} onClick={() => setActive(index)} className="inline-flex h-9 items-center rounded-lg border px-3.5 text-xs font-semibold transition" style={selected ? { borderColor: "var(--viewer-accent)", background: "var(--viewer-accent)", color: "#10161f" } : { borderColor: "rgba(255,255,255,.14)", color: "rgba(255,255,255,.8)" }}>
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center rounded-lg border border-white/12 bg-black/30">
          <button type="button" aria-label="Zoom out" disabled={zoom <= MIN_ZOOM} onClick={() => setZoom((value) => Math.max(MIN_ZOOM, value - 25))} className="grid h-9 w-9 place-items-center text-white/85 disabled:opacity-40"><Minus className="h-4 w-4" /></button>
          <span className="w-12 text-center text-[11px] font-semibold text-white/70">{zoom}%</span>
          <button type="button" aria-label="Zoom in" disabled={zoom >= MAX_ZOOM} onClick={() => setZoom((value) => Math.min(MAX_ZOOM, value + 25))} className="grid h-9 w-9 place-items-center text-white/85 disabled:opacity-40"><Plus className="h-4 w-4" /></button>
        </span>
        <button type="button" onClick={() => setInverted((value) => !value)} aria-pressed={inverted} className={toolClass} style={inverted ? { borderColor: "var(--viewer-accent)", color: "var(--viewer-accent)" } : undefined}><Contrast className="h-4 w-4" /> Invert</button>
        <button type="button" onClick={() => { setZoom(MIN_ZOOM); setInverted(false); }} className={toolClass}><RotateCcw className="h-4 w-4" /> Reset</button>
      </div>
      <p className="mt-2 flex items-start gap-2 text-[11px] leading-4 text-white/50"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />{view?.image ? "Illustrative demo image of this examination type — it may not show this case's findings. Final case images are pending from the client." : "Demo placeholder — the client-supplied radiograph for this view will appear here."}</p>

      {enlarged && (
        <div role="dialog" aria-modal="true" aria-label={`${caseItem.code} full-screen viewer`} className="fixed inset-0 z-[85] flex flex-col bg-black/95 p-3 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) setEnlarged(false); }}>
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 pb-3 text-white">
            <p className="text-sm font-bold">{caseItem.code} · {view?.label}{series && ` (${active + 1} of ${views.length})`}</p>
            <button type="button" onClick={() => setEnlarged(false)} aria-label="Close full-screen viewer" className="grid h-9 w-9 place-items-center rounded-lg border border-white/20 text-white/80 hover:text-white"><X className="h-4 w-4" /></button>
          </div>
          <div className="relative mx-auto w-full max-w-6xl flex-1 overflow-hidden rounded-lg border border-white/10">
            <XrayImage src={view?.image} alt={`${caseItem.code}, ${view?.label ?? "radiograph"}`} label={label} sizes="100vw" style={imageStyle} />
            {series && <>
              <button type="button" onClick={() => go(-1)} aria-label="Previous view" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/60 text-white"><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" onClick={() => go(1)} aria-label="Next view" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/60 text-white"><ChevronRight className="h-5 w-5" /></button>
            </>}
          </div>
          {series && <div className="mx-auto mt-3 flex flex-wrap justify-center gap-2">{views.map((item, index) => <button key={item.label} type="button" onClick={() => setActive(index)} aria-pressed={index === active} className="h-9 rounded-lg border px-3.5 text-xs font-semibold" style={index === active ? { borderColor: "var(--viewer-accent)", background: "var(--viewer-accent)", color: "#10161f" } : { borderColor: "rgba(255,255,255,.2)", color: "#fff" }}>{item.label}</button>)}</div>}
        </div>
      )}
    </div>
  );
}
