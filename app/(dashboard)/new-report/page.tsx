"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, ChevronLeft, ChevronRight, FileText, Lightbulb, Save, Send } from "lucide-react";

const findings = [
  ["A", "Adequacy", "Posteroanterior chest radiograph. Well-inspired, erect, non-rotated and adequately exposed."],
  ["A", "Alignment", "Trachea is central. Cardiomediastinal contours are maintained."],
  ["B", "Bones", "No acute osseous abnormality is identified."],
  ["C", "Cartilage / Joints", "Visible joint spaces and costal cartilage outlines are maintained."],
  ["S", "Soft Tissues", "Focal right mid-zone opacity with subtle air bronchograms obscures the right heart border."],
  ["I", "Clinical Impression", "Right middle lobe consolidation, highly consistent with acute bacterial lobar pneumonia."],
] as const;

export default function NewReportPage() {
  const [view, setView] = useState("PA View");
  const [coachActive, setCoachActive] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const toggle = (item: string) => setSelected(current => current.includes(item) ? current.filter(value => value !== item) : [...current, item]);

  return <main className="new-report-page case-library-page"><div className="new-report-shell">
    <Link href="/dashboard" className="new-report-back"><ArrowLeft size={11}/> Back to Dashboard</Link>
    <header className="new-report-header"><div><h1>Chest X-ray – 2 View Series</h1><p>Change Case <ChevronRight size={11}/></p></div><button className="coach-mode-button">♧ Coach Mode</button></header>
    <div className="new-report-case-meta"><span>▣ Case ID: CHEST-CASE-01</span><span>◈ Difficulty: Intermediate</span><span>▤ Case Type: Series (2 Views)</span></div>
    <section className="new-report-top-grid"><div className="new-report-info-card"><Lightbulb size={19}/><div><b>Presenting Question</b><p>Provide a radiographic report for this chest x-ray – 2 view series.</p></div></div><div className="new-report-info-card"><BookOpen size={19}/><div><b>Patient History</b><p>65-year-old patient presenting with a 4-day history of productive cough, fever (38.2°C) and shortness of breath. No prior history provided.</p></div></div></section>

    <section className="new-report-work-grid">
      <div className="new-report-left-column"><div className="new-report-card new-report-image-card"><h2>X-ray Image</h2><div className="new-report-image-wrap"><Image src="/assets/chest_xray.png" alt="Chest radiograph" fill priority sizes="360px" className="object-contain"/><button className="new-report-image-arrow left"><ChevronLeft size={14}/></button><button className="new-report-image-arrow right"><ChevronRight size={14}/></button></div><p className="new-report-image-count">View 1 of 2 &nbsp; | &nbsp; {view}</p><div className="new-report-view-buttons">{["PA View", "Lateral View"].map(item => <button key={item} onClick={() => setView(item)} className={view === item ? "active" : ""}>{item}</button>)}</div></div><div className="new-report-card glossary-mini"><h2>Quick Glossary Search</h2><input placeholder="Search terminology..."/><div><b>Definition / Explanation</b><p>Search a term above to see a short explanation here.</p></div></div></div>

      <div className="new-report-card report-writing-card"><div className="new-report-card-title"><div><h2>Write Your Report</h2><p>Complete each section of the report. You can revisit any section at any time.</p></div><FileText size={18}/></div>{findings.map(([letter, title, copy], index) => <label className="new-report-finding" key={title}><span className={`finding-dot finding-${letter.toLowerCase()}`}>{letter}</span><span className="new-report-finding-copy"><b>{title}</b><textarea defaultValue={copy} /></span><small>{index === 0 ? "0 / 200" : "0 / 200"}</small></label>)}<div className="new-report-editor-tools"><button>B</button><button><i>I</i></button><button>U</button><button>☷</button><button>≡</button></div></div>

      <aside className="new-report-card coach-card"><div className="new-report-card-title"><div><h2>Reporting Coach</h2><p>Get AI feedback, guidance and support as you write.</p></div><button onClick={() => setCoachActive(value => !value)} className={`coach-toggle ${coachActive ? "active" : ""}`}><span/></button></div><div className="coach-bubble">{coachActive ? "Ask a question about this case or specific section of your report." : "Coach mode is paused. Turn it on for guided support."}</div><p className="coach-prompt">Choose a section to focus on:</p>{findings.map(([letter, title]) => <button key={title} onClick={() => toggle(title)} className={`coach-section ${selected.includes(title) ? "selected" : ""}`}><span className={`finding-dot finding-${letter.toLowerCase()}`}>{letter}</span>{title}<span>›</span></button>)}<textarea className="coach-question" placeholder="Type your question here..."/><button className="guide-button">Get AI Guidance <ArrowRight size={13}/></button></aside>
    </section>

    <footer className="new-report-actions"><button><Save size={14}/> Save Draft <small>Progress saved automatically</small></button><button><FileText size={14}/> Clear Report <small>Start over from the beginning</small></button><Link href="/cases"><ArrowLeft size={13}/> Previous Case</Link><button className="new-report-submit" onClick={() => setStatus("Report ready for feedback.")}><Send size={14}/> Submit Report for Feedback <ArrowRight size={13}/></button>{status && <span className="new-report-status">{status}</span>}</footer>
  </div></main>;
}
