"use client";

import Image from "next/image";
import { useState } from "react";
import { FileText, Grid3X3, RotateCcw, Save, Send, ZoomIn, ZoomOut } from "lucide-react";

const suggestions = ["+ Focal opacity", "+ Air bronchograms", "+ Silhouette sign", "+ Right middle lobe consolidation", "+ Costophrenic angles", "+ Cardiothoracic ratio"];

function ReportField({ label, children, wide = false }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return <label className={wide ? "report-field report-field-wide" : "report-field"}><span>{label}</span><textarea defaultValue={children as string} /></label>;
}

export default function MyReportsPage() {
  const [view, setView] = useState<"PA View" | "Lateral View">("PA View");
  const [zoom, setZoom] = useState(100);
  const [inverted, setInverted] = useState(false);
  const [gridRuler, setGridRuler] = useState(false);
  const [preset, setPreset] = useState("Default");
  const [historyOpen, setHistoryOpen] = useState(false);
  const [selectedSuggestions, setSelectedSuggestions] = useState<string[]>([]);
  const [status, setStatus] = useState("");

  const toggleSuggestion = (suggestion: string) => {
    setSelectedSuggestions((current) => current.includes(suggestion) ? current.filter((item) => item !== suggestion) : [...current, suggestion]);
  };

  return <main className="report-workspace">
    <section className="report-viewer-panel">
      <header className="report-viewer-header"><div className="report-viewer-title"><span className="report-eye">◉</span><b>DICOM Image Viewer</b><span className="report-divider"/><FileText size={15}/><span>Patient Clinical History</span></div><button onClick={() => setHistoryOpen(value => !value)} aria-label="Open clinical history"><FileText size={15}/></button>{historyOpen && <div className="report-history-popover"><b>Patient Clinical History</b><p>Adult patient with cough and fever. Assess the chest radiograph systematically.</p></div>}</header>
      <div className="report-toolbar"><button onClick={() => setZoom(value => Math.max(50, value - 10))}><ZoomOut size={16}/></button><button onClick={() => setZoom(value => Math.min(200, value + 10))}><ZoomIn size={16}/></button><b>{zoom}%</b><button className={inverted ? "report-control-active" : ""} onClick={() => setInverted(value => !value)}>Invert (B/W)</button><button className={gridRuler ? "report-control-active" : ""} onClick={() => setGridRuler(value => !value)}><Grid3X3 size={14}/> Grid Ruler</button><span className="report-toolbar-spacer"/><span>PRESETS:</span>{["Default", "Bone", "Lung"].map(item => <button key={item} className={preset === item ? "report-preset" : ""} onClick={() => setPreset(item)}>{item}</button>)}<button onClick={() => { setZoom(100); setInverted(false); setGridRuler(false); setPreset("Default"); }} aria-label="Reset viewer"><RotateCcw size={15}/></button></div>
      <div className={`report-image-stage ${gridRuler ? "report-grid-active" : ""}`}><div className={`report-xray ${inverted ? "report-image-inverted" : ""} report-preset-${preset.toLowerCase()}`}><Image src="/assets/chest_xray.png" alt="Chest radiograph" fill priority sizes="650px" className="object-contain"/></div></div>
      <div className="report-image-caption">PA View · DICOM Standard</div>
      <div className="report-view-tabs"><span>SELECT VIEW:</span>{(["PA View", "Lateral View"] as const).map(item => <button key={item} onClick={() => setView(item)} className={view === item ? "active" : ""}>{item}</button>)}</div>
    </section>

    <section className="report-editor-panel">
      <header className="report-assistant-banner"><div><span className="report-assistant-icon">♧</span><b>Coach Assistant Active:</b> Instant terminology helper enabled.</div><span>Formative Mode</span></header>
      <div className="report-editor-content">
        <div className="report-section-heading"><h1>1. STRUCTURED AABCS FINDINGS</h1><span>Quick-insert terminology below</span></div>
        <div className="report-fields-grid"><ReportField label="A — ALIGNMENT">Trachea is central. Cardiomediastinal contours are maintained.</ReportField><ReportField label="A — ADEQUACY / IMAGE QUALITY">Posteroanterior chest radiograph. Well-inspired, erect, non-rotated and adequately exposed.</ReportField><ReportField label="B — BONES">No acute osseous abnormality is identified.</ReportField><ReportField label="C — CARTILAGE / JOINTS">Visible joint spaces and costal cartilage outlines are maintained.</ReportField><ReportField wide label="S — SOFT TISSUES / OTHER FINDINGS">Focal right mid-zone opacity with subtle air bronchograms obscures the right heart border. Left lung and pleural spaces are clear.</ReportField></div>
        <div className="report-suggestions"><b>SUGGESTED TERMINOLOGY QUICK-INSERT:</b><div>{suggestions.map(item => <button className={selectedSuggestions.includes(item) ? "selected" : ""} onClick={() => toggleSuggestion(item)} key={item}>{item}</button>)}</div></div>
        <div className="report-section-heading report-impression-heading"><h1>2. CLINICAL IMPRESSION</h1></div>
        <textarea className="report-impression" defaultValue="Right middle lobe consolidation, highly consistent with acute bacterial lobar pneumonia. No pleural effusion or pneumothorax." />
      </div>
      <footer className="report-actions"><button className="report-save" onClick={() => setStatus("Draft saved just now.")}><Save size={16}/> Save Draft</button><button className="report-submit" onClick={() => setStatus("Report submitted for AI assessment.")}><Send size={16}/> Submit Report for AI Assessment</button>{status && <span className="report-action-status">{status}</span>}</footer>
    </section>
  </main>;
}
