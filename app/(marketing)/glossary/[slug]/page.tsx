"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, Lightbulb, List, Tag, ThumbsUp, UserRound } from "lucide-react";
import { use } from "react";

const details = [
  ["Term", Tag, "Shenton’s Line"], ["Category", BookOpen, "Anatomy / Normal Finding"],
  ["Definition", BookOpen, "An imaginary smooth curve formed by the inferior border of the superior pubic ramus continuing along the medial aspect of the femoral neck."],
  ["Reporting Example", List, "Shenton’s line is smooth and continuous.\nThere is disruption of Shenton’s line, suspicious for a femoral neck fracture."],
  ["Preferred Alternatives", ThumbsUp, "Shenton line"], ["Body Region", UserRound, "Hip / Pelvis"],
];

export default function GlossaryTermPage({ params }: { params: Promise<{ slug: string }> }) {
  use(params);
  return <main className="glossary-page"><div className="glossary-shell glossary-term-shell">
    <nav className="glossary-breadcrumb"><Link href="/">Home</Link><ArrowRight size={11}/><Link href="/glossary">Glossary</Link><ArrowRight size={11}/><span>Shenton’s Line</span></nav>
    <header className="glossary-term-header"><div><h1>Shenton’s Line <span>↗</span></h1><div className="glossary-tags"><i>Anatomy / Normal Finding</i><i>Key Landmark</i><i>☆ High Yield</i></div></div><div className="glossary-term-nav"><button><ArrowLeft size={12}/> Previous<small>Shrapnel</small></button><button>Next <ArrowRight size={12}/><small>Shoulder Width</small></button></div></header>

    <section className="glossary-pearl"><div><h2><Lightbulb size={17}/> Clinical Pearl</h2><p>Shenton’s line should be a smooth, continuous curve on a normal hip.<br/>Any interruption suggests a fracture of the femoral neck.</p></div><Link href="/cases"><ExternalLink size={14}/> View Case Example</Link></section>
    <div className="glossary-detail-grid"><section className="glossary-detail-list">{details.map(([label, Icon, content]) => <div key={label as string}><div><Icon size={15}/><b>{label as string}</b></div><p>{content as string}</p></div>)}</section><section className="glossary-example"><h2>Example Image</h2><div><Image src="/assets/chest_xray.png" alt="Pelvic radiograph illustrating Shenton's line" fill sizes="360px"/></div><p>Shenton’s line forming a smooth curve on a normal pelvic radiograph.</p><button><ExternalLink size={13}/> Enlarge Image</button></section></div>
    <section className="glossary-related"><BookOpen size={15}/><div><b>Related Learning</b><p>Continue building your knowledge with these related topics.</p></div>{["Femoral Neck Fracture", "Hip Fracture", "Shenton’s Triangle", "Köhler’s Line"].map(term => <Link href="/glossary/shentons-line" key={term}>{term}<small>→</small></Link>)}</section>
  </div></main>;
}
